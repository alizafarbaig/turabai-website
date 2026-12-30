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
  return { ...buildMeta(`/blog/tag/${name}`, `Tag: ${name} articles`, `TurabAI articles filed under the tag ${name}.`), robots: { index: false, follow: true } };
}
export default async function Page({ params }: P) {
  const { name } = await params;
  const posts = (await getPosts()).filter((p) => p.tags.some((t) => slugify(t) === name));
  if (!posts.length) notFound();
  return <><PageHead h1={`Tag: ${name}`} crumbs={[["Blog","/blog"],[name,`/blog/tag/${name}`]]} /><div className="wrap"><PostCards posts={posts} /></div></>;
}
