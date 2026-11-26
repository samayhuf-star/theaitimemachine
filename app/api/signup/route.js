import { NextResponse } from "next/server";
import { rpc } from "@/lib/supabase";
import { sendWelcome } from "@/lib/email";
import { MIN_FOLLOWERS } from "@/lib/config";

export async function POST(req) {
  const b = await req.json().catch(() => ({}));
  if (b.website) return NextResponse.json({ ok: true }); // honeypot
  const name = String(b.name || "").trim();
  const email = String(b.email || "").trim();
  const handle = String(b.handle || "").trim();
  const followers = parseInt(b.followers, 10);
  if (!name || !/^\S+@\S+\.\S+$/.test(email) || !handle) {
    return NextResponse.json({ error: "Please fill in your name, a valid email and your Instagram username." }, { status: 400 });
  }
  if (!b.confirmPublic || !b.confirmAge) {
    return NextResponse.json({ error: "Please confirm your profile is public and your account is at least 1 year old." }, { status: 400 });
  }
  if (!followers || followers <= MIN_FOLLOWERS) {
    return NextResponse.json({ error: `This program is for accounts with more than ${MIN_FOLLOWERS.toLocaleString("en-IN")} followers.` }, { status: 400 });
  }
  try {
    const rows = await rpc("inf_signup", {
      p_name: name, p_email: email, p_handle: handle, p_followers: followers,
      p_phone: b.phone || null, p_upi: b.upi || null,
    });
    const r = Array.isArray(rows) ? rows[0] : rows;
    const mail = await sendWelcome(email.toLowerCase(), { name, code: r.code, token: r.token });
    if (!mail.sent) console.error("welcome email not sent:", mail.reason);
    return NextResponse.json({ ok: true, emailed: mail.sent, existing: !r.is_new });
  } catch (e) {
    return NextResponse.json({ error: "Could not sign you up right now. Please try again." }, { status: 500 });
  }
}
