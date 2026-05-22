import React from 'react';

export default function PageHeader({ title, subtitle, actions }) {
  return (
    <div className="page-header" style={{ marginBottom: '32px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
      <div>
        <h1 style={{ margin: 0, fontSize: '28px', color: '#102044' }}>{title}</h1>
        {subtitle && <p className="card-subtitle" style={{ margin: '4px 0 0' }}>{subtitle}</p>}
      </div>
      {actions && <div className="header-actions" style={{ display: 'flex', gap: '12px' }}>{actions}</div>}
    </div>
  );
}
