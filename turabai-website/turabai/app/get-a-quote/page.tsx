import EnquiryForm from "@/components/EnquiryForm";
import { PageHead } from "@/components/ui";
import { getServices } from "@/lib/data";
import { pageMeta } from "@/lib/seo";
export const revalidate = 300;
export const generateMetadata = () => pageMeta("/get-a-quote");
export default async function Page() {
  const services = (await getServices()).map(({ slug, title }) => ({ slug, title }));
  return <><PageHead h1="Get a project quote" intro="A few clear details help us price your work accurately." crumbs={[["Get a Quote","/get-a-quote"]]} /><div className="wrap pb-10"><h2 className="sr-only">Quotation form</h2><EnquiryForm kind="quote" services={services} /></div></>;
}
