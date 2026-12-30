import ServiceExplorer from "@/components/ServiceExplorer";
import { PageHead, CTA } from "@/components/ui";
import { getServices } from "@/lib/data";
import { pageMeta } from "@/lib/seo";
export const revalidate = 300;
export const generateMetadata = () => pageMeta("/services");
export default async function Page() {
  return <><PageHead h1="Digital and software services" intro="Search or filter to find what you need." crumbs={[["Services","/services"]]} /><div className="wrap"><ServiceExplorer items={await getServices()} /></div><CTA /></>;
}
