import { hubs } from "@/lib/content";
import { getServices } from "@/lib/data";
import { PageHead, CTA } from "./ui";
import { ServiceCards } from "./cards";
export default async function HubPage({ slug }: { slug: string }) {
  const h = hubs.find((x) => x.slug === slug)!;
  const list = (await getServices()).filter((s) => h.cats.includes(s.category));
  return (
    <>
      <PageHead h1={h.h1} intro={h.intro} crumbs={[[h.title, `/${h.slug}`]]} />
      <section className="wrap grid gap-6 md:grid-cols-3">
        {h.points.map(([t, d]) => <div key={t} className="border-t-2 border-sun pt-3"><h2 className="font-display font-semibold text-xl">{t}</h2><p className="mt-1 text-mute">{d}</p></div>)}
      </section>
      <section className="wrap mt-14"><h2 className="h2 mb-6">Related services</h2><ServiceCards items={list} /></section>
      <CTA />
    </>
  );
}
