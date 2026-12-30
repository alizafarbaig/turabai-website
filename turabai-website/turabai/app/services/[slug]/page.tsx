import { notFound } from "next/navigation";
import Link from "next/link";
import { getServices } from "@/lib/data";
import { buildMeta } from "@/lib/seo";
import { site, gmailLink } from "@/lib/config";
import { PageHead, CTA, Faqs, faqSchema, JsonLd } from "@/components/ui";
import { ServiceCards } from "@/components/cards";

export const revalidate = 300;
type P = { params: Promise<{ slug: string }> };
export async function generateStaticParams() { return (await getServices()).map((s) => ({ slug: s.slug })); }
export async function generateMetadata({ params }: P) {
  const { slug } = await params;
  const s = (await getServices()).find((x) => x.slug === slug);
  return s ? buildMeta(`/services/${slug}`, s.metaTitle, s.metaDescription) : {};
}
export default async function Page({ params }: P) {
  const { slug } = await params;
  const all = await getServices();
  const s = all.find((x) => x.slug === slug);
  if (!s) notFound();
  const related = all.filter((x) => x.slug !== slug && x.category === s.category).concat(all.filter((x) => x.category !== s.category)).slice(0, 3);
  return (
    <>
      <PageHead h1={s.title} intro={s.summary} crumbs={[["Services","/services"],[s.title,`/services/${slug}`]]} />
      <article className="wrap grid gap-10 lg:grid-cols-[1.5fr_1fr]">
        <div>
          <p className="text-lg">{s.intro}</p>
          <h2 className="h2 mt-8 mb-3">What you receive</h2>
          <ul className="list-disc pl-5 space-y-1">{s.deliverables.map((d) => <li key={d}>{d}</li>)}</ul>
          <h2 className="h2 mt-8 mb-3">Where it helps</h2><p className="text-mute">{s.useCases}</p>
          {s.faq[0] && <><h2 className="h2 mt-8 mb-3">Common question</h2><Faqs items={[s.faq]} /><JsonLd data={faqSchema([s.faq])} /></>}
        </div>
        <aside className="card h-fit">
          <h2 className="font-display text-xl font-bold">Discuss {s.title}</h2>
          <p className="my-3 text-sm text-mute">Tell us your goal and timeline.</p>
          <Link className="btn w-full" href={`/get-a-quote?service=${slug}`}>Request a quote</Link>
          <a className="btn-ghost mt-2 w-full" target="_blank" rel="noopener noreferrer" href={gmailLink(`Enquiry: ${s.title}`)}>Email about this</a>
        </aside>
      </article>
      <section className="wrap mt-16"><h2 className="h2 mb-6">Related services</h2><ServiceCards items={related} /></section>
      <JsonLd data={{ "@type": "Service", name: s.title, serviceType: s.title, description: s.metaDescription, url: `${site.url}/services/${slug}`, provider: { "@id": `${site.url}/#org` } }} />
      <CTA />
    </>
  );
}
