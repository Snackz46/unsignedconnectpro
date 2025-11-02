import { createBrowserClient } from "@supabase/ssr";

// For client-side usage only - safe for browser environment
export function createSupabaseClient() {
  // Only create client in browser environment
  if (typeof window === 'undefined') {
    return null;
  }
  
  // Clean environment variables by removing any whitespace/newlines
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim();
  
  if (!supabaseUrl || !supabaseAnonKey) {
    console.error('Missing Supabase environment variables:', {
      url: !!supabaseUrl,
      key: !!supabaseAnonKey,
      urlValue: supabaseUrl,
      keyLength: supabaseAnonKey?.length
    });
    return null;
  }
  
  console.log('Creating Supabase client with URL:', supabaseUrl);
  
  return createBrowserClient(supabaseUrl, supabaseAnonKey);
}
