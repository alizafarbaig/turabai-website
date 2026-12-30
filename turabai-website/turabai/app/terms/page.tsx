import { PageHead } from "@/components/ui";
import { pageMeta } from "@/lib/seo";
export const generateMetadata = () => pageMeta("/terms");
export default function Page() {
  return <><PageHead h1="Terms of Service" intro="Template dated 30 December 2026. Have it reviewed by a qualified professional before launch." crumbs={[["Terms","/terms"]]} />
  <div className="wrap"><div className="prose-s max-w-3xl">
  <h2>Quotations</h2><p>Work begins only after you accept a written scope, price and timeline. Changes to scope may change both.</p>
  <h2>Payment and refunds</h2><p>Deposits, milestones and refunds follow your accepted quotation.</p>
  <h2>Ownership</h2><p>Deliverables transfer as stated in the quotation after full payment. Third-party components keep their own licences.</p>
  <h2>Acceptable use</h2><p>We decline unlawful, deceptive or harmful work, and do not produce assessed academic work for submission as your own.</p>
  <h2>Results</h2><p>We do not guarantee search rankings, sales, grades or job offers.</p>
  </div></div></>;
}
