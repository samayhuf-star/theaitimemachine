import { NextResponse } from "next/server";
import { rpc } from "@/lib/supabase";

// Postback from theaitimemachine.com when a visitor with ?ref=CODE signs up or buys.
// POST/GET /api/conversion?secret=...&ref=CODE&type=signup|purchase&amount=1999&order_id=XYZ
async function handle(req) {
  const u = new URL(req.url);
  let p = Object.fromEntries(u.searchParams);
  if (req.method === "POST") p = { ...p, ...(await req.json().catch(() => ({}))) };
  try {
    const ok = await rpc("inf_record_conversion", {
      p_secret: String(p.secret || ""), p_code: String(p.ref || "").toLowerCase(),
      p_type: String(p.type || ""), p_amount: Number(p.amount) || 0, p_external_id: p.order_id ? String(p.order_id) : null,
    });
    return NextResponse.json({ ok });
  } catch (e) {
    return NextResponse.json({ error: "rejected" }, { status: 403 });
  }
}
export const GET = handle;
export const POST = handle;
