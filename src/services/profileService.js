// src/services/profileService.js
// API calls related to user profiles.

import { supabase } from './supabase';

// Fetch a single user's profile by their ID
export const fetchProfile = async (userId) => {
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', userId)
    .single();

  if (error) throw error;
  return data;
};

// Update profile fields (username, bio)
export const updateProfile = async (userId, updates) => {
  const { data, error } = await supabase
    .from('profiles')
    .update(updates)
    .eq('id', userId)
    .select()
    .single();

  if (error) throw error;
  return data;
};

// Upload avatar image and update profile with the new URL
export const updateAvatar = async (userId, file) => {
  const fileName = `avatars/${userId}/${Date.now()}-${file.name}`;

  // Upload to Supabase Storage (bucket: 'avatars')
  const { error: uploadError } = await supabase.storage
    .from('avatars')
    .upload(fileName, file, { upsert: true });

  if (uploadError) throw uploadError;

  // Get the public URL for the uploaded file
  const { data: { publicUrl } } = supabase.storage
    .from('avatars')
    .getPublicUrl(fileName);

  // Save the URL in the profiles table
  const { data, error } = await supabase
    .from('profiles')
    .update({ avatar_url: publicUrl })
    .eq('id', userId)
    .select()
    .single();

  if (error) throw error;
  return data;
};