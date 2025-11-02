// Mock server-side Supabase client for demo
export function createSupabaseServerClient() {
  return {
    auth: {
      getSession: async () => ({ data: { session: null } })
    }
  };
}