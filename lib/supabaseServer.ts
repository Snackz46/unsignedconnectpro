import { createServerComponentClient } from "@supabase/auth-helpers-nextjs";
import { cookies } from "next/headers";
import 'server-only';

// For server-side usage only
export function createSupabaseServerClient() {
  return createServerComponentClient({ cookies });
}