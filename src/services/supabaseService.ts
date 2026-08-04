import { isSupabaseConfigured, supabase } from '../lib/supabase';

export async function getSupabaseStatus() {
  return {
    url: import.meta.env.VITE_SUPABASE_URL || null,
    configured: isSupabaseConfigured(),
    client: supabase,
  };
}
