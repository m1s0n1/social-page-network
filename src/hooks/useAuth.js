// src/hooks/useAuth.js
// Custom hook that provides auth state (user, loading) to any component.
// This is the React pattern for sharing state without prop drilling.

import { useState, useEffect } from 'react';
import { supabase } from '../services/supabase';

export const useAuth = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true); // true until we check session

  useEffect(() => {
    // On mount: check if there's already an active session (persistent login)
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
      setLoading(false);
    });

    // Listen for auth changes: login, logout, token refresh
    // This is what keeps UI in sync with auth state automatically
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
      setLoading(false);
    });

    // Cleanup: remove the listener when the component unmounts
    return () => subscription.unsubscribe();
  }, []);

  return { user, loading };
};