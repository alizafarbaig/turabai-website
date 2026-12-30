import { publicDb } from "./db";
import { defaultServices, Service } from "./services";
import { samplePosts, Post } from "./content";

export async function getServices(): Promise<Service[]> {
  const map = new Map(defaultServices.map((s) => [s.slug, s]));
  const { data } = (await publicDb()?.from("services").select("*")) ?? { data: null };
  for (const r of data ?? []) {
    const base = map.get(r.slug);
    map.set(r.slug, {
      slug: r.slug, title: r.title || base?.title || r.slug, category: r.category || base?.category || "Software",
      summary: r.summary || base?.summary || "", intro: r.intro || base?.intro || "",
      deliverables: r.deliverables ? String(r.deliverables).split("\n").filter(Boolean) : base?.deliverables ?? [],
      useCases: r.use_cases || base?.useCases || "", faq: base?.faq ?? ["", ""],
      metaTitle: r.meta_title || base?.metaTitle || r.title, metaDescription: r.meta_description || base?.metaDescription || r.summary || "",
      active: r.active,
    });
  }
  return [...map.values()].filter((s) => s.active !== false);
}

export async function getPosts(): Promise<Post[]> {
  const { data } = (await publicDb()?.from("posts").select("*").eq("published", true)) ?? { data: null };
  const map = new Map(samplePosts.map((p) => [p.slug, p]));
  for (const r of data ?? [])
    map.set(r.slug, { slug: r.slug, title: r.title, description: r.description ?? "", category: r.category || "General",
      tags: String(r.tags ?? "").split(",").map((t) => t.trim()).filter(Boolean), author: r.author || "TurabAI Team",
      date: String(r.created_at).slice(0, 10), body: r.body ?? "" });
  return [...map.values()].sort((a, b) => b.date.localeCompare(a.date));
}
export const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
