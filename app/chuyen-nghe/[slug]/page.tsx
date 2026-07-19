import { createGuideRoute } from "@/lib/guides/route";

export const dynamicParams = false;

const route = createGuideRoute("chuyen-nghe");

export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;

export default route.Page;
