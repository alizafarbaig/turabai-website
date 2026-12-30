import { NextResponse } from "next/server";
import { adminDb } from "@/lib/db";
import { UPLOAD } from "@/lib/config";
import { clean, contentMatches, emailOk, limited } from "@/lib/server";

const fail = (error: string, status = 400) => NextResponse.json({ error }, { status });

export async function POST(req: Request) {
  if (limited(req)) return fail("Too many requests. Please try again later or email us.", 429);
  if (Number(req.headers.get("content-length") ?? 0) > UPLOAD.maxTotal + 100_000) return fail("Upload is too large.", 413);
  const f = await req.formData().catch(() => null);
  if (!f) return fail("Invalid form data.");
  if (f.get("website")) return NextResponse.json({ ok: true }); // honeypot
  const q = { name: clean(f.get("name"), 100), email: clean(f.get("email"), 200).toLowerCase(), phone: clean(f.get("phone"), 30), service: clean(f.get("service"), 80), budget: clean(f.get("budget"), 60), details: clean(f.get("details"), 5000) };
  if (!q.name || !emailOk(q.email) || !q.service || q.details.length < 20) return fail("Please complete name, a valid email, service and at least 20 characters of detail.");
  const files = f.getAll("files").filter((x): x is File => x instanceof File && x.size > 0);
  if (files.length > UPLOAD.maxFiles || files.reduce((n, x) => n + x.size, 0) > UPLOAD.maxTotal) return fail("Attach up to 3 files, 4 MB in total.");
  for (const file of files) {
    const ext = file.name.split(".").pop()?.toLowerCase() ?? "";
    if (!UPLOAD.exts.includes(ext) || !(await contentMatches(file, ext))) return fail(`${file.name}: file type not accepted.`);
  }
  const db = adminDb();
  if (!db) return fail("NOT_CONFIGURED", 503);

  const token = req.headers.get("authorization")?.replace("Bearer ", "");
  const user = token ? (await db.auth.getUser(token)).data.user : null;
  const paths: string[] = [];
  const folder = crypto.randomUUID();
  for (const [i, file] of files.entries()) {
    const path = `${folder}/${i}-${file.name.replace(/[^\w.-]/g, "_").slice(-80)}`;
    const { error } = await db.storage.from("quote-files").upload(path, file, { contentType: file.type || "application/octet-stream" });
    if (error) return fail("File upload failed. Please try again.", 500);
    paths.push(path);
  }
  const { data, error } = await db.from("orders").insert({ ...q, user_id: user?.id ?? null, files: paths.join("\n") }).select("reference").single();
  if (error) return fail("Could not save your request. Please email us.", 500);
  return NextResponse.json({ ok: true, reference: data.reference });
}
