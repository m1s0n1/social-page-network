// src/services/supabase.js
// This file initializes the Supabase client used throughout the app.
// Supabase handles our database, auth, and file storage — no backend needed!

import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.REACT_APP_SUPABASE_URL;
const supabaseAnonKey = process.env.REACT_APP_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables. Check your .env file.');
}

// Create and export the Supabase client — this is our gateway to the backend
export const supabase = createClient(supabaseUrl, supabaseAnonKey);