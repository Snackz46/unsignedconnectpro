import { createBrowserClient } from "@supabase/ssr";

// For client-side usage only - safe for browser environment
export function createSupabaseClient() {
  // Only create client in browser environment
  if (typeof window === 'undefined') {
    return null;
  }
  
  // Hardcoded values to bypass environment variable issues
  const supabaseUrl = "https://wwrmuodhzbihiawxhfct.supabase.co";
  const supabaseAnonKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Ind3cm11b2RoemJpaGlhd3hoZmN0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjAyNzk3OTksImV4cCI6MjA3NTg1NTc5OX0.bh6DzLC3B2-l_FyqYASv58yh77l9MJafwZ-vdPc7RV8";
  
  console.log('Creating Supabase client with URL:', supabaseUrl);
  
  return createBrowserClient(supabaseUrl, supabaseAnonKey);
}
