// src/hooks/usePosts.js
// Custom hook for fetching and managing post state.
// Separates data-fetching logic from UI components.

import { useState, useEffect, useCallback } from 'react';
import { fetchFeed } from '../services/postService';

export const usePosts = (currentUserId) => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // useCallback memoizes the function so it doesn't re-create on every render
  const loadPosts = useCallback(async () => {
    try {
      setLoading(true);
      const data = await fetchFeed(currentUserId);
      setPosts(data || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [currentUserId]);

  useEffect(() => {
    loadPosts();
  }, [loadPosts]);

  // Expose a refresh function so components can trigger a reload
  return { posts, setPosts, loading, error, refresh: loadPosts };
};