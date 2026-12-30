import { notFound } from "next/navigation";
import { getPosts, slugify } from "@/lib/data";
import { buildMeta } from "@/lib/seo";
import { PageHead } from "@/components/ui";
import { PostCards } from "@/components/cards";
export const revalidate = 300;
type P = { params: Promise<{ name: string }> };
export async function generateMetadata({ params }: P) {
  const { name } = await params;
  // Thin archive pages stay out of the index but remain crawlable.
  return { ...buildMeta(`/blog/category/${name}`, `Category: ${name} articles`, `TurabAI articles filed under the category ${name}.`), robots: { index: false, follow: true } };
}
export default async function Page({ params }: P) {
  const { name } = await params;
  const posts = (await getPosts()).filter((p) => slugify(p.category) === name);
  if (!posts.length) notFound();
  return <><PageHead h1={`Category: ${name}`} crumbs={[["Blog","/blog"],[name,`/blog/category/${name}`]]} /><div className="wrap"><PostCards posts={posts} /></div></>;
}
