import { NextResponse } from "next/server";
import { rpc } from "@/lib/supabase";
import { TARGET_URL } from "@/lib/config";

const BOT = /bot|crawl|spider|preview|facebookexternalhit|slurp|headless|curl|wget/i;

export async function GET(req, { params }) {
  const { code } = await params;
  const clean = String(code).toLowerCase().replace(/[^a-z0-9]/g, "").slice(0, 16);
  const ua = req.headers.get("user-agent") || "";
  const dest = new URL(TARGET_URL);
  dest.searchParams.set("ref", clean);
  dest.searchParams.set("utm_source", "influencer");
  dest.searchParams.set("utm_medium", "instagram");
  dest.searchParams.set("utm_campaign", "creator-program");
  if (clean && !BOT.test(ua)) {
    try {
      await rpc("inf_track_click", { p_code: clean, p_ua: ua, p_ref: req.headers.get("referer") || "" });
    } catch {}
  }
  return NextResponse.redirect(dest.toString(), 302);
}
