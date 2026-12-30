import EnquiryForm from "@/components/EnquiryForm";
import { PageHead, ContactButtons } from "@/components/ui";
import { site, gmailLink } from "@/lib/config";
import { pageMeta } from "@/lib/seo";
export const generateMetadata = () => pageMeta("/contact");
export default function Page() {
  return <><PageHead h1="Contact TurabAI" intro="Email us directly or use the form." crumbs={[["Contact","/contact"]]} />
    <div className="wrap grid gap-8 lg:grid-cols-[1.4fr_1fr] pb-10"><section><h2 className="sr-only">Contact form</h2><EnquiryForm kind="inquiry" /></section>
    <aside><h2 className="h2">Direct contact</h2><p className="my-3"><a className="text-accent underline text-lg break-all" href={gmailLink()} target="_blank" rel="noopener noreferrer">{site.email}</a></p>{site.address && <p className="mb-3">{site.address}, {site.city}</p>}<ContactButtons /></aside></div></>;
}
