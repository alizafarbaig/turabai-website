import Link from "next/link";
import { PageHead, CTA } from "@/components/ui";
import { PostCards } from "@/components/cards";
import { getPosts, slugify } from "@/lib/data";
import { pageMeta } from "@/lib/seo";
export const revalidate = 300;
export const generateMetadata = () => pageMeta("/blog");
export default async function Page() {
  const posts = await getPosts();
  return <><PageHead h1="Guides on AI, software and the web" crumbs={[["Blog","/blog"]]} />
    <div className="wrap"><nav aria-label="Categories" className="mb-6 flex gap-2 flex-wrap">{[...new Set(posts.map((p) => p.category))].map((c) => <Link key={c} href={`/blog/category/${slugify(c)}`} className="rounded-full border border-line px-4 py-1.5 text-sm">{c}</Link>)}</nav><PostCards posts={posts} /></div><CTA /></>;
}
