// Public Supabase values (the anon key is designed to be public; data is protected by locked-down functions).
export const SUPABASE_PUBLIC = {
  url: process.env.NEXT_PUBLIC_SUPABASE_URL || "https://ceaadvbsjfrholgvddac.supabase.co",
  anon:
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
    "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNlYWFkdmJzamZyaG9sZ3ZkZGFjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTUyNjMyMTgsImV4cCI6MjExMDgzOTIxOH0.a5spXoYnk5xzLT1wUKFx93IVkds1iw4PqXftCPO0DZY",
};
