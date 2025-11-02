// Mock authentication client for demo purposes
class MockSupabaseClient {
  auth = {
    signInWithOtp: async ({ email }: { email: string }) => {
      console.log('Mock: Sending magic link to', email);
      // Simulate successful email sending
      await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate network delay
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
  
  console.log('Using mock Supabase client for demo');
  return new MockSupabaseClient() as any;
}
