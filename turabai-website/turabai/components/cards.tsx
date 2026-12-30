import Link from "next/link";
import type { Service } from "@/lib/services";
import type { Post } from "@/lib/content";
export const ServiceCards = ({ items }: { items: Service[] }) => (
  <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
    {items.map((s) => (
      <li key={s.slug}>
        <Link href={`/services/${s.slug}`} className="card block h-full transition hover:-translate-y-1 hover:border-accent">
          <span className="text-xs font-semibold text-accent">{s.category}</span>
          <h3 className="mt-1 font-display text-lg font-semibold">{s.title}</h3>
          <p className="mt-2 text-sm text-mute">{s.summary}</p>
        </Link>
      </li>
    ))}
  </ul>
);
export const PostCards = ({ posts }: { posts: Post[] }) => (
  <ul className="grid gap-4 md:grid-cols-3">
    {posts.map((p) => (
      <li key={p.slug} className="card">
        <span className="text-xs text-accent font-semibold">{p.category} · {p.date}</span>
        <h2 className="mt-1 font-display text-lg font-semibold"><Link className="hover:text-accent" href={`/blog/${p.slug}`}>{p.title}</Link></h2>
        <p className="mt-2 text-sm text-mute">{p.description}</p>
      </li>
    ))}
  </ul>
);
