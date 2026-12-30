import HubPage from "@/components/HubPage";
import { pageMeta } from "@/lib/seo";
export const revalidate = 300;
export const generateMetadata = () => pageMeta("/ai-solutions");
export default function Page() { return <HubPage slug="ai-solutions" />; }
