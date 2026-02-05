import { createClient } from '@supabase/supabase-js';
import { IS_MOCK_MODE } from './env';
import { createMockClient } from './supabase-mock';

const createRealClient = () => {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  
  if (!url || !key) {
    return createMockClient();
  }
  
  return createClient(url, key);
};

// If @supabase/supabase-js is not installed (e.g. strict package.json), we fallback to mock
let supabaseInstance;

try {
  // Check if createClient is available (it might fail if package is missing)
  if (typeof createClient !== 'function') {
    throw new Error('Supabase client library missing');
  }
  supabaseInstance = IS_MOCK_MODE() ? createMockClient() : createRealClient();
} catch (error) {
  console.warn('Supabase client initialization failed or library missing, falling back to mock.');
  supabaseInstance = createMockClient();
}

export const supabase = supabaseInstance;