"use client";
import { useState, useEffect } from "react";

export default function Proof() {
  const [token, setToken] = useState("");
  const [kind, setKind] = useState("story");
  const [state, setState] = useState({ busy: false, error: "", done: false });

  useEffect(() => {
    const t = new URLSearchParams(window.location.search).get("token");
    if (t) setToken(t);
  }, []);

  async function submit(e) {
    e.preventDefault();
    const f = new FormData(e.target);
    f.set("token", token);
    setState({ busy: true, error: "", done: false });
    const res = await fetch("/api/proof", { method: "POST", body: f });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) return setState({ busy: false, error: data.error || "Something went wrong.", done: false });
    setState({ busy: false, error: "", done: true });
    e.target.reset();
  }

  return (
    <div className="wrap">
      <h1>Submit proof of your post</h1>
      <p className="sub">Submit one entry for each Story and each Reel. Your profile must stay public.</p>
      {state.done && (
        <div className="card">
          <p className="ok"><b>Proof received.</b> We'll review it and update your dashboard.</p>
          {token && <a className="btn" href={`/dashboard/${token}`}>Open my dashboard</a>}
        </div>
      )}
      <form className="card" onSubmit={submit}>
        {!token && (
          <>
            <label>Your dashboard code (from your welcome email link)</label>
            <input value={token} onChange={(e) => setToken(e.target.value.trim())} required />
          </>
        )}
        <label>What did you post?</label>
        <select name="kind" value={kind} onChange={(e) => setKind(e.target.value)}>
          <option value="story">Instagram Story</option>
          <option value="reel">Instagram Reel</option>
        </select>
        <label>{kind === "reel" ? "Reel link (required)" : "Story link (optional)"}</label>
        <input name="postUrl" type="url" placeholder="https://www.instagram.com/reel/..." required={kind === "reel"} />
        <label>Screenshot or screen recording (showing your username, the post, and the time)</label>
        <input name="screenshot" type="file" accept="image/*,video/mp4,video/quicktime" required />
        <div className="row2">
          <div><label>Views</label><input name="views" type="number" min="0" defaultValue="0" /></div>
          <div><label>Likes</label><input name="likes" type="number" min="0" defaultValue="0" /></div>
        </div>
        <div className="row2">
          <div><label>Comments</label><input name="comments" type="number" min="0" defaultValue="0" /></div>
          <div><label>Shares</label><input name="shares" type="number" min="0" defaultValue="0" /></div>
        </div>
        <label>Saves</label>
        <input name="saves" type="number" min="0" defaultValue="0" />
        <p style={{ marginTop: 16 }}>
          <button disabled={state.busy}>{state.busy ? "Uploading..." : "Submit proof"}</button>
        </p>
        {state.error && <p className="err">{state.error}</p>}
      </form>
    </div>
  );
}
