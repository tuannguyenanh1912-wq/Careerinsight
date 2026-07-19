import { createGuideRoute } from "@/lib/guides/route";

export const dynamicParams = false;

const route = createGuideRoute("hoc-viec-xin-viec");

export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;
export default route.Page;
