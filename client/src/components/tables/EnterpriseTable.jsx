import React from 'react';
import Badge from '../Badge';
import { MoreHorizontal, Search, Filter, Download } from 'lucide-react';
import { handleAction } from '../../utils/alert';


export default function EnterpriseTable({ columns, data, title, actions = true }) {
  return (
    <div className="enterprise-table-container">
      {(title || actions) && (
        <div className="table-header">
          {title && <h3>{title}</h3>}
          {actions && (
            <div className="table-actions">
              <div className="search-box">
                <Search size={16} />
                <input type="text" placeholder="Search..." />
              </div>
              <button className="btn-icon" onClick={(e) => { e.stopPropagation(); handleAction(); }}><Filter size={18} /></button>
              <button className="btn-icon" onClick={(e) => { e.stopPropagation(); handleAction(); }}><Download size={18} /></button>
            </div>
          )}
        </div>
      )}
      <div className="table-responsive">
        <table>
          <thead>
            <tr>
              {columns.map((col, idx) => (
                <th key={idx}>{col.header}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.length === 0 ? (
              <tr>
                <td colSpan={columns.length} style={{ textAlign: 'center', padding: '40px', color: '#63718a', fontWeight: 500 }}>
                  No users available
                </td>
              </tr>
            ) : (
              data.map((row, idx) => (
                <tr key={idx}>
                  {columns.map((col, cIdx) => {
                    const cellData = typeof col.key === 'function' ? col.key(row) : row[col.key];
                    return (
                      <td key={cIdx}>
                        {col.render ? col.render(cellData, row) : cellData}
                      </td>
                    );
                  })}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
