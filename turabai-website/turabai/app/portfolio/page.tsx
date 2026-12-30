import { PageHead, CTA } from "@/components/ui";
import { portfolio } from "@/lib/content";
import { pageMeta } from "@/lib/seo";
export const generateMetadata = () => pageMeta("/portfolio");
export default function Page() {
  return <><PageHead h1="Project concepts" intro="These are sample concepts that show our approach. They are not client projects and will be replaced with real case studies." crumbs={[["Portfolio","/portfolio"]]} />
    <ul className="wrap grid gap-4 md:grid-cols-2">{portfolio.map((p) => <li key={p.title} className="card"><span className="text-xs font-semibold text-accent">{p.cat} · Sample</span><h2 className="font-display text-xl font-semibold">{p.title}</h2><p className="text-mute">{p.text}</p></li>)}</ul><CTA /></>;
}
