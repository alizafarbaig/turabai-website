import Account from "@/components/Account";
import { PageHead } from "@/components/ui";
export const metadata = { title: "Your account", description: "Sign in or register to track your orders.", robots: { index: false, follow: false }, alternates: { canonical: "/account" } };
export default function Page() { return <><PageHead h1="Your account" intro="Sign in or register to track your orders." crumbs={[["Your account","/account"]]} /><div className="wrap pb-16"><Account /></div></>; }
