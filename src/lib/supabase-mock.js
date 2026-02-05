import { safeLog } from './env';

export const createMockClient = () => {
  safeLog('🛡️ Initializing Mock Supabase Client');
  
  const getMockUser = () => {
    if (typeof window === 'undefined') return null;
    const stored = localStorage.getItem('bionic_mock_user');
    return stored ? JSON.parse(stored) : null;
  };

  return {
    auth: {
      getUser: async () => {
        const user = getMockUser();
        return { data: { user }, error: null };
      },
      signInWithOAuth: async ({ provider }) => {
        safeLog(`[Mock] Signing in with ${provider}...`);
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
        
        if (typeof window !== 'undefined') {
          localStorage.setItem('bionic_mock_user', JSON.stringify(mockUser));
          window.location.reload(); 
        }
        return { data: { user: mockUser }, error: null };
      },
      signOut: async () => {
        safeLog('[Mock] Signing out...');
        if (typeof window !== 'undefined') {
          localStorage.removeItem('bionic_mock_user');
          window.location.reload();
        }
        return { error: null };
      }
    },
    from: (table) => {
      return {
        select: async () => {
           if (table === 'analytics') return { data: [{ views: 1000 }], error: null };
           return { data: [], error: null };
        },
        insert: async (data) => {
          safeLog(`[Mock DB] Insert into ${table}:`, data);
          return { data, error: null };
        }
      }
    }
  };
};