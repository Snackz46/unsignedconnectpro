// Mock authentication client for demo purposes - Version 2.0
class MockSupabaseClient {
  auth = {
    signInWithOtp: async ({ email }: { email: string }) => {
      console.log('✅ MOCK AUTHENTICATION: Sending magic link to', email);
      console.log('✅ NO REAL NETWORK CALLS MADE');
      // Simulate successful email sending
      await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate network delay
      return { error: null };
    },
    getSession: async () => {
      // Check if user is "logged in" via localStorage
      const mockSession = localStorage.getItem('mock_session');
      if (mockSession) {
        console.log('✅ MOCK SESSION FOUND:', JSON.parse(mockSession));
        return {
          data: {
            session: {
              user: { id: 'mock_user', email: JSON.parse(mockSession).email }
            }
          }
        };
      }
      console.log('✅ NO MOCK SESSION FOUND');
      return { data: { session: null } };
    }
  };
}

// For client-side usage only - safe for browser environment
export function createSupabaseClient() {
  // Only create client in browser environment
  if (typeof window === 'undefined') {
    console.log('⚠️ Server-side environment detected, returning null');
    return null;
  }
  
  console.log('🚀 USING MOCK SUPABASE CLIENT FOR DEMO - NO REAL API CALLS');
  console.log('🔒 All authentication is simulated locally');
  return new MockSupabaseClient() as any;
}
