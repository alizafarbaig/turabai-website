import Link from "next/link";
import { site, gmailLink, waLink } from "@/lib/config";
import { hubs } from "@/lib/content";
export default function Footer() {
  const col = (t: string, l: [string, string][]) => (
    <div><h2 className="font-display font-semibold mb-3">{t}</h2><ul className="space-y-1.5 text-sm text-mute">{l.map(([n, h]) => <li key={h}><Link className="hover:text-accent" href={h}>{n}</Link></li>)}</ul></div>
  );
  return (
    <footer className="border-t border-line py-12">
      <div className="wrap grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="font-display text-xl font-bold">Turab<span className="text-sun">AI</span></p>
          <p className="text-sm text-mute mt-2">{site.tagline}</p>
          <p className="mt-3 text-sm"><a className="text-accent underline break-all" href={gmailLink()} target="_blank" rel="noopener noreferrer">{site.email}</a></p>
          {waLink() && <p className="text-sm"><a className="text-accent underline" href={waLink()}>WhatsApp</a></p>}
          {site.address && <address className="mt-2 text-sm not-italic text-mute">{site.address}{site.city && `, ${site.city}`}</address>}
        </div>
        {col("Solutions", hubs.map((h) => [h.title, `/${h.slug}`]))}
        {col("Company", [["About","/about"],["Portfolio","/portfolio"],["Pricing","/pricing"],["Blog","/blog"],["FAQ","/faq"],["Contact","/contact"]])}
        {col("Get started", [["All services","/services"],["Get a quote","/get-a-quote"],["Customer account","/account"],["Privacy Policy","/privacy-policy"],["Terms","/terms"]])}
      </div>
      <p className="wrap mt-10 text-xs text-mute">© {new Date().getFullYear()} TurabAI. All rights reserved.</p>
    </footer>
  );
}
