// src/services/authService.js
// All authentication-related API calls are centralized here.
// Keeping API calls in services/ keeps components clean and focused on UI.

import { supabase } from './supabase';

// Register a new user with email, password, and a chosen username
export const signUp = async (email, password, username) => {
  // Step 1: Create the auth account
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      // Store username in user metadata so we can access it easily
      data: { username }
    }
  });

  if (error) throw error;

  // Step 2: Create a matching profile row in our 'profiles' table
  if (data.user) {
    const { error: profileError } = await supabase
      .from('profiles')
      .insert({
        id: data.user.id,       // Same ID as auth user — links them together
        username,
        email,
        avatar_url: null,
        bio: ''
      });

    if (profileError) throw profileError;
  }

  return data;
};

// Sign in with email and password
export const signIn = async (email, password) => {
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) throw error;
  return data;
};

// Sign out the current user
export const signOut = async () => {
  const { error } = await supabase.auth.signOut();
  if (error) throw error;
};

// Get the current session (used to check if user is already logged in)
export const getSession = async () => {
  const { data: { session } } = await supabase.auth.getSession();
  return session;
};