"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const nav = [["Services","/services"],["AI","/ai-solutions"],["Software","/software-development"],["Web","/web-development"],["Portfolio","/portfolio"],["Pricing","/pricing"],["Blog","/blog"],["Contact","/contact"]];

export default function Header() {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  useEffect(() => setOpen(false), [path]);
  const toggle = () => {
    const dark = document.documentElement.classList.toggle("dark");
    try { localStorage.setItem("theme", dark ? "dark" : "light"); } catch {}
  };
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-sand/90 backdrop-blur">
      <div className="wrap flex h-16 items-center gap-4">
        <Link href="/" className="flex items-center gap-2 font-display text-xl font-bold">
          <img src="/logo-mark.webp" alt="TurabAI logo" width={40} height={40} />
          <span>Turab<span className="text-sun">AI</span></span>
        </Link>
        <nav aria-label="Main" className={`${open ? "flex" : "hidden"} absolute inset-x-0 top-16 flex-col gap-1 border-b border-line bg-sand p-4 lg:static lg:ml-auto lg:flex lg:flex-row lg:gap-5 lg:border-0 lg:bg-transparent lg:p-0`}>
          {nav.map(([n, h]) => <Link key={h} href={h} aria-current={path === h ? "page" : undefined} className="py-1 text-sm hover:text-accent aria-[current=page]:text-accent aria-[current=page]:font-semibold">{n}</Link>)}
          <Link href="/account" className="py-1 text-sm hover:text-accent">Account</Link>
        </nav>
        <button onClick={toggle} className="ml-auto lg:ml-0 rounded-full border border-line px-3 py-1.5 text-sm" aria-label="Switch between light and dark theme">◐</button>
        <Link href="/get-a-quote" className="btn !py-2 hidden sm:inline-flex">Get a quote</Link>
        <button className="lg:hidden rounded-md border border-line px-3 py-1.5 text-sm" aria-expanded={open} onClick={() => setOpen(!open)}>Menu</button>
      </div>
    </header>
  );
}
