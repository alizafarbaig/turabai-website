import { PageHead } from "@/components/ui";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/config";
export const generateMetadata = () => pageMeta("/privacy-policy");
export default function Page() {
  return <><PageHead h1="Privacy Policy" intro="Template dated 30 December 2026. Have it reviewed for your business before launch." crumbs={[["Privacy Policy","/privacy-policy"]]} />
  <div className="wrap"><div className="prose-s max-w-3xl">
  <h2>What we collect</h2><p>Name, email, phone number, project details, files you upload, account sign-in data and order history.</p>
  <h2>Why we use it</h2><p>To answer enquiries, prepare quotations, deliver services, keep records and protect the site. We do not sell personal data.</p>
  <h2>Where it is stored</h2><p>Depending on setup: Supabase (database, sign-in, files), our hosting provider, email (Gmail) and, if enabled, Google Analytics, which sets cookies.</p>
  <h2>Retention and your choices</h2><p>We keep data only as long as needed for the work and legal duties. Email {site.email} to access, correct or delete your data.</p>
  <h2>Security</h2><p>Access is restricted and uploads are stored privately. No system is completely secure, so avoid sending passwords or identity documents.</p>
  </div></div></>;
}
