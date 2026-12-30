import type { MetadataRoute } from "next";
import { site } from "@/lib/config";
import { getPosts, getServices } from "@/lib/data";
import { pages } from "@/lib/seo";
export const revalidate = 300;
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [s, p] = await Promise.all([getServices(), getPosts()]);
  return [
    ...Object.keys(pages).map((x) => ({ url: site.url + (x === "/" ? "" : x) })),
    ...s.map((x) => ({ url: `${site.url}/services/${x.slug}` })),
    ...p.map((x) => ({ url: `${site.url}/blog/${x.slug}`, lastModified: x.date })),
  ];
}
