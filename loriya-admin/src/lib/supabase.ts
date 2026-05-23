import { createClient, type SupabaseClient } from '@supabase/supabase-js'

declare global {
  interface Window {
    LORIYA_SUPABASE?: { url?: string; anonKey?: string }
  }
}

function readConfig() {
  const runtime =
    typeof window !== 'undefined' ? window.LORIYA_SUPABASE : undefined
  return {
    url: (import.meta.env.VITE_SUPABASE_URL || runtime?.url || '').trim(),
    anonKey: (import.meta.env.VITE_SUPABASE_ANON_KEY || runtime?.anonKey || '').trim(),
  }
}

let client: SupabaseClient | null = null

export function isSupabaseConfigured() {
  const { url, anonKey } = readConfig()
  return Boolean(url && anonKey)
}

/** Returns Supabase client. Throws a clear error if keys are missing. */
export function getSupabase(): SupabaseClient {
  const { url, anonKey } = readConfig()
  if (!url || !anonKey) {
    throw new Error(
      'Supabase is not configured. Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in .env (local) or Vercel Environment Variables, then redeploy.',
    )
  }
  if (!client) {
    client = createClient(url, anonKey)
  }
  return client
}
