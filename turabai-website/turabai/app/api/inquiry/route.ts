import { NextResponse } from "next/server";
import { adminDb } from "@/lib/db";
import { clean, emailOk, limited } from "@/lib/server";
export async function POST(req: Request) {
  if (limited(req)) return NextResponse.json({ error: "Too many requests." }, { status: 429 });
  const f = await req.formData().catch(() => null);
  if (!f) return NextResponse.json({ error: "Invalid form data." }, { status: 400 });
  if (f.get("website")) return NextResponse.json({ ok: true });
  const row = { name: clean(f.get("name"), 100), email: clean(f.get("email"), 200), message: clean(f.get("message"), 5000) };
  if (!row.name || !emailOk(row.email) || row.message.length < 10) return NextResponse.json({ error: "Please enter your name, a valid email and a message." }, { status: 400 });
  const db = adminDb();
  if (!db) return NextResponse.json({ error: "NOT_CONFIGURED" }, { status: 503 });
  const { error } = await db.from("inquiries").insert(row);
  return error ? NextResponse.json({ error: "Could not send. Please email us." }, { status: 500 }) : NextResponse.json({ ok: true });
}
