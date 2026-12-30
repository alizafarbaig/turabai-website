export const site = {
  name: "TurabAI",
  tagline: "Build Smarter. Create Faster. Grow Digitally.",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, ""),
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "turabai.011@gmail.com",
  whatsapp: (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "").replace(/\D/g, ""),
  address: process.env.NEXT_PUBLIC_BUSINESS_ADDRESS || "",
  city: process.env.NEXT_PUBLIC_BUSINESS_CITY || "",
  gsc: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || "",
  gaId: process.env.NEXT_PUBLIC_GA_ID || "",
};
export const gmailLink = (subject = "Project enquiry for TurabAI") =>
  `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(site.email)}&su=${encodeURIComponent(subject)}`;
export const mailto = (subject: string, body = "") =>
  `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
export const waLink = (text = "Hello TurabAI, I would like to discuss a project.") =>
  site.whatsapp ? `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}` : "";
export const UPLOAD = { maxFiles: 3, maxTotal: 4 * 1024 * 1024, exts: ["pdf", "docx", "pptx", "xlsx", "png", "jpg", "jpeg", "zip"] };
export const ORDER_STATUSES = ["received", "reviewing", "quoted", "in_progress", "client_review", "completed", "cancelled"] as const;
