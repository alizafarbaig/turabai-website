"use client";
import { useState, useEffect, FormEvent } from "react";
import { mailto, site, gmailLink, UPLOAD } from "@/lib/config";
import { browserDb } from "@/lib/browser";

type Props = { kind: "quote" | "inquiry"; services?: { slug: string; title: string }[] };

export default function EnquiryForm({ kind, services = [] }: Props) {
  const [msg, setMsg] = useState(""); const [busy, setBusy] = useState(false);
  const [fallback, setFallback] = useState<{ mail: string; gmail: string; text: string } | null>(null);
  const [fileError, setFileError] = useState(""); const [service, setService] = useState("");
  useEffect(() => { setService(new URLSearchParams(location.search).get("service") ?? ""); }, []);

  function checkFiles(list: FileList | null) {
    const files = [...(list ?? [])];
    const bad = files.find((f) => !UPLOAD.exts.includes(f.name.split(".").pop()!.toLowerCase()));
    setFileError(files.length > UPLOAD.maxFiles ? "Choose no more than 3 files." : files.reduce((n, f) => n + f.size, 0) > UPLOAD.maxTotal ? "Files must total 4 MB or less." : bad ? `${bad.name} is not an accepted type.` : "");
  }

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (fileError) return;
    const form = e.currentTarget, data = new FormData(form);
    setBusy(true); setMsg(""); setFallback(null);
    try {
      const token = (await browserDb()?.auth.getSession())?.data.session?.access_token;
      const res = await fetch(`/api/${kind}`, { method: "POST", body: data, headers: token ? { authorization: `Bearer ${token}` } : {} });
      const j = await res.json();
      if (res.ok) { form.reset(); setService(""); setMsg(j.reference ? `Request received. Your reference is ${j.reference}.` : "Thank you. Your message has been received."); }
      else if (j.error === "NOT_CONFIGURED") {
        // No database yet: hand the message to the visitor's own email app.
        const subject = kind === "quote" ? "Quote request for TurabAI" : "Enquiry for TurabAI";
        const text = [...data.entries()].filter(([k, v]) => k !== "website" && k !== "files" && v).map(([k, v]) => `${k}: ${v}`).join("\n").slice(0, 1500);
        setFallback({ mail: mailto(subject, text), gmail: `${gmailLink(subject)}&body=${encodeURIComponent(text)}`, text });
      } else setMsg(j.error);
    } catch { setMsg(`Network problem. Please email ${site.email}.`); }
    setBusy(false);
  }

  const input = (label: string, name: string, type = "text", required = true) => (
    <label className="block text-sm font-medium">{label}<input className="field" name={name} type={type} required={required} maxLength={200} /></label>
  );
  return (
    <form onSubmit={submit} className="card grid gap-4 max-w-2xl">
      <div className="grid gap-4 sm:grid-cols-2">{input("Name", "name")}{input("Email", "email", "email")}</div>
      {kind === "quote" ? <>
        <div className="grid gap-4 sm:grid-cols-2">
          {input("Phone or WhatsApp (optional)", "phone", "tel", false)}
          <label className="block text-sm font-medium">Service<select className="field" name="service" required value={service} onChange={(e) => setService(e.target.value)}><option value="">Choose a service</option>{services.map((s) => <option key={s.slug} value={s.slug}>{s.title}</option>)}</select></label>
        </div>
        {input("Budget range and deadline (optional)", "budget", "text", false)}
        <label className="block text-sm font-medium">Project details<textarea className="field" name="details" rows={6} required minLength={20} maxLength={5000} /></label>
        <label className="block text-sm font-medium">Attachments (optional)
          <input className="field" type="file" name="files" multiple accept={UPLOAD.exts.map((x) => "." + x).join(",")} onChange={(e) => checkFiles(e.target.files)} aria-describedby="filehelp" />
          <span id="filehelp" className="block mt-1 text-xs text-mute">Up to 3 files, 4 MB total: {UPLOAD.exts.join(", ")}.</span>
        </label>
        {fileError && <p role="alert" className="text-sm font-semibold text-accent">{fileError}</p>}
      </> : <label className="block text-sm font-medium">Message<textarea className="field" name="message" rows={6} required minLength={10} maxLength={5000} /></label>}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      <button className="btn" disabled={busy}>{busy ? "Sending…" : kind === "quote" ? "Send quote request" : "Send message"}</button>
      <p role="status" className="text-sm font-medium">{msg}</p>
      {fallback && <div className="rounded-lg border border-sun p-4 text-sm">
        <p className="font-semibold">Your message is ready but not yet sent.</p>
        <p className="text-mute">Open it in your email, attach any files there, and press send.</p>
        <div className="mt-3 flex flex-wrap gap-2"><a className="btn" href={fallback.gmail} target="_blank" rel="noopener noreferrer">Open in Gmail</a><a className="btn-ghost" href={fallback.mail}>Open email app</a></div>
      </div>}
    </form>
  );
}
