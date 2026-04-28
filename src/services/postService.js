// src/services/postService.js
// All post-related API calls: creating posts, fetching feed, likes, comments.

import { supabase } from './supabase';

// ─── POSTS ──────────────────────────────────────────────────────────────────

// Fetch all posts for the feed, newest first.
// We JOIN with profiles to get author info and likes count.
export const fetchFeed = async (currentUserId) => {
  const { data, error } = await supabase
    .from('posts')
    .select(`
      *,
      profiles:user_id (id, username, avatar_url),
      likes (id, user_id),
      comments (id, content, user_id, created_at, profiles:user_id (username, avatar_url))
    `)
    .order('created_at', { ascending: false });

  if (error) throw error;
  return data;
};

// Fetch posts by a specific user (for profile page)
export const fetchUserPosts = async (userId) => {
  const { data, error } = await supabase
    .from('posts')
    .select(`
      *,
      profiles:user_id (id, username, avatar_url),
      likes (id, user_id),
      comments (id)
    `)
    .eq('user_id', userId)
    .order('created_at', { ascending: false });

  if (error) throw error;
  return data;
};

// Create a new post
export const createPost = async (userId, content, imageFile) => {
  let image_url = null;

  // If an image was attached, upload it to Supabase Storage first
  if (imageFile) {
    const fileName = `${userId}/${Date.now()}-${imageFile.name}`;
    const { error: uploadError } = await supabase.storage
      .from('post-images')
      .upload(fileName, imageFile);

    if (uploadError) throw uploadError;

    // Get the public URL so we can display the image
    const { data: { publicUrl } } = supabase.storage
      .from('post-images')
      .getPublicUrl(fileName);

    image_url = publicUrl;
  }

  // Insert the post record into the database
  const { data, error } = await supabase
    .from('posts')
    .insert({ user_id: userId, content, image_url })
    .select()
    .single();

  if (error) throw error;
  return data;
};

// Delete a post (only the owner can do this, enforced by RLS policies)
export const deletePost = async (postId) => {
  const { error } = await supabase.from('posts').delete().eq('id', postId);
  if (error) throw error;
};

// ─── LIKES ──────────────────────────────────────────────────────────────────

// Toggle like: if already liked → remove it, otherwise → add it
export const toggleLike = async (postId, userId) => {
  // Check if this user already liked this post
  const { data: existing } = await supabase
    .from('likes')
    .select('id')
    .eq('post_id', postId)
    .eq('user_id', userId)
    .single();

  if (existing) {
    // Already liked — remove the like
    const { error } = await supabase.from('likes').delete().eq('id', existing.id);
    if (error) throw error;
    return false; // Now unliked
  } else {
    // Not liked yet — add the like
    const { error } = await supabase.from('likes').insert({ post_id: postId, user_id: userId });
    if (error) throw error;
    return true; // Now liked
  }
};

// ─── COMMENTS ───────────────────────────────────────────────────────────────

// Add a comment to a post
export const addComment = async (postId, userId, content) => {
  const { data, error } = await supabase
    .from('comments')
    .insert({ post_id: postId, user_id: userId, content })
    .select(`*, profiles:user_id (username, avatar_url)`)
    .single();

  if (error) throw error;
  return data;
};