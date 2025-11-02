
import { createSupabaseServerClient } from './supabaseClient';
import 'server-only';

export const getSession = async () => {
  const supabase = createSupabaseServerClient();
  try {
    const { data: { session } } = await supabase.auth.getSession();
    return session;
  } catch (error) {
    console.error('Error getting session:', error);
    return null;
  }
};
