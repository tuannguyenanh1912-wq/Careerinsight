import { createGuideRoute } from "@/lib/guides/route";

export const dynamicParams = false;

const route = createGuideRoute("nghe-nghiep-va-ai");

export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;

export default route.Page;
