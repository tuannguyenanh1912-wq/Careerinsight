import { createGuideRoute } from "@/lib/guides/route";

export const dynamicParams = false;

const route = createGuideRoute("phat-trien-nghe-nghiep");

export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;

export default route.Page;
