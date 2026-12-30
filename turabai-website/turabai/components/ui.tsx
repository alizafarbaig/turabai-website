import Link from "next/link";
import { site, gmailLink, waLink } from "@/lib/config";

export const JsonLd = ({ data }: { data: object }) => (
  <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", ...data }).replace(/</g, "\\u003c") }} />
);

export function Breadcrumbs({ items }: { items: [string, string][] }) {
  const all: [string, string][] = [["Home", "/"], ...items];
  return (
    <nav aria-label="Breadcrumb" className="wrap pt-6 text-sm text-mute">
      <ol className="flex flex-wrap gap-2">
        {all.map(([n, h], i) => (
          <li key={h} className="flex gap-2">
            {i < all.length - 1 ? <><Link className="hover:text-accent underline-offset-4 hover:underline" href={h}>{n}</Link><span aria-hidden>/</span></> : <span aria-current="page">{n}</span>}
          </li>
        ))}
      </ol>
      <JsonLd data={{ "@type": "BreadcrumbList", itemListElement: all.map(([name, h], i) => ({ "@type": "ListItem", position: i + 1, name, item: site.url + h })) }} />
    </nav>
  );
}

export const Dunes = ({ className = "" }: { className?: string }) => (
  <svg aria-hidden viewBox="0 0 1440 220" preserveAspectRatio="none" className={`block w-full ${className}`}>
    <path d="M0 110C180 30 300 60 470 120s320 30 480-30 330-40 490 30v90H0z" className="fill-dune/50 dark:fill-[#5a3417]" />
    <path d="M0 170c220-90 390-60 620-5s420 5 560-45c100-30 190-20 260 10v90H0z" className="fill-dune dark:fill-[#3d2210]" />
  </svg>
);

export function PageHead({ h1, intro, crumbs }: { h1: string; intro?: string; crumbs: [string, string][] }) {
  return (
    <>
      <Breadcrumbs items={crumbs} />
      <header className="wrap pt-10 pb-10 max-w-6xl">
        <h1 className="h1 max-w-3xl">{h1}</h1>
        {intro && <p className="mt-4 max-w-2xl text-lg text-mute">{intro}</p>}
      </header>
    </>
  );
}

export function ContactButtons() {
  const wa = waLink();
  return (
    <div className="flex flex-wrap gap-3">
      <Link href="/get-a-quote" className="btn">Get a free quote</Link>
      {wa && <a href={wa} className="btn-ghost" target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a>}
      <a href={gmailLink()} className="btn-ghost" target="_blank" rel="noopener noreferrer">Email us on Gmail</a>
    </div>
  );
}

export function CTA() {
  return (
    <section className="mt-20 bg-umber text-[#FBEFDC]">
      <Dunes className="h-16 rotate-180" />
      <div className="wrap py-14">
        <h2 className="h2">Tell us what you want to build</h2>
        <p className="mt-3 mb-6 max-w-xl text-[#E9D3B4]">Write to <a className="underline" href={`mailto:${site.email}`}>{site.email}</a> or send a short brief. You get a written scope and price before work starts.</p>
        <div className="[&_.btn-ghost]:text-[#FBEFDC] [&_.btn-ghost]:border-[#FBEFDC]/50"><ContactButtons /></div>
      </div>
    </section>
  );
}

export const Faqs = ({ items }: { items: [string, string][] }) => (
  <div className="max-w-3xl divide-y divide-line border-y border-line">
    {items.map(([q, a]) => (
      <details key={q} className="py-4 group">
        <summary className="cursor-pointer font-display font-semibold">{q}</summary>
        <p className="mt-2 text-mute">{a}</p>
      </details>
    ))}
  </div>
);
export const faqSchema = (items: [string, string][]) => ({ "@type": "FAQPage", mainEntity: items.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) });
