import { SUPABASE_URL, SUPABASE_ANON_KEY } from "./config";

const headers = {
  apikey: SUPABASE_ANON_KEY,
  Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
  "Content-Type": "application/json",
};

// Calls a Postgres function through PostgREST. Throws Error(message) with the DB exception text.
export async function rpc(name, args) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/rpc/${name}`, {
    method: "POST",
    headers,
    body: JSON.stringify(args),
    cache: "no-store",
  });
  const text = await res.text();
  let data = null;
  try {
    data = text ? JSON.parse(text) : null;
  } catch {}
  if (!res.ok) throw new Error((data && (data.message || data.error)) || `RPC ${name} failed (${res.status})`);
  return data;
}

export async function uploadProof(path, file) {
  const res = await fetch(`${SUPABASE_URL}/storage/v1/object/inf-proofs/${path}`, {
    method: "POST",
    headers: {
      apikey: SUPABASE_ANON_KEY,
      Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
      "Content-Type": file.type || "application/octet-stream",
    },
    body: Buffer.from(await file.arrayBuffer()),
  });
  if (!res.ok) throw new Error(`Upload failed (${res.status})`);
}

export const proofUrl = (path) => `${SUPABASE_URL}/storage/v1/object/public/inf-proofs/${path}`;
