"use client";
import { useState } from "react";
import { SUPABASE_PUBLIC } from "./public";

export default function Admin() {
  const [key, setKey] = useState("");
  const [data, setData] = useState(null);
  const [err, setErr] = useState("");

  async function call(fn, args) {
    const res = await fetch(`${SUPABASE_PUBLIC.url}/rest/v1/rpc/${fn}`, {
      method: "POST",
      headers: { apikey: SUPABASE_PUBLIC.anon, Authorization: `Bearer ${SUPABASE_PUBLIC.anon}`, "Content-Type": "application/json" },
      body: JSON.stringify(args),
    });
    if (!res.ok) throw new Error("Not allowed");
    return res.json();
  }
  async function load(e) {
    e?.preventDefault();
    try { setErr(""); setData(await call("inf_admin_list", { p_key: key })); } catch { setErr("Wrong admin key."); setData(null); }
  }
  async function setStatus(id, status) {
    await call("inf_admin_set_proof", { p_key: key, p_id: id, p_status: status });
    load();
  }
  const shot = (p) => `${SUPABASE_PUBLIC.url}/storage/v1/object/public/inf-proofs/${p}`;

  if (!data)
    return (
      <div className="wrap">
        <h1>Admin</h1>
        <form className="card" onSubmit={load}>
          <label>Admin key</label>
          <input type="password" value={key} onChange={(e) => setKey(e.target.value)} />
          <p><button>Open</button></p>
          {err && <p className="err">{err}</p>}
        </form>
      </div>
    );

  return (
    <div className="wrap wide">
      <h1>Creator program admin</h1>
      <h2>Proofs ({data.proofs.length})</h2>
      <div className="card" style={{ overflowX: "auto" }}>
        <table>
          <thead><tr><th>Date</th><th>Creator</th><th>UPI</th><th>Type</th><th>Reel</th><th>Proof</th><th>Views/Likes</th><th>Status</th><th></th></tr></thead>
          <tbody>
            {data.proofs.map((p) => (
              <tr key={p.id}>
                <td>{new Date(p.created_at).toLocaleDateString("en-IN")}</td>
                <td>@{p.handle}<br /><small>{p.email}</small></td>
                <td>{p.upi || "-"}</td>
                <td>{p.kind}</td>
                <td>{p.post_url ? <a href={p.post_url} target="_blank" rel="noreferrer">open</a> : "-"}</td>
                <td><a href={shot(p.screenshot_path)} target="_blank" rel="noreferrer">view</a></td>
                <td>{p.views} / {p.likes}</td>
                <td><span className={`pill ${p.status}`}>{p.status}</span></td>
                <td>
                  <button className="small" onClick={() => setStatus(p.id, "approved")}>Approve</button>{" "}
                  <button className="small ghost" onClick={() => setStatus(p.id, "rejected")}>Reject</button>{" "}
                  <button className="small ghost" onClick={() => setStatus(p.id, "paid")}>Paid</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <h2>Creators ({data.influencers.length})</h2>
      <div className="card" style={{ overflowX: "auto" }}>
        <table>
          <thead><tr><th>Name</th><th>Instagram</th><th>Followers</th><th>Email</th><th>Code</th><th>Clicks</th><th>Purchases</th></tr></thead>
          <tbody>
            {data.influencers.map((i) => (
              <tr key={i.code}><td>{i.name}</td><td>@{i.handle}</td><td>{i.followers.toLocaleString("en-IN")}</td><td>{i.email}</td><td>{i.code}</td><td>{i.clicks}</td><td>{i.purchases}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
