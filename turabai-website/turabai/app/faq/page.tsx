import { PageHead, CTA, Faqs, faqSchema, JsonLd } from "@/components/ui";
import { faqs } from "@/lib/content";
import { pageMeta } from "@/lib/seo";
export const generateMetadata = () => pageMeta("/faq");
export default function Page() {
  return <><PageHead h1="Frequently asked questions" crumbs={[["FAQ","/faq"]]} /><section className="wrap"><h2 className="sr-only">Answers</h2><Faqs items={faqs} /></section><JsonLd data={faqSchema(faqs)} /><CTA /></>;
}
