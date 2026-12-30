import Link from "next/link";
import { PageHead, CTA } from "@/components/ui";
import { pageMeta } from "@/lib/seo";
export const generateMetadata = () => pageMeta("/about");
export default function Page() {
  return <><PageHead h1="About TurabAI" intro="Build. Innovate. Empower." crumbs={[["About","/about"]]} />
    <div className="wrap grid gap-10 lg:grid-cols-2"><div className="prose-s"><h2>Who we are</h2><p>TurabAI is an AI-powered digital services and software development agency serving customers in Pakistan and abroad.</p><h2>The name and the desert</h2><p>Turab is an Arabic word for soil or earth. Our identity pairs dunes with a rising sun: solid ground first, then growth.</p><h2>How we work</h2><p>Plain language, written scopes, honest limits and documentation you keep. See our <Link className="text-accent underline" href="/services">services</Link> or <Link className="text-accent underline" href="/contact">talk to us</Link>.</p></div>
    <img src="/brand-banner.webp" alt="TurabAI brand banner with desert dunes and the words Build, Innovate, Empower" width={1200} height={675} loading="lazy" className="h-auto w-full rounded-2xl" /></div><CTA /></>;
}
