/**
 * Supabase Service Client
 * Uses the secret key to bypass RLS for admin operations
 * ONLY use this in server-side API routes where you need to access data across users
 */

import { createClient } from '@supabase/supabase-js';
import type { Database } from './supabase';

/**
 * Create a Supabase client with the secret key (`sb_secret_…`), falling back to
 * the legacy service role key until the legacy keys are deactivated
 * This bypasses Row Level Security (RLS) policies
 * Use with extreme caution and only in trusted server-side code
 */
export function createServiceClient() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseSecretKey =
    process.env.SUPABASE_SECRET_KEY?.trim() ||
    process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();

  if (!supabaseUrl || !supabaseSecretKey) {
    throw new Error('Missing Supabase environment variables for service client');
  }

  return createClient<Database>(supabaseUrl, supabaseSecretKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });
}

