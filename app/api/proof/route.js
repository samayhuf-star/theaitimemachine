import { NextResponse } from "next/server";
import { rpc, uploadProof } from "@/lib/supabase";
import { randomUUID } from "crypto";

const num = (v) => Math.max(0, parseInt(v, 10) || 0);

export async function POST(req) {
  const f = await req.formData();
  const token = String(f.get("token") || "").trim();
  const kind = String(f.get("kind") || "");
  const file = f.get("screenshot");
  if (!token) return NextResponse.json({ error: "Missing your dashboard code." }, { status: 400 });
  if (!["story", "reel"].includes(kind)) return NextResponse.json({ error: "Choose Story or Reel." }, { status: 400 });
  if (!file || typeof file === "string" || !file.size) return NextResponse.json({ error: "Please attach a screenshot." }, { status: 400 });
  if (file.size > 10 * 1024 * 1024) return NextResponse.json({ error: "Screenshot must be under 10 MB." }, { status: 400 });
  if (kind === "reel" && !String(f.get("postUrl") || "").trim()) {
    return NextResponse.json({ error: "Please paste the Reel link." }, { status: 400 });
  }
  try {
    const ext = (file.name.split(".").pop() || "png").toLowerCase().replace(/[^a-z0-9]/g, "").slice(0, 5) || "png";
    const path = `${randomUUID()}.${ext}`;
    // Validate the token before storing anything: dashboard returns null for unknown tokens.
    const ok = await rpc("inf_dashboard", { p_token: token });
    if (!ok) return NextResponse.json({ error: "That dashboard code is not valid." }, { status: 400 });
    await uploadProof(path, file);
    await rpc("inf_submit_proof", {
      p_token: token, p_kind: kind, p_post_url: String(f.get("postUrl") || ""), p_path: path,
      p_views: num(f.get("views")), p_likes: num(f.get("likes")), p_comments: num(f.get("comments")),
      p_shares: num(f.get("shares")), p_saves: num(f.get("saves")),
    });
    return NextResponse.json({ ok: true });
  } catch (e) {
    return NextResponse.json({ error: "Could not submit proof. Please try again." }, { status: 500 });
  }
}
