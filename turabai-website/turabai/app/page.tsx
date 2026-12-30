import Link from "next/link";
import { getServices, getPosts } from "@/lib/data";
import { faqs, hubs, portfolio, process_ } from "@/lib/content";
import { pageMeta } from "@/lib/seo";
import { ContactButtons, CTA, Dunes, Faqs, faqSchema, JsonLd } from "@/components/ui";
import { ServiceCards, PostCards } from "@/components/cards";

export const revalidate = 300;
export const generateMetadata = () => pageMeta("/");

export default async function Home() {
  const [services, posts] = await Promise.all([getServices(), getPosts()]);
  const featured = ["ai-development","custom-software-development","website-development","mobile-app-development","seo-services","ai-chatbot-development"];
  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-b from-sand to-dune/30 dark:to-[#2c1a0e]">
        <div className="wrap grid items-center gap-8 pt-16 pb-6 lg:grid-cols-[1.3fr_1fr]">
          <div className="rise">
            <h1 className="h1 lg:text-6xl">AI development company and digital services for ambitious businesses</h1>
            <p className="mt-5 font-display text-xl font-semibold text-accent">Build Smarter. Create Faster. Grow Digitally.</p>
            <p className="mt-3 mb-7 max-w-xl text-lg text-mute">TurabAI designs AI solutions, software, websites and mobile apps for customers in Pakistan and around the world.</p>
            <ContactButtons />
          </div>
          <div className="relative mx-auto hidden w-full max-w-sm sm:block">
            <div aria-hidden className="sunrise absolute inset-6 rounded-full bg-gradient-to-b from-sun/50 to-transparent blur-2xl" />
            <img src="/logo-mark.webp" alt="TurabAI emblem: a letter T shaped like desert dunes under a rising sun" width={320} height={320} className="sunrise relative mx-auto" />
          </div>
        </div>
        <Dunes className="h-28 sm:h-40" />
      </section>

      <section aria-label="Our commitments" className="bg-dune/30 dark:bg-card">
        <ul className="wrap grid gap-4 py-6 text-sm font-medium sm:grid-cols-4">
          {["Written scope before work starts","Milestone reviews","Handover documentation","No invented reviews or ranking promises"].map((t) => <li key={t} className="border-l-2 border-sun pl-3">{t}</li>)}
        </ul>
      </section>

      <section className="wrap mt-16">
        <h2 className="h2">Services that take you from idea to launch</h2>
        <p className="mb-6 mt-2 text-mute">{services.length} services in one team. <Link className="text-accent underline" href="/services">Search all services</Link></p>
        <ServiceCards items={services.filter((s) => featured.includes(s.slug))} />
        <ul className="mt-6 flex flex-wrap gap-2">{hubs.map((h) => <li key={h.slug}><Link className="inline-block rounded-full border border-line px-4 py-2 text-sm hover:border-sun" href={`/${h.slug}`}>{h.title}</Link></li>)}</ul>
      </section>

      <section className="wrap mt-20">
        <h2 className="h2 mb-6">How a project runs</h2>
        <ol className="grid gap-6 md:grid-cols-4">
          {process_.map(([t, d], i) => <li key={t} className="border-t-2 border-sun pt-3"><span className="font-display text-3xl font-bold text-accent">{i + 1}</span><h3 className="font-display font-semibold">{t}</h3><p className="text-sm text-mute">{d}</p></li>)}
        </ol>
      </section>

      <section className="wrap mt-20">
        <h2 className="h2">Project concepts</h2>
        <p className="mb-6 mt-2 text-mute">Illustrative examples, not client work. <Link className="text-accent underline" href="/portfolio">View portfolio</Link></p>
        <ul className="grid gap-4 md:grid-cols-3">{portfolio.slice(0, 3).map((p) => <li key={p.title} className="card"><span className="text-xs font-semibold text-accent">{p.cat} · Sample</span><h3 className="font-display text-lg font-semibold">{p.title}</h3><p className="text-sm text-mute">{p.text}</p></li>)}</ul>
      </section>

      <section className="wrap mt-20">
        <h2 className="h2 mb-6">Client feedback</h2>
        <div className="grid gap-4 md:grid-cols-3">{[1,2,3].map((i) => <div key={i} className="rounded-2xl border border-dashed border-line p-5 text-mute">Reserved for verified client feedback. We publish only real comments, with permission.</div>)}</div>
      </section>

      <section className="wrap mt-20"><h2 className="h2 mb-6">Latest guides</h2><PostCards posts={posts.slice(0, 3)} /></section>

      <section className="wrap mt-20">
        <h2 className="h2 mb-6">Questions people ask</h2>
        <Faqs items={faqs.slice(0, 4)} />
        <p className="mt-4"><Link className="text-accent underline" href="/faq">All questions</Link></p>
        <JsonLd data={faqSchema(faqs.slice(0, 4))} />
      </section>
      <CTA />
    </>
  );
}
