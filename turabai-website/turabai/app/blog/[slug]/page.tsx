import Link from "next/link";
import { notFound } from "next/navigation";
import { getPosts, slugify } from "@/lib/data";
import { buildMeta } from "@/lib/seo";
import { site } from "@/lib/config";
import { PageHead, CTA, JsonLd } from "@/components/ui";
export const revalidate = 300;
type P = { params: Promise<{ slug: string }> };
export async function generateStaticParams() { return (await getPosts()).map((p) => ({ slug: p.slug })); }
const find = async (params: P["params"]) => { const { slug } = await params; return (await getPosts()).find((p) => p.slug === slug); };
export async function generateMetadata({ params }: P) { const p = await find(params); return p ? buildMeta(`/blog/${p.slug}`, p.title, p.description, "article") : {}; }
export default async function Page({ params }: P) {
  const p = await find(params);
  if (!p) notFound();
  return <><PageHead h1={p.title} intro={`By ${p.author} · ${p.date}`} crumbs={[["Blog","/blog"],[p.title,`/blog/${p.slug}`]]} />
    <article className="wrap"><div className="prose-s max-w-2xl">
      {p.body.split(/\n+/).map((l, i) => l.startsWith("## ") ? <h2 key={i}>{l.slice(3)}</h2> : <p key={i}>{l}</p>)}
      <p>Category: <Link className="underline" href={`/blog/category/${slugify(p.category)}`}>{p.category}</Link>. Tags: {p.tags.map((t) => <Link key={t} className="underline mr-2" href={`/blog/tag/${slugify(t)}`}>{t}</Link>)}</p>
      <p>Need help with this? <Link className="underline" href="/services">Browse our services</Link>.</p>
    </div></article>
    <JsonLd data={{ "@type": "Article", headline: p.title, description: p.description, datePublished: p.date, author: { "@type": p.author.includes("Team") ? "Organization" : "Person", name: p.author }, publisher: { "@id": `${site.url}/#org` }, image: `${site.url}/og.jpg`, mainEntityOfPage: `${site.url}/blog/${p.slug}` }} />
    <CTA /></>;
}
