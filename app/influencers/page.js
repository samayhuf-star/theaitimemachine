"use client";
import { useState } from "react";

export default function Signup() {
  const [state, setState] = useState({ busy: false, error: "", done: null });

  async function submit(e) {
    e.preventDefault();
    const f = new FormData(e.target);
    setState({ busy: true, error: "", done: null });
    const body = Object.fromEntries(f.entries());
    body.confirmPublic = f.get("confirmPublic") === "on";
    body.confirmAge = f.get("confirmAge") === "on";
    const res = await fetch("/api/signup", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) return setState({ busy: false, error: data.error || "Something went wrong.", done: null });
    setState({ busy: false, error: "", done: data });
  }

  if (state.done)
    return (
      <div className="wrap">
        <div className="card">
          <h1>You're in. Check your email.</h1>
          <p className="sub">
            {state.done.emailed
              ? "We sent your personal tracking link, the steps, and your private dashboard link."
              : "You're signed up. Our team will email your tracking link and steps shortly."}
          </p>
          <p>Look in Promotions or Spam if you don't see it in a few minutes.</p>
        </div>
      </div>
    );

  return (
    <div className="wrap">
      <h1>Earn Rs 50 per post with The AI Time Machine</h1>
      <p className="sub">
        Post our ready-made videos on your Instagram Story and Reel. You get a personal tracking link and a dashboard to see your clicks, signups and earnings.
      </p>
      <div className="card">
        <b>Who can join</b>
        <ul>
          <li>More than 20,000 Instagram followers</li>
          <li>Account at least 1 year old</li>
          <li>Public profile</li>
        </ul>
      </div>
      <form className="card" onSubmit={submit}>
        <input className="hp" name="website" tabIndex={-1} autoComplete="off" />
        <label>Full name</label>
        <input name="name" required />
        <div className="row2">
          <div>
            <label>Email</label>
            <input name="email" type="email" required />
          </div>
          <div>
            <label>WhatsApp / phone</label>
            <input name="phone" />
          </div>
        </div>
        <div className="row2">
          <div>
            <label>Instagram username</label>
            <input name="handle" placeholder="@yourname" required />
          </div>
          <div>
            <label>Followers</label>
            <input name="followers" type="number" min="20001" required />
          </div>
        </div>
        <label>UPI ID (for payouts)</label>
        <input name="upi" placeholder="name@bank" />
        <label className="check">
          <input type="checkbox" name="confirmPublic" required /> My Instagram profile is public.
        </label>
        <label className="check">
          <input type="checkbox" name="confirmAge" required /> My Instagram account is at least 1 year old.
        </label>
        <button disabled={state.busy}>{state.busy ? "Signing you up..." : "Sign up and get my link"}</button>
        {state.error && <p className="err">{state.error}</p>}
      </form>
    </div>
  );
}
