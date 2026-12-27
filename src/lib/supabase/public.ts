import { createClient } from '@supabase/supabase-js';

/**
 * Cookie-less anonymous Supabase client for public storefront Server Components
 * and cached queries. Using this instead of `@/lib/supabase/server` prevents
 * Next.js from opting public pages (`/shop`, `/category/[slug]`, `/product/[slug]`)
 * out of ISR/static caching.
 */
export function createPublicClient() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL || '',
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '',
    {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
        detectSessionInUrl: false,
      },
    }
  );
}
