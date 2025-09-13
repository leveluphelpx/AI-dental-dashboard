// Supabase configuration for future implementation
// This file will be used when implementing real Supabase authentication

export const supabaseConfig = {
  url: import.meta.env.VITE_SUPABASE_URL || "",
  anonKey: import.meta.env.VITE_SUPABASE_ANON_KEY || "",
};

// TODO: Implement Supabase client when environment variables are available
// import { createClient } from '@supabase/supabase-js'
// export const supabase = createClient(supabaseConfig.url, supabaseConfig.anonKey)
