import React from 'react';
import { formatAuditSummary } from '../../utils/formatters';

export default function AuditLogsTab({ auditLogs }) {
  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-xl font-bold sc-text">Administrative Audit Trail</h2>
        <p className="text-xs sc-muted">
          Recorded SOS dispatches, report resolutions, and moderation actions
        </p>
      </div>

      <div className="sc-card rounded-2xl overflow-hidden">
        <table className="w-full text-left text-xs">
          <thead className="sc-thead uppercase text-[10px]">
            <tr>
              <th className="p-3.5">Timestamp</th>
              <th className="p-3.5">Action</th>
              <th className="p-3.5">Actor</th>
              <th className="p-3.5">Details</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--sc-border)] font-mono text-[11px]">
            {auditLogs.map((log) => (
              <tr key={log._id} className="sc-row-hover">
                <td className="p-3.5 sc-muted">{new Date(log.timestamp || log.createdAt).toLocaleString()}</td>
                <td className="p-3.5 text-[#CA2851] font-bold">{log.action}</td>
                <td className="p-3.5 sc-text-2">
                  {log.actor?.email || log.performedByEmail || 'System'}
                </td>
                <td className="p-3.5 sc-text font-sans">{formatAuditSummary(log)}</td>
              </tr>
            ))}
            {auditLogs.length === 0 && (
              <tr>
                <td colSpan="4" className="p-6 text-center sc-muted font-sans">
                  No audit logs recorded yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
