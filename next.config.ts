import type { NextConfig } from "next";

// NEXT_PUBLIC_ values are compiled into the browser bundle, and a secret key
// bypasses Row Level Security. Fail the build if one is pasted there by mistake:
// the previous deploy stays live and the key never ships.
for (const [name, value] of [
  ["NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY", process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY],
  ["NEXT_PUBLIC_SUPABASE_ANON_KEY", process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY],
]) {
  if (value?.trim().startsWith("sb_secret_")) {
    throw new Error(`${name} holds a secret key. Use the publishable key (sb_publishable_…).`);
  }
}

const nextConfig: NextConfig = {
  // Image configuration for Netlify
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
