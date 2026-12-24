/**
 * The public Supabase API key: safe in the browser, Row Level Security applies.
 *
 * Prefers the publishable key (`sb_publishable_…`) and falls back to the legacy
 * `anon` key, which Supabase is deprecating in early 2027. Drop the fallback
 * once the legacy keys are deactivated. The secret key is read only in
 * `supabase-service.ts`.
 *
 * Each variable must stay a plain `process.env.NEXT_PUBLIC_X` read: that is the
 * only form Next.js inlines into the browser bundle.
 */
export const supabasePublishableKey =
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY?.trim() ||
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim() ||
  '';
