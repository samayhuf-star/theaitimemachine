import { rpc } from "@/lib/supabase";
import { SITE_URL, PAY_PER_POST, TARGET_URL } from "@/lib/config";

export const dynamic = "force-dynamic";
export const metadata = { title: "Your dashboard | The AI Time Machine" };

const fmt = (n) => Number(n || 0).toLocaleString("en-IN");

export default async function Dashboard({ params }) {
  const { token } = await params;
  let d = null;
  try {
    d = await rpc("inf_dashboard", { p_token: token });
  } catch {}
  if (!d)
    return (
      <div className="wrap">
        <div className="card"><h1>Dashboard not found</h1><p className="sub">Use the link from your welcome email.</p></div>
      </div>
    );

  const link = `${SITE_URL}/go/${d.code}`;
  const max = Math.max(1, ...d.clicks_by_day.map((x) => x.clicks));
  const tot = d.proofs.reduce(
    (a, p) => ({ views: a.views + p.views, likes: a.likes + p.likes, comments: a.comments + p.comments, shares: a.shares + p.shares, saves: a.saves + p.saves }),
    { views: 0, likes: 0, comments: 0, shares: 0, saves: 0 }
  );
  const earned = d.posts_approved * PAY_PER_POST;
  const paid = d.posts_paid * PAY_PER_POST;

  return (
    <div className="wrap wide">
      <h1>Hi {d.name}</h1>
      <p className="sub">@{d.handle} · Creator dashboard</p>

      <div className="card">
        <b>Your tracking link</b>
        <div className="copy" style={{ marginTop: 8 }}>{link}</div>
        <p className="sub" style={{ marginTop: 8 }}>Use this link in your Story link sticker, bio and caption. It leads to {TARGET_URL}.</p>
        <a className="btn" href={`/influencers/proof?token=${token}`}>Submit proof of a post</a>
      </div>

      <h2>Link performance</h2>
      <div className="grid">
        <div className="stat"><b>{fmt(d.clicks_total)}</b><span>Link clicks</span></div>
        <div className="stat"><b>{fmt(d.signups)}</b><span>Signups</span></div>
        <div className="stat"><b>{fmt(d.purchases)}</b><span>Purchases</span></div>
      </div>
      <div className="card" style={{ marginTop: 12 }}>
        <b>Clicks, last 30 days</b>
        {d.clicks_by_day.length === 0 ? (
          <p className="sub">No clicks yet.</p>
        ) : (
          <div className="bars">
            {d.clicks_by_day.map((x) => (
              <div key={x.day} title={`${x.day}: ${x.clicks}`} style={{ height: `${(x.clicks / max) * 100}%` }}>
                <small>{x.clicks}</small>
              </div>
            ))}
          </div>
        )}
      </div>

      <h2>Post performance (as you reported)</h2>
      <div className="grid">
        <div className="stat"><b>{fmt(tot.views)}</b><span>Views</span></div>
        <div className="stat"><b>{fmt(tot.likes)}</b><span>Likes</span></div>
        <div className="stat"><b>{fmt(tot.comments)}</b><span>Comments</span></div>
        <div className="stat"><b>{fmt(tot.shares)}</b><span>Shares</span></div>
        <div className="stat"><b>{fmt(tot.saves)}</b><span>Saves</span></div>
      </div>

      <h2>Earnings</h2>
      <div className="grid">
        <div className="stat"><b>Rs {fmt(earned)}</b><span>Approved ({d.posts_approved} posts × Rs {PAY_PER_POST})</span></div>
        <div className="stat"><b>Rs {fmt(paid)}</b><span>Paid</span></div>
        <div className="stat"><b>Rs {fmt(earned - paid)}</b><span>Pending payout</span></div>
      </div>

      <h2>Your submissions</h2>
      <div className="card">
        {d.proofs.length === 0 ? (
          <p className="sub">Nothing submitted yet.</p>
        ) : (
          <table>
            <thead><tr><th>Date</th><th>Type</th><th>Link</th><th>Views</th><th>Likes</th><th>Status</th></tr></thead>
            <tbody>
              {d.proofs.map((p) => (
                <tr key={p.id}>
                  <td>{new Date(p.created_at).toLocaleDateString("en-IN")}</td>
                  <td>{p.kind}</td>
                  <td>{p.post_url ? <a href={p.post_url} target="_blank" rel="noreferrer">open</a> : "-"}</td>
                  <td>{fmt(p.views)}</td>
                  <td>{fmt(p.likes)}</td>
                  <td><span className={`pill ${p.status}`}>{p.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
