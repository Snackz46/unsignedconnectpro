import { createClientComponentClient } from "@supabase/auth-helpers-nextjs";

// For client-side usage only - safe for browser environment
export function createSupabaseClient() {
  // Only create client in browser environment
  if (typeof window === 'undefined') {
    return null;
  }
  
  return createClientComponentClient();
}
