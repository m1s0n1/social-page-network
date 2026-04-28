// src/components/UI/LoadingSpinner.jsx

import React from 'react';

const LoadingSpinner = ({ message = 'Loading...' }) => (
  <div className="loading-spinner">
    <div className="spinner"></div>
    <span>{message}</span>
  </div>
);

export default LoadingSpinner;