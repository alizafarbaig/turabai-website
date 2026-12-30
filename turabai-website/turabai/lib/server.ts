const hits = new Map<string, number[]>();
/** Best-effort per-instance limit. Add a shared store or CAPTCHA if spam grows. */
export function limited(req: Request, max = 5) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0] ?? "local";
  const now = Date.now(), list = (hits.get(ip) ?? []).filter((t) => now - t < 600_000);
  list.push(now); hits.set(ip, list);
  return list.length > max;
}
export const clean = (v: FormDataEntryValue | null, max: number) => String(v ?? "").trim().slice(0, max);
export const emailOk = (e: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);
const magic: Record<string, number[]> = { pdf: [0x25,0x50,0x44,0x46], png: [0x89,0x50,0x4e,0x47], jpg: [0xff,0xd8,0xff], jpeg: [0xff,0xd8,0xff], zip: [0x50,0x4b], docx: [0x50,0x4b], pptx: [0x50,0x4b], xlsx: [0x50,0x4b] };
export async function contentMatches(f: File, ext: string) {
  const head = new Uint8Array(await f.slice(0, 4).arrayBuffer());
  return !!magic[ext]?.every((b, i) => head[i] === b);
}
