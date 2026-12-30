import HubPage from "@/components/HubPage";
import { pageMeta } from "@/lib/seo";
export const revalidate = 300;
export const generateMetadata = () => pageMeta("/seo");
export default function Page() { return <HubPage slug="seo" />; }
