import { createGuideRoute } from "@/lib/guides/route";

export const dynamicParams = false;

const route = createGuideRoute("sep-va-hr");

export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;

export default route.Page;
