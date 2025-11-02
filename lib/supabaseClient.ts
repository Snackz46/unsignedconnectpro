import { createBrowserClient } from "@supabase/ssr";

// Mock authentication client for demo purposes
class MockSupabaseClient {
  auth = {
    signInWithOtp: async ({ email }: { email: string }) => {
      console.log('Mock: Sending magic link to', email);
      // Simulate successful email sending
      return { error: null };
    },
    getSession: async () => {
      // Check if user is "logged in" via localStorage
      const mockSession = localStorage.getItem('mock_session');
      if (mockSession) {
        return {
          data: {
            session: {
              user: { id: 'mock_user', email: JSON.parse(mockSession).email }
            }
          }
        };
      }
      return { data: { session: null } };
    }
  };
}

// For client-side usage only - safe for browser environment
export function createSupabaseClient() {
  // Only create client in browser environment
  if (typeof window === 'undefined') {
    return null;
  }
  
  // Try real Supabase first, fallback to mock
  try {
    const supabaseUrl = "https://wwrmuodhzbihiawxhfct.supabase.co";
    const supabaseAnonKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Ind3cm11b2RoemJpaGlhd3hoZmN0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjAyNzk3OTksImV4cCI6MjA3NTg1NTc5OX0.bh6DzLC3B2-l_FyqYASv58yh77l9MJafwZ-vdPc7RV8";
    
    console.log('Attempting to create real Supabase client...');
    return createBrowserClient(supabaseUrl, supabaseAnonKey);
  } catch (error) {
    console.warn('Supabase unavailable, using mock client:', error);
    return new MockSupabaseClient() as any;
  }
}
