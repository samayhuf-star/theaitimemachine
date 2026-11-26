// Public values (anon key is safe to expose; all access goes through locked-down RPC functions).
export const SUPABASE_URL = process.env.SUPABASE_URL || "https://ceaadvbsjfrholgvddac.supabase.co";
export const SUPABASE_ANON_KEY =
  process.env.SUPABASE_ANON_KEY ||
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNlYWFkdmJzamZyaG9sZ3ZkZGFjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTUyNjMyMTgsImV4cCI6MjExMDgzOTIxOH0.a5spXoYnk5xzLT1wUKFx93IVkds1iw4PqXftCPO0DZY";

export const SITE_URL = (process.env.SITE_URL || "http://localhost:3000").replace(/\/$/, "");
export const TARGET_URL = process.env.TARGET_URL || "https://theaitimemachine.com/55-ai-agents";
export const MAIL_FROM = process.env.MAIL_FROM || "The AI Time Machine <creators@sozal.pro>";
export const INSTAGRAM_PAGE = process.env.INSTAGRAM_PAGE || "theaitimemachine_ai";
export const CONTENT_URL = process.env.CONTENT_URL || ""; // link to the videos + caption pack
export const PAY_PER_POST = 50;
export const MIN_FOLLOWERS = 20000;

export const CAPTION =
  process.env.CAPTION ||
  "Your own AI team, working 24x7. Check it out: link in my story. @theaitimemachine_ai #AITimeMachine #AIagents";
