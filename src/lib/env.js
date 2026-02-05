export const IS_AI_STUDIO = () => {
  if (typeof window === 'undefined') {
    return process.env.NEXT_PUBLIC_AI_STUDIO === 'true';
  }
  
  const hostname = window.location.hostname || '';
  const href = window.location.href || '';
  
  return (
    hostname.includes('scf.usercontent.goog') ||
    href.includes('ai.studio') ||
    process.env.NEXT_PUBLIC_AI_STUDIO === 'true'
  );
};

export const IS_MOCK_MODE = () => {
  // If we have explicit supabase keys, we are not in mock mode (unless forced)
  if (process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
    return false;
  }
  return true;
};

export const safeLog = (...args) => {
  if (IS_AI_STUDIO()) {
    console.log('🔧 [Bionic.labs]:', ...args);
  }
};