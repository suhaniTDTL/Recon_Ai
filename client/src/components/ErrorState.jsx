import React from 'react';

export default function ErrorState({ message, onRetry }) {
  return (
    <div style={{ padding: '40px', background: '#fee2e2', color: '#ef4444', borderRadius: '24px', border: '1px solid #fca5a5', textAlign: 'center', width: '100%', gridColumn: '1 / -1' }}>
      <h3 style={{ margin: '0 0 8px 0', fontSize: '18px', fontWeight: 700 }}>Error Loading Dashboard Data</h3>
      <p style={{ margin: '0 0 16px 0', fontSize: '14px' }}>{message || 'Could not connect to the real-time reconciliation backend.'}</p>
      {onRetry && (
        <button className="btn-primary" onClick={onRetry} style={{ background: '#ef4444', border: 'none', color: '#fff', padding: '10px 20px', borderRadius: '12px', fontWeight: 600, cursor: 'pointer' }}>
          Retry Connection
        </button>
      )}
    </div>
  );
}
