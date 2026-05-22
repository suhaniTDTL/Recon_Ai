import React from 'react';
import EnterpriseTable from './tables/EnterpriseTable';
import Badge from './Badge';

const mockUploads = [
  { file: 'HDFC_Statement_May_2026.pdf', user: 'admin@reconai.com', time: '2026-05-15 10:30', status: 'Success', ai: '98% Verified', duplicate: 'No', result: '1,240 Matched' },
  { file: 'ICICI_Corp_TXNS.xlsx', user: 'ops_manager@reconai.com', time: '2026-05-15 11:45', status: 'Pending', ai: 'Scanning...', duplicate: 'No', result: '-' },
  { file: 'SBI_DAILY_RECON.csv', user: 'admin@reconai.com', time: '2026-05-14 09:12', status: 'Success', ai: '95% Verified', duplicate: 'Yes (Ignored)', result: '890 Matched' },
  { file: 'KOTAK_MT940_FEED.txt', user: 'system_bot', time: '2026-05-14 00:05', status: 'Failed', ai: 'Parse Error', duplicate: 'No', result: 'Ref Required' },
  { file: 'AXIS_BANK_STMT_V2.pdf', user: 'finance_head@reconai.com', time: '2026-05-13 16:42', status: 'Success', ai: '99% Verified', duplicate: 'No', result: '2,100 Matched' },
];

export default function UploadMonitorTable() {
  const columns = [
    { header: 'File Name', key: 'file' },
    { header: 'Uploaded By', key: 'user' },
    { header: 'Upload Time', key: 'time' },
    { 
      header: 'Status', 
      key: 'status',
      render: (val) => <Badge type={val.toLowerCase()}>{val}</Badge>
    },
    { header: 'AI Check', key: 'ai' },
    { 
      header: 'Duplicate Check', 
      key: 'duplicate',
      render: (val) => (
        <span style={{ color: val.includes('Yes') ? '#ef4444' : '#10b981', fontWeight: 600 }}>
          {val}
        </span>
      )
    },
    { header: 'Processing Result', key: 'result' },
  ];

  return (
    <div className="upload-monitor-table">
      <EnterpriseTable 
        title="Upload Activity Monitoring" 
        columns={columns} 
        data={mockUploads} 
      />
    </div>
  );
}
