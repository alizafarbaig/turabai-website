import { NextResponse } from "next/server";
import { isActive, providers } from "@/lib/payments";
export const dynamic = "force-dynamic";
export function GET() { return NextResponse.json({ providers: providers.map((p) => ({ id: p.id, active: isActive(p) })) }); }
export function POST() {
  // Before enabling: authenticate the user, read the amount from the order row (never from the client),
  // and confirm payment only from a signature-verified provider callback.
  return NextResponse.json({ error: "Online payment is not configured." }, { status: 501 });
}
