"use client";
import Link from "next/link";
import Auth from "./Auth";
export default function Account() {
  return <Auth>{() => <div className="flex flex-wrap gap-3"><Link className="btn" href="/dashboard">View my orders</Link><Link className="btn-ghost" href="/get-a-quote">New quote request</Link></div>}</Auth>;
}
