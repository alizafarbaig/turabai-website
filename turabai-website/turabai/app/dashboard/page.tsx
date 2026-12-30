import Orders from "@/components/Orders";
import { PageHead } from "@/components/ui";
export const metadata = { title: "Order dashboard", description: "Track the status of your requests.", robots: { index: false, follow: false }, alternates: { canonical: "/dashboard" } };
export default function Page() { return <><PageHead h1="Order dashboard" intro="Track the status of your requests." crumbs={[["Order dashboard","/dashboard"]]} /><div className="wrap pb-16"><Orders /></div></>; }
