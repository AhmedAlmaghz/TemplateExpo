import 'react-native-url-polyfill/auto';
import { createClient } from '@supabase/supabase-js';
import * as SecureStore from 'expo-secure-store';

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL || '';
const supabaseKey = process.env.EXPO_PUBLIC_SUPABASE_KEY || '';

const isDemoMode = !supabaseUrl || !supabaseKey;

if (isDemoMode) {
  console.info('🚀 App running in Showcase/Demo Mode (Missing Supabase Keys)');
}

// Mock implementation for Showcase Mode
const mockSupabase: any = {
  auth: {
    signInWithPassword: async ({ email, password }) => {
      console.log('Demo Login attempt:', email);
      if (email === 'admin@scaffold.com' && password === '123456') {
        const mockUser = {
          id: 'demo-user-123',
          email: 'admin@scaffold.com',
          user_metadata: { full_name: 'Premium Demo User' },
          role: 'admin',
        };
        const mockSession = {
          access_token: 'demo-token',
          refresh_token: 'demo-refresh',
          expires_in: 3600,
          user: mockUser,
        };
        return { data: { session: mockSession, user: mockUser }, error: null };
      }
      return { 
        data: { session: null, user: null }, 
        error: { message: 'Invalid credentials for Demo Mode. Use admin@scaffold.com / 123456' } 
      };
    },
    signUp: async ({ email }) => {
      return { data: { user: { email, id: 'new-user' } }, error: null };
    },
    signOut: async () => {
      return { error: null };
    },
    getSession: async () => {
      return { data: { session: null }, error: null };
    },
    onAuthStateChange: (callback: any) => {
      // Return a dummy subscription
      return { data: { subscription: { unsubscribe: () => {} } } };
    },
    getUser: async () => {
        return { data: { user: null }, error: null };
    }
  },
  from: (table: string) => ({
    select: () => ({
        order: () => ({
            limit: () => {
                if (table === 'profiles') {
                    return Promise.resolve({ data: [{ id: 'demo-user-123', full_name: 'Premium Demo User' }], error: null });
                }
                if (table === 'notifications') {
                    return Promise.resolve({ 
                        data: [
                            { id: 1, title: 'Welcome to the Scaffold!', content: 'Enjoy your tour.', created_at: new Date().toISOString() },
                            { id: 2, title: 'System Update', content: 'SDK 55 is now the standard.', created_at: new Date().toISOString() }
                        ], 
                        error: null 
                    });
                }
                return Promise.resolve({ data: [], error: null });
            }
        })
    }),
    insert: () => Promise.resolve({ data: null, error: null }),
    update: () => Promise.resolve({ data: null, error: null }),
  })
};

export const supabase = isDemoMode 
  ? mockSupabase 
  : createClient(supabaseUrl, supabaseKey, {
      auth: {
        storage: {
          getItem: (key) => SecureStore.getItemAsync(key),
          setItem: (key, value) => SecureStore.setItemAsync(key, value),
          removeItem: (key) => SecureStore.deleteItemAsync(key),
        },
        autoRefreshToken: true,
        persistSession: true,
        detectSessionInUrl: false,
      },
    });
