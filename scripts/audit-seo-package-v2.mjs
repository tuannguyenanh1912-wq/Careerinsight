import { writeFile } from 'node:fs/promises';

const BASE=(process.env.AUDIT_BASE_URL??'http://localhost:3000').replace(/\/+$/,'');
const SITE='https://careerinsight.vn';
const CONC=Number(process.env.AUDIT_CONCURRENCY??1);
const TIMEOUT=Number(process.env.AUDIT_TIMEOUT_MS??180000);
const STIMEOUT=Number(process.env.AUDIT_SITEMAP_TIMEOUT_MS??900000);

const normPath=p=>!p||p==='/'?'/':p.replace(/\/+$/,'');
const normAbs=s=>{try{const u=new URL(s);return `${u.origin}${normPath(u.pathname)}${u.search}`}catch{return''}};
const expected=u=>{const x=new URL(u),p=normPath(x.pathname);return p==='/'?SITE:`${SITE}${p}${x.search}`};
const local=s=>{try{const u=new URL(s),p=normPath(u.pathname);return ['careerinsight.vn','www.careerinsight.vn'].includes(u.hostname)||u.origin===BASE?`${BASE}${p}${u.search}`:null}catch{return null}};

async function get(url,opt={},ms=TIMEOUT){
  const c=new AbortController(),t=setTimeout(()=>c.abort(),ms);
  try{return await fetch(url,{redirect:'follow',...opt,signal:c.signal,headers:{'user-agent':'CareerInsight-SEO-V2',accept:'text/html,application/xml,*/*',...(opt.headers??{})}})}finally{clearTimeout(t)}
}
const locs=x=>[...x.matchAll(/<loc>\s*([^<]+)\s*<\/loc>/gi)].map(m=>m[1].trim().replaceAll('&amp;','&'));
async function xml(url){const r=await get(url,{},STIMEOUT);if(!r.ok)throw Error(`HTTP ${r.status}`);return r.text()}
const first=(h,r)=>h.match(r)?.[1]?.trim()??'';
const all=(h,r)=>[...h.matchAll(r)].map(m=>m[1]?.trim()??'').filter(Boolean);
const text=s=>s.replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim();
function meta(h,n){const e=n.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');return first(h,new RegExp(`<meta[^>]+(?:name|property)=["']${e}["'][^>]+content=["']([^"']*)["']`,'i'))||first(h,new RegExp(`<meta[^>]+content=["']([^"']*)["'][^>]+(?:name|property)=["']${e}["']`,'i'))}
function canonical(h){return first(h,/<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']+)/i)||first(h,/<link[^>]+href=["']([^"']+)["'][^>]+rel=["']canonical["']/i)}
function jsonld(h){const types=new Set(),errors=[];function walk(v){if(Array.isArray(v))return v.forEach(walk);if(!v||typeof v!=='object')return;const t=v['@type'];if(typeof t==='string')types.add(t);else if(Array.isArray(t))t.forEach(x=>typeof x==='string'&&types.add(x));Object.values(v).forEach(walk)}for(const b of all(h,/<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)){try{walk(JSON.parse(b))}catch(e){errors.push(String(e))}}return{count:types.size,types:[...types],parseErrors:errors}}
function required(p){if(p==='/')return['Organization','WebSite','WebPage','SearchAction'];if(/^\/nghe-nghiep\/[^/]+$/.test(p))return['Occupation','BreadcrumbList','FAQPage','Article'];if(/^\/linh-vuc\/[^/]+$/.test(p))return['CollectionPage','BreadcrumbList','ItemList','FAQPage'];if(/^\/cong-cu\/[^/]+(?:\/[^/]+)?$/.test(p))return['SoftwareApplication','BreadcrumbList','FAQPage'];if(/^\/(hoc-viec-xin-viec|phat-trien-nghe-nghiep|chuyen-nghe|sep-va-hr|nghe-nghiep-va-ai)\/[^/]+$/.test(p))return['Article','BreadcrumbList'];return[]}
async function checkAsset(url){if(!url)return null;try{const r=await get(local(url)??url,{redirect:'manual'});return{status:r.status,type:r.headers.get('content-type')??''}}catch(e){return{status:0,type:'',error:String(e)}}}
function audit(url,h,status,type){
  const p=normPath(new URL(url).pathname),title=text(first(h,/<title[^>]*>([\s\S]*?)<\/title>/i)),description=meta(h,'description'),robots=meta(h,'robots'),can=canonical(h),ogTitle=meta(h,'og:title'),ogDescription=meta(h,'og:description'),ogUrl=meta(h,'og:url'),ogImage=meta(h,'og:image'),twitterCard=meta(h,'twitter:card'),twitterTitle=meta(h,'twitter:title'),twitterDescription=meta(h,'twitter:description'),h1=all(h,/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi).map(text),j=jsonld(h),req=required(p),missing=req.filter(x=>!j.types.includes(x)),exp=expected(url),issues=[],warnings=[];
  if(status!==200)issues.push(`HTTP ${status}`);if(!type.includes('text/html'))issues.push(`Content-Type không phải HTML: ${type}`);if(!title)issues.push('Thiếu title');if(!description)issues.push('Thiếu meta description');if(!can)issues.push('Thiếu canonical');if(h1.length!==1)issues.push(`Số H1 không hợp lệ: ${h1.length}`);if(robots.toLowerCase().includes('noindex'))issues.push('Trang đang noindex');
  if(can){try{if(new URL(can).origin!==SITE)issues.push(`Canonical sai domain: ${can}`)}catch{issues.push(`Canonical không hợp lệ: ${can}`)}if(normAbs(can)!==normAbs(exp))issues.push(`Canonical sai: ${can}`)}
  if(!ogTitle)issues.push('Thiếu og:title');if(!ogDescription)issues.push('Thiếu og:description');if(!ogUrl)issues.push('Thiếu og:url');if(ogUrl&&normAbs(ogUrl)!==normAbs(exp))issues.push(`og:url sai: ${ogUrl}`);if(!ogImage)warnings.push('Thiếu og:image');if(!twitterCard)warnings.push('Thiếu twitter:card');if(!twitterTitle)warnings.push('Thiếu twitter:title');if(!twitterDescription)warnings.push('Thiếu twitter:description');if(j.count===0)issues.push('Thiếu JSON-LD');if(j.parseErrors.length)issues.push(`JSON-LD lỗi parse: ${j.parseErrors.length}`);if(missing.length)issues.push(`Thiếu schema bắt buộc: ${missing.join(', ')}`);
  return{url,pathname:p,title,description,robots,canonical:can,expectedCanonical:exp,ogTitle,ogDescription,ogUrl,ogImage,twitterCard,twitterTitle,twitterDescription,h1Count:h1.length,jsonLd:j,requiredSchemaTypes:req,missingRequiredSchemaTypes:missing,issues,warnings}
}

const index=await xml(`${BASE}/sitemap.xml`),sitemaps=locs(index).map(local).filter(Boolean),urls=new Set(),sitemapErrors=[];
for(const s of sitemaps){try{for(const x of locs(await xml(s))){const u=local(x);if(u)urls.add(u)}}catch(e){sitemapErrors.push({url:s,error:String(e)})}}
const pages=[...urls],results=[];
for(let i=0;i<pages.length;i+=CONC){const batch=pages.slice(i,i+CONC);results.push(...await Promise.all(batch.map(async url=>{try{const r=await get(url),h=await r.text(),p=audit(url,h,r.status,r.headers.get('content-type')??'');p.canonicalCheck=p.canonical?await checkAsset(p.canonical):null;p.ogImageCheck=p.ogImage?await checkAsset(p.ogImage):null;if(p.canonicalCheck&&p.canonicalCheck.status!==200)p.issues.push(`Canonical không trả 200: ${p.canonicalCheck.status}`);if(p.ogImageCheck&&!(p.ogImageCheck.status===200&&p.ogImageCheck.type.startsWith('image/')))p.issues.push(`og:image không hợp lệ: ${p.ogImageCheck.status} ${p.ogImageCheck.type}`);return p}catch(e){return{url,issues:[`Request lỗi: ${String(e)}`],warnings:[]}}})));console.log(`Đã audit ${Math.min(i+CONC,pages.length)}/${pages.length}`)}
function dup(key){const m=new Map();for(const p of results){if(!p[key])continue;const v=key==='canonical'?normAbs(p[key]):p[key].trim(),a=m.get(v)??[];a.push(p.url);m.set(v,a)}return[...m].filter(([,a])=>a.length>1).map(([value,urls])=>({value,urls}))}
const duplicateTitles=dup('title'),duplicateDescriptions=dup('description'),duplicateCanonicals=dup('canonical'),bad=results.filter(x=>x.issues.length),warn=results.filter(x=>x.warnings.length),summary={generatedAt:new Date().toISOString(),baseUrl:BASE,sitemapCount:sitemaps.length,sitemapErrors,totalPages:results.length,passedPages:results.length-bad.length,pagesWithIssues:bad.length,pagesWithWarnings:warn.length,duplicateTitleGroups:duplicateTitles.length,duplicateDescriptionGroups:duplicateDescriptions.length,duplicateCanonicalGroups:duplicateCanonicals.length};
await writeFile('seo-package-audit-v2.json',JSON.stringify({summary,duplicateTitles,duplicateDescriptions,duplicateCanonicals,pages:results},null,2));
console.log('\n=== SEO PACKAGE V2 ===');Object.entries(summary).filter(([k])=>!['generatedAt','baseUrl','sitemapErrors'].includes(k)).forEach(([k,v])=>console.log(`${k}: ${v}`));
if(bad.length){console.log('\n=== LỖI SEO ===');for(const p of bad){console.log(`\n${p.url}`);p.issues.forEach(x=>console.log(`  ERROR: ${x}`))}}
if(warn.length){console.log('\n=== CẢNH BÁO SEO ===');for(const p of warn){console.log(`\n${p.url}`);p.warnings.forEach(x=>console.log(`  WARN: ${x}`))}}
if(bad.length||sitemapErrors.length||duplicateTitles.length||duplicateDescriptions.length||duplicateCanonicals.length)process.exitCode=1;else console.log('\nKhông phát hiện lỗi SEO nghiêm trọng.');
