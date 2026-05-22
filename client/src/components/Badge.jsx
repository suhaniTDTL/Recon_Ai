import React from 'react';

export default function Badge({ children, type = '', variant = 'solid' }) {
  const getBadgeClass = () => {
    switch (type.toLowerCase()) {
      case 'critical':
      case 'high':
      case 'error':
        return 'critical';
      case 'medium':
      case 'warning':
      case 'pending':
        return 'medium';
      case 'low':
      case 'success':
      case 'matched':
        return 'low';
      case 'info':
      case 'blue':
        return 'info';
      default:
        return '';
    }
  };

  return (
    <span className={`badge ${getBadgeClass()} ${variant}`}>
      {children}
    </span>
  );
}

