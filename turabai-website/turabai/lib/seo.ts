import type { Metadata } from "next";
import { site } from "./config";
import { hubs } from "./content";
import { publicDb } from "./db";

export const pages: Record<string, [string, string]> = {
  "/": ["AI Development Company and Digital Services | TurabAI", "TurabAI builds AI solutions, software, websites and mobile apps, with SEO and digital services for Pakistan and worldwide."],
  "/services": ["All Digital and Software Services", "Search TurabAI services: AI, software, web, mobile, SEO, design, career, academic and cloud."],
  ...Object.fromEntries(hubs.map((h) => [`/${h.slug}`, [h.title, h.meta] as [string, string]])),
  "/portfolio": ["Portfolio of Sample Project Concepts", "Sample project concepts showing how TurabAI approaches AI, software, web, mobile and brand work."],
  "/pricing": ["Pricing and Engagement Options", "How TurabAI prices work: fixed-scope projects, monthly support and consulting, all quoted in writing."],
  "/about": ["About TurabAI", "Who TurabAI is, how we work and the principles behind our digital services."],
  "/blog": ["Blog: AI, Software and Web Guides", "Practical guides on AI, software projects and business websites from TurabAI."],
  "/faq": ["Frequently Asked Questions", "Answers about TurabAI services, quotes, payments, files and academic integrity."],
  "/contact": ["Contact TurabAI", "Email TurabAI or send an enquiry about AI, software, web, SEO or digital services."],
  "/get-a-quote": ["Get a Project Quote", "Describe your project, attach files and request a written quotation from TurabAI."],
  "/privacy-policy": ["Privacy Policy", "How TurabAI collects, uses, stores and deletes your personal information and files."],
  "/terms": ["Terms of Service", "Terms covering TurabAI quotations, delivery, payment, ownership and acceptable use."],
};

export function buildMeta(path: string, title: string, description: string, type: "website" | "article" = "website"): Metadata {
  return {
    title: path === "/" ? { absolute: title } : title, description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, type, siteName: site.name, images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "TurabAI logo over desert dunes" }] },
    twitter: { card: "summary_large_image", title, description, images: ["/og.jpg"] },
  };
}

/** Admins can override any page title or description in the page_seo table. */
export async function pageMeta(path: string) {
  const { data } = (await publicDb()?.from("page_seo").select("*").eq("path", path).maybeSingle()) ?? { data: null };
  const [t, d] = pages[path];
  return buildMeta(path, data?.title || t, data?.description || d);
}
