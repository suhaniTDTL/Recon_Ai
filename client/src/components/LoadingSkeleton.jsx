import React from 'react';
import Card from './Card';

export default function LoadingSkeleton() {
  return (
    <Card animate={false}>
      <div className="kpi-card skeleton-pulse" style={{ minHeight: '102px', display: 'flex', flexDirection: 'column', gap: '12px', padding: '16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{ width: '44px', height: '44px', borderRadius: '12px', background: '#e2e8f0' }}></div>
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <div style={{ width: '40%', height: '12px', borderRadius: '4px', background: '#e2e8f0' }}></div>
            <div style={{ width: '70%', height: '22px', borderRadius: '4px', background: '#e2e8f0' }}></div>
          </div>
        </div>
        <div style={{ width: '100%', height: '6px', borderRadius: '3px', background: '#e2e8f0', marginTop: '12px' }}></div>
      </div>
    </Card>
  );
}
