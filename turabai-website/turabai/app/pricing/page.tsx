import Link from "next/link";
import { PageHead, CTA } from "@/components/ui";
import { pageMeta } from "@/lib/seo";
export const generateMetadata = () => pageMeta("/pricing");
const plans = [["Fixed-scope project","Priced per written scope","Websites, apps and defined software or design work.",["Milestones","Agreed revisions","Handover notes"]],["Monthly support","Monthly fee by hours","SEO, marketing, maintenance and improvements.",["Priority queue","Monthly report","Review call"]],["Consultation","Per session","Planning, technical review or learning support.",["Focused session","Written summary","Next steps"]]] as const;
export default function Page() {
  return <><PageHead h1="Pricing based on your scope" intro="Every quote is written in PKR or your preferred currency before work starts." crumbs={[["Pricing","/pricing"]]} />
    <div className="wrap grid gap-4 md:grid-cols-3">{plans.map(([n, p, d, f]) => <section key={n} className="card flex flex-col"><h2 className="font-display text-xl font-bold">{n}</h2><p className="my-2 font-semibold text-accent">{p}</p><p className="text-mute text-sm">{d}</p><ul className="my-4 list-disc pl-5 text-sm">{f.map((x) => <li key={x}>{x}</li>)}</ul><Link className="btn mt-auto" href="/get-a-quote">Request price</Link></section>)}</div>
    <p className="wrap mt-6 text-sm text-mute">Online payment is not active on this website. Payment terms are set out in your quotation.</p><CTA /></>;
}
