// src/components/Post/CreatePost.jsx
// Form for creating a new post with optional image upload.

import React, { useState, useRef } from 'react';
import Avatar from '../UI/Avatar';
import { createPost } from '../../services/postService';

const CreatePost = ({ user, profile, onPostCreated }) => {
  const [content, setContent] = useState('');
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const fileInputRef = useRef(null); // Ref to trigger hidden file input

  // Handle image file selection and generate a preview URL
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith('image/')) {
      setError('Please select an image file.');
      return;
    }

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      setError('Image must be smaller than 5MB.');
      return;
    }

    setImageFile(file);
    // Create a local preview URL — no upload yet, just for display
    setImagePreview(URL.createObjectURL(file));
    setError('');
  };

  const removeImage = () => {
    setImageFile(null);
    setImagePreview(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!content.trim() && !imageFile) return; // Nothing to post

    setLoading(true);
    setError('');

    try {
      const newPost = await createPost(user.id, content.trim(), imageFile);
      // Notify parent component so it can add the post to the feed
      if (onPostCreated) onPostCreated(newPost);
      // Reset form
      setContent('');
      setImageFile(null);
      setImagePreview(null);
    } catch (err) {
      setError('Failed to create post. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const username = profile?.username || user?.user_metadata?.username || 'You';
  const canSubmit = (content.trim() || imageFile) && !loading;

  return (
    <div className="create-post-card">
      <div className="create-post-top">
        <Avatar
          src={profile?.avatar_url}
          username={username}
          size={44}
        />
        <textarea
          className="create-post-textarea"
          placeholder={`What's on your mind, ${username.split(' ')[0]}?`}
          value={content}
          onChange={(e) => setContent(e.target.value)}
          rows={content.split('\n').length > 1 ? undefined : 2}
        />
      </div>

      {/* Image preview */}
      {imagePreview && (
        <div className="image-preview-wrapper">
          <img src={imagePreview} alt="Preview" className="image-preview" />
          <button className="image-preview-remove" onClick={removeImage} title="Remove image">
            ✕
          </button>
        </div>
      )}

      {error && (
        <div style={{ color: 'var(--color-error)', fontSize: '0.875rem', marginTop: '8px' }}>
          {error}
        </div>
      )}

      <div className="create-post-actions">
        <div className="create-post-tools">
          {/* Hidden file input — triggered by the visible button */}
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            style={{ display: 'none' }}
            id="post-image-upload"
          />
          <label htmlFor="post-image-upload" className="tool-btn" style={{ cursor: 'pointer' }}>
            🖼 Photo
          </label>
        </div>

        <button
          onClick={handleSubmit}
          className="btn-primary"
          disabled={!canSubmit}
          style={{ padding: '8px 20px', fontSize: '0.875rem' }}
        >
          {loading ? 'Posting…' : 'Post'}
        </button>
      </div>
    </div>
  );
};

export default CreatePost;