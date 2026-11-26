import { SITE_URL, MAIL_FROM, TARGET_URL, INSTAGRAM_PAGE, CONTENT_URL, CAPTION, PAY_PER_POST } from "./config";

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

export function buildWelcome({ name, code, token }) {
  const trackLink = `${SITE_URL}/go/${code}`;
  const dashboard = `${SITE_URL}/dashboard/${token}`;
  const proofForm = `${SITE_URL}/influencers/proof?token=${token}`;
  const content = CONTENT_URL
    ? `<li><b>Download your videos and caption:</b> <a href="${esc(CONTENT_URL)}">${esc(CONTENT_URL)}</a></li>`
    : `<li><b>Your videos and caption</b> are shared with you by our team. Use the caption below.</li>`;

  const html = `<div style="font-family:Arial,sans-serif;max-width:600px;margin:auto;color:#111;line-height:1.55">
<h2>Welcome to the AI Time Machine creator program, ${esc(name)}!</h2>
<p>You earn <b>Rs ${PAY_PER_POST} for every approved post</b> (each Story and each Reel counts as one post). Here is everything you need.</p>
<h3>Your personal tracking link</h3>
<p style="background:#f3f4f6;padding:12px;border-radius:8px;word-break:break-all"><a href="${trackLink}">${trackLink}</a><br><small>It leads to ${esc(TARGET_URL)}. Use this exact link so we can count your clicks and signups.</small></p>
<h3>Steps</h3>
<ol>
${content}
<li>Post the video as an <b>Instagram Story</b> on your profile. Add a link sticker with your tracking link above. Tag <b>@${esc(INSTAGRAM_PAGE)}</b>.</li>
<li>Post the same video as a <b>Reel</b> on your profile feed. Tag <b>@${esc(INSTAGRAM_PAGE)}</b> and put your tracking link in your bio or caption. Keep the Reel live for at least 30 days.</li>
<li>Keep your profile <b>public</b> so anyone can see your posts.</li>
<li>Submit proof for each post here: <a href="${proofForm}">proof form</a> (screenshot of the post, Reel link, and your views, likes, comments, shares and saves).</li>
<li>Track clicks, signups and earnings any time on <a href="${dashboard}">your dashboard</a>.</li>
</ol>
<h3>Caption to use</h3>
<p style="background:#f3f4f6;padding:12px;border-radius:8px">${esc(CAPTION)}</p>
<p><b>Keep this email.</b> Your dashboard link is private to you.</p>
<p style="color:#6b7280;font-size:12px">Fake followers, bought engagement, deleted posts or private profiles are not eligible for payment.</p>
</div>`;

  const text = `Welcome ${name}!\n\nYou earn Rs ${PAY_PER_POST} per approved post.\n\nYour tracking link: ${trackLink}\nDashboard: ${dashboard}\nProof form: ${proofForm}\n\nSteps: post the video as a Story and a Reel, tag @${INSTAGRAM_PAGE}, keep your profile public, then submit proof.\n\nCaption: ${CAPTION}`;
  return { html, text, subject: "Your tracking link and steps: The AI Time Machine creator program", trackLink, dashboard };
}

export async function sendWelcome(to, vars) {
  const key = process.env.RESEND_API_KEY;
  const mail = buildWelcome(vars);
  if (!key) return { sent: false, reason: "RESEND_API_KEY not set", ...mail };
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from: MAIL_FROM, to: [to], subject: mail.subject, html: mail.html, text: mail.text }),
  });
  if (!res.ok) return { sent: false, reason: `Resend ${res.status}: ${await res.text()}`, ...mail };
  return { sent: true, ...mail };
}
