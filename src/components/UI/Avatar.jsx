// src/components/UI/Avatar.jsx
// Reusable avatar component. Shows the user's image or a fallback with initials.

import React from 'react';

const Avatar = ({ src, username = '?', size = 40, style = {} }) => {
  // Generate a consistent color from the username using a simple hash
  const getColor = (name) => {
    const colors = ['#7c6df0', '#f0507a', '#f59e0b', '#10b981', '#3b82f6', '#ec4899'];
    let hash = 0;
    for (let i = 0; i < name.length; i++) {
      hash = name.charCodeAt(i) + ((hash << 5) - hash);
    }
    return colors[Math.abs(hash) % colors.length];
  };

  const initial = username.charAt(0).toUpperCase();
  const bgColor = getColor(username);

  const avatarStyle = {
    width: size,
    height: size,
    borderRadius: '50%',
    overflow: 'hidden',
    flexShrink: 0,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: bgColor,
    color: 'white',
    fontWeight: 700,
    fontSize: size * 0.4,
    fontFamily: "'DM Sans', sans-serif",
    border: '2px solid var(--color-border)',
    ...style
  };

  if (src) {
    return (
      <div style={avatarStyle}>
        <img
          src={src}
          alt={username}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          // Fallback to initials if image fails to load
          onError={(e) => { e.target.style.display = 'none'; }}
        />
      </div>
    );
  }

  // No image: show colored circle with initial letter
  return <div style={avatarStyle}>{initial}</div>;
};

export default Avatar;