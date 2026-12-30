"use client";
import { useCallback, useEffect, useState, FormEvent } from "react";
import type { SupabaseClient } from "@supabase/supabase-js";
import { ORDER_STATUSES } from "@/lib/config";
import Auth from "./Auth";

type Field = { k: string; label: string; type?: "area" | "select" | "check" | "read"; options?: readonly string[] };
type Tab = { table: string; name: string; key: string; title: string; create: boolean; fields: Field[] };
const f = (k: string, label: string, type?: Field["type"], options?: readonly string[]): Field => ({ k, label, type, options });
const tabs: Tab[] = [
  { table: "orders", name: "Orders", key: "id", title: "reference", create: false, fields: [f("name","Name","read"), f("email","Email","read"), f("phone","Phone","read"), f("service","Service","read"), f("budget","Budget","read"), f("details","Details","read"), f("files","Files","read"), f("status","Status","select",ORDER_STATUSES), f("quote_amount","Quote amount"), f("client_note","Note visible to client","area")] },
  { table: "inquiries", name: "Inquiries", key: "id", title: "email", create: false, fields: [f("name","Name","read"), f("message","Message","read"), f("status","Status","select",["new","replied","closed"])] },
  { table: "services", name: "Services", key: "slug", title: "slug", create: true, fields: [f("slug","URL slug (existing slug overrides it)"), f("title","Title"), f("category","Category","select",["AI","Software","Web","Mobile","Growth","Creative","Academic","Career","Cloud & Data"]), f("summary","Summary"), f("intro","Introduction","area"), f("deliverables","Deliverables, one per line","area"), f("use_cases","Where it helps","area"), f("meta_title","SEO title"), f("meta_description","SEO description"), f("active","Visible","check")] },
  { table: "posts", name: "Blog", key: "slug", title: "title", create: true, fields: [f("slug","URL slug"), f("title","Title"), f("description","Meta description"), f("category","Category"), f("tags","Tags, comma separated"), f("author","Author"), f("body","Body (start headings with ## )","area"), f("published","Published","check")] },
  { table: "page_seo", name: "Page SEO", key: "path", title: "path", create: true, fields: [f("path","Path, e.g. /about"), f("title","Title"), f("description","Description","area")] },
];

function Editor({ db, tab }: { db: SupabaseClient; tab: Tab }) {
  const [rows, setRows] = useState<any[]>([]);
  const [row, setRow] = useState<any | null>(null);
  const [msg, setMsg] = useState("");
  const load = useCallback(async () => {
    const { data, error } = await db.from(tab.table).select("*").limit(500);
    if (error) setMsg(error.message);
    setRows((data ?? []).sort((a, b) => String(b.created_at ?? "").localeCompare(String(a.created_at ?? ""))));
  }, [db, tab]);
  useEffect(() => { load(); }, [load]);
  async function save(e: FormEvent) {
    e.preventDefault();
    const values = Object.fromEntries(tab.fields.filter((x) => x.type !== "read").map((x) => [x.k, x.type === "check" ? !!row[x.k] : row[x.k] || (x.type === "select" ? x.options![0] : null)]));
    if (tab.create && !values[tab.key]) return setMsg(`${tab.key} is required.`);
    const { error } = tab.create ? await db.from(tab.table).upsert(values) : await db.from(tab.table).update(values).eq(tab.key, row[tab.key]);
    setMsg(error ? error.message : "Saved. Public pages refresh within 5 minutes.");
    if (!error) { setRow(null); load(); }
  }
  async function openFile(path: string) {
    const { data } = await db.storage.from("quote-files").createSignedUrl(path, 60);
    if (data) window.open(data.signedUrl, "_blank", "noopener");
  }
  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_1.5fr]">
      <div>
        {tab.create && <button className="btn mb-3" onClick={() => setRow({ active: true })}>New</button>}
        <ul className="divide-y divide-line">{rows.map((r) => <li key={r[tab.key]}><button className="w-full py-2 text-left text-sm hover:text-accent break-all" onClick={() => { setRow(r); setMsg(""); }}>{r[tab.title]}{r.status && ` · ${r.status}`}</button></li>)}</ul>
        {!rows.length && <p className="text-sm text-mute">Nothing here yet.</p>}
      </div>
      <div>
        <p role="status" className="text-sm mb-2">{msg}</p>
        {row && <form onSubmit={save} className="card grid gap-3">{tab.fields.map((x) => {
          const v = row[x.k] ?? "", set = (val: unknown) => setRow({ ...row, [x.k]: val });
          if (x.type === "read") return <div key={x.k} className="text-sm"><b>{x.label}:</b> {x.k === "files" ? String(v).split("\n").filter(Boolean).map((p) => <button type="button" key={p} className="underline mr-2" onClick={() => openFile(p)}>{p.split("/")[1]}</button>) : <span className="whitespace-pre-wrap">{v}</span>}</div>;
          return <label key={x.k} className="text-sm font-medium">{x.label}
            {x.type === "area" ? <textarea className="field" rows={5} value={v} onChange={(e) => set(e.target.value)} />
              : x.type === "select" ? <select className="field" value={v || x.options![0]} onChange={(e) => set(e.target.value)}>{x.options!.map((o) => <option key={o}>{o}</option>)}</select>
              : x.type === "check" ? <input className="ml-2" type="checkbox" checked={!!row[x.k]} onChange={(e) => set(e.target.checked)} />
              : <input className="field" value={v} onChange={(e) => set(e.target.value)} />}
          </label>;
        })}<button className="btn">Save</button></form>}
      </div>
    </div>
  );
}
function Panel({ db, uid }: { db: SupabaseClient; uid: string }) {
  const [ok, setOk] = useState<boolean | null>(null);
  const [tab, setTab] = useState(tabs[0]);
  useEffect(() => { db.from("admins").select("user_id").eq("user_id", uid).maybeSingle().then(({ data }) => setOk(!!data)); }, [db, uid]);
  if (ok === null) return <p>Checking access…</p>;
  if (!ok) return <p>This account does not have admin access.</p>;
  return <><div className="mb-6 flex flex-wrap gap-2">{tabs.map((t) => <button key={t.table} aria-pressed={t === tab} onClick={() => setTab(t)} className="rounded-full border border-line px-4 py-1.5 text-sm aria-pressed:bg-[#9A4708] aria-pressed:text-white">{t.name}</button>)}</div><Editor key={tab.table} db={db} tab={tab} /></>;
}
export default function Admin() { return <Auth>{(s, db) => <Panel db={db} uid={s.user.id} />}</Auth>; }
