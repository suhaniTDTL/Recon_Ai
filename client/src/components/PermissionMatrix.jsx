import React from 'react';

export default function PermissionMatrix({ data }) {
  const permissions = ['View', 'Create', 'Edit', 'Delete', 'Approve', 'Export'];
  const modules = [
    'Dashboard', 'Upload Statements', 'Exception Queue', 'Audit Dashboard', 
    'AI Studio', 'Rule Engine', 'Role Manager', 'User Management', 'Reports'
  ];

  return (
    <div className="permission-matrix" style={{ overflowX: 'auto' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th style={{ textAlign: 'left', padding: '16px', borderBottom: '2px solid #f1f5f9' }}>Module</th>
            {permissions.map(p => (
              <th key={p} style={{ padding: '16px', borderBottom: '2px solid #f1f5f9', fontSize: '12px' }}>{p}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {modules.map(module => (
            <tr key={module}>
              <td style={{ padding: '16px', borderBottom: '1px solid #f1f5f9', fontWeight: 600 }}>{module}</td>
              {permissions.map(p => (
                <td key={p} style={{ padding: '16px', borderBottom: '1px solid #f1f5f9', textAlign: 'center' }}>
                  <input 
                    type="checkbox" 
                    defaultChecked={module === 'Dashboard' || (module === 'Reports' && p === 'View')}
                    style={{ width: '18px', height: '18px', cursor: 'pointer', accentColor: '#6366f1' }}
                  />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
