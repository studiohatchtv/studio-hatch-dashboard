import { createClient } from "@supabase/supabase-js";

// Same Supabase project as the app & website. The dashboard requires login;
// admin-only RLS policies gate access to events, profiles, subscribers.
const SUPABASE_URL = "https://qchvgklnydqizjoosfpd.supabase.co";
const SUPABASE_KEY = "sb_publishable_Et4lHFmkn_bMUylPFAagXA_UtAmFVoo";

export const supabase = createClient(SUPABASE_URL, SUPABASE_KEY, {
  auth: { persistSession: true, autoRefreshToken: true },
});
