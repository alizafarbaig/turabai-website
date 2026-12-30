"use client";
import { useState } from "react";
import type { Service } from "@/lib/services";
import { ServiceCards } from "./cards";
export default function ServiceExplorer({ items }: { items: Service[] }) {
  const [q, setQ] = useState(""); const [cat, setCat] = useState("All");
  const cats = ["All", ...new Set(items.map((s) => s.category))];
  const list = items.filter((s) => (cat === "All" || s.category === cat) && `${s.title} ${s.summary} ${s.category}`.toLowerCase().includes(q.trim().toLowerCase()));
  return (
    <div>
      <label className="block max-w-md text-sm font-medium">Search services<input type="search" className="field" value={q} onChange={(e) => setQ(e.target.value)} placeholder="e.g. chatbot, CV, database" /></label>
      <div className="my-4 flex flex-wrap gap-2" role="group" aria-label="Filter by category">
        {cats.map((c) => <button key={c} aria-pressed={cat === c} onClick={() => setCat(c)} className="rounded-full border border-line px-4 py-1.5 text-sm aria-pressed:bg-[#9A4708] aria-pressed:text-white">{c}</button>)}
      </div>
      <p role="status" className="mb-3 text-sm text-mute">{list.length} services shown</p>
      <h2 className="sr-only">Service list</h2>
      <ServiceCards items={list} />
    </div>
  );
}
