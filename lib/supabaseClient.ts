import { createClientComponentClient } from "@supabase/auth-helpers-nextjs";

// For client-side usage
export function createSupabaseClient() {
  return createClientComponentClient();
}
