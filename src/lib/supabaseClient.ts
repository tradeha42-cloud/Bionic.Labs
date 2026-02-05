import { createClient } from '@supabase/supabase-js';

// Environment Detection
const isAIStudio = () => {
  if (typeof window === 'undefined') return false;
  return window.location.hostname.includes('scf.usercontent.goog') || 
         window.location.hostname.includes('ai.studio') ||
         // Fallback for local development if needed without keys
         (!process.env.NEXT_PUBLIC_SUPABASE_URL && window.location.hostname === 'localhost');
};

const IS_MOCK_MODE = isAIStudio();

// --- MOCK CLIENT IMPLEMENTATION ---
const createMockClient = () => {
  console.log('%c 🛡️ RUNNING IN MOCK MODE (AI Studio Compatible) ', 'background: #0F172A; color: #10B981; border: 1px solid #10B981; padding: 4px; border-radius: 4px;');
  
  const getMockUser = () => {
    const stored = localStorage.getItem('bionic_mock_user');
    return stored ? JSON.parse(stored) : null;
  };

  return {
    auth: {
      getUser: async () => {
        const user = getMockUser();
        return { data: { user }, error: null };
      },
      signInWithOAuth: async ({ provider }: { provider: string }) => {
        console.log(`[Mock] Signing in with ${provider}...`);
        // Simulate network delay
        await new Promise(resolve => setTimeout(resolve, 800));
        
        const mockUser = {
          id: 'mock-user-123',
          email: 'demo@bionic.labs',
          user_metadata: {
            avatar_url: `https://api.dicebear.com/7.x/avataaars/svg?seed=${provider}`,
            full_name: 'Bionic User (Demo)',
          },
          role: 'authenticated'
        };
        
        localStorage.setItem('bionic_mock_user', JSON.stringify(mockUser));
        
        // In a real app this redirects, but for mock we just reload or let the app state update
        window.location.reload(); 
        return { data: { user: mockUser }, error: null };
      },
      signOut: async () => {
        console.log('[Mock] Signing out...');
        localStorage.removeItem('bionic_mock_user');
        window.location.reload();
        return { error: null };
      },
      onAuthStateChange: (callback: any) => {
        // Simple mock implementation
        const user = getMockUser();
        callback(user ? 'SIGNED_IN' : 'SIGNED_OUT', { user });
        return { data: { subscription: { unsubscribe: () => {} } } };
      }
    },
    from: (table: string) => {
      console.log(`[Mock DB] accessing table: ${table}`);
      return {
        select: async () => {
          // Return mock data based on table
          if (table === 'analytics') return { data: [{ views: 1000 }], error: null };
          return { data: [], error: null };
        },
        insert: async (data: any) => {
          console.log(`[Mock DB] Insert into ${table}:`, data);
          return { data, error: null };
        }
      };
    }
  };
};

// --- REAL CLIENT IMPLEMENTATION ---
const createRealClient = () => {
  const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
  const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';
  
  if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
    console.warn('Supabase keys missing, falling back to mock mode.');
    return createMockClient();
  }
  
  return createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
};

// Export the appropriate client
export const supabase = IS_MOCK_MODE ? createMockClient() : createRealClient();

// Helper functions that abstract the complexity
export const signInWithProvider = async (provider: 'google' | 'github') => {
  try {
    const { data, error } = await supabase.auth.signInWithOAuth({
      provider: provider,
      options: {
        redirectTo: window.location.origin,
      },
    });
    if (error) throw error;
    return data;
  } catch (error) {
    console.error('Error signing in:', error);
    return null;
  }
};

export const signOut = async () => {
  const { error } = await supabase.auth.signOut();
  if (error) console.error('Error signing out:', error);
};

export const isMockEnvironment = () => IS_MOCK_MODE;