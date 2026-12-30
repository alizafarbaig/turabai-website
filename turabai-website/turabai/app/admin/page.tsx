import Admin from "@/components/Admin";
import { PageHead } from "@/components/ui";
export const metadata = { title: "Admin dashboard", description: "Manage orders, inquiries, services, blog and page SEO.", robots: { index: false, follow: false }, alternates: { canonical: "/admin" } };
export default function Page() { return <><PageHead h1="Admin dashboard" intro="Manage orders, inquiries, services, blog and page SEO." crumbs={[["Admin dashboard","/admin"]]} /><div className="wrap pb-16"><Admin /></div></>; }
