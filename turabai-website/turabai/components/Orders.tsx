"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import type { SupabaseClient } from "@supabase/supabase-js";
import { ORDER_STATUSES } from "@/lib/config";
import Auth from "./Auth";

function List({ db, uid }: { db: SupabaseClient; uid: string }) {
  const [rows, setRows] = useState<any[] | null>(null);
  useEffect(() => { db.from("orders").select("*").eq("user_id", uid).order("created_at", { ascending: false }).then(({ data }) => setRows(data ?? [])); }, [db, uid]);
  if (!rows) return <p>Loading orders…</p>;
  if (!rows.length) return <p>No orders yet. <Link className="underline text-accent" href="/get-a-quote">Request a quote</Link> while signed in and it appears here.</p>;
  const steps = ORDER_STATUSES.filter((s) => s !== "cancelled");
  return <ul className="grid gap-4">{rows.map((o) => (
    <li key={o.id} className="card">
      <h2 className="font-display font-semibold">{o.reference} · {o.service}</h2>
      <p className="text-sm text-mute">{String(o.created_at).slice(0, 10)}{o.quote_amount ? ` · Quote: ${o.quote_amount}` : ""}</p>
      {o.status === "cancelled" ? <p className="mt-2 font-semibold">Cancelled</p> : (
        <ol className="mt-3 flex flex-wrap gap-2 text-xs">{steps.map((s, i) => <li key={s} aria-current={s === o.status ? "step" : undefined} className={`rounded-full border px-3 py-1 ${i <= steps.indexOf(o.status) ? "border-[#9A4708] bg-[#9A4708] text-white" : "border-line text-mute"}`}>{s.replace("_", " ")}</li>)}</ol>
      )}
      {o.client_note && <p className="mt-3 text-sm">Note from TurabAI: {o.client_note}</p>}
    </li>))}</ul>;
}
export default function Orders() { return <Auth>{(s, db) => <List db={db} uid={s.user.id} />}</Auth>; }
