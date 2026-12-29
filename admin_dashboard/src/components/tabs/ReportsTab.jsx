import React, { useState } from 'react';
import { REPORT_STATUS_STYLES } from '../../constants/dashboard';
import ReportActionModal from '../modals/ReportActionModal';

const REPORT_FILTERS = [
  'ALL',
  'REPORTED',
  'COMMUNITY_VERIFIED',
  'UNDER_REVIEW',
  'RESOLVED',
  'DISMISSED'
];

export default function ReportsTab({
  reports,
  onRefresh,
  onQuickVerifyReport,
  actionModalReport,
  actionStatus,
  onActionStatusChange,
  actionTakenText,
  onActionTakenTextChange,
  actionNotesText,
  onActionNotesTextChange,
  submittingReportAction,
  onOpenReportActionModal,
  onCloseReportActionModal,
  onSubmitReportAction
}) {
  const [reportStatusFilter, setReportStatusFilter] = useState('ALL');
  const [reportSearch, setReportSearch] = useState('');

  const filteredReports = reports.filter((r) => {
    const matchStatus = reportStatusFilter === 'ALL' || r.reportStatus === reportStatusFilter;
    const q = reportSearch.trim().toLowerCase();
    const matchSearch =
      !q ||
      (r.category || '').toLowerCase().includes(q) ||
      (r.sanitizedDescription || r.description || '').toLowerCase().includes(q) ||
      (r.locality?.name || '').toLowerCase().includes(q);
    return matchStatus && matchSearch;
  });

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap justify-between items-center gap-3">
        <div>
          <h2 className="text-xl font-bold sc-text">Citizen Incident Reports &amp; Action Console</h2>
          <p className="text-xs sc-muted">
            Verify reports once, start investigation, or resolve problems — actions immediately sync to the Citizen Mobile App
          </p>
        </div>
        <button
          onClick={onRefresh}
          className="px-3.5 py-1.5 sc-btn-soft rounded-xl text-xs font-semibold"
        >
          🔄 Refresh Reports
        </button>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {REPORT_FILTERS.map((st) => (
            <button
              key={st}
              onClick={() => setReportStatusFilter(st)}
              className={`px-3 py-1 rounded-full text-[11px] font-semibold transition ${
                reportStatusFilter === st ? 'sc-marple-btn' : 'sc-btn-soft'
              }`}
            >
              {st === 'COMMUNITY_VERIFIED' ? 'VERIFIED' : st.replace(/_/g, ' ')}
            </button>
          ))}
        </div>
        <input
          type="text"
          value={reportSearch}
          onChange={(e) => setReportSearch(e.target.value)}
          placeholder="Search reports by locality or text..."
          className="px-3.5 py-1.5 sc-input rounded-xl text-xs w-64"
        />
      </div>

      <div className="sc-card rounded-2xl overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead className="sc-thead uppercase text-[10px] tracking-wider">
            <tr>
              <th className="p-3.5">Category &amp; Locality</th>
              <th className="p-3.5">Incident Description</th>
              <th className="p-3.5">Severity</th>
              <th className="p-3.5">Status &amp; Verifications</th>
              <th className="p-3.5">Authority Action / Notes</th>
              <th className="p-3.5">Controls</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--sc-border)]">
            {filteredReports.map((r) => {
              const isAlreadyVerified = ['COMMUNITY_VERIFIED', 'UNDER_REVIEW', 'RESOLVED'].includes(
                r.reportStatus
              );
              const isResolved = r.reportStatus === 'RESOLVED';

              return (
                <tr key={r._id} className="sc-row-hover">
                  <td className="p-3.5 align-top">
                    <p className="font-bold sc-text">{r.category}</p>
                    <p className="text-[11px] text-[#CA2851] font-medium">{r.locality?.name || 'N/A'}</p>
                    <p className="text-[10px] sc-muted mt-0.5">
                      {new Date(r.createdAt).toLocaleDateString()}
                    </p>
                  </td>
                  <td className="p-3.5 align-top sc-text-2 max-w-xs">
                    <p className="line-clamp-2">{r.sanitizedDescription || r.description}</p>
                    {r.latitude != null && r.longitude != null && (
                      <a
                        href={`https://www.google.com/maps?q=${r.latitude},${r.longitude}`}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-block text-[10px] text-emerald-700 font-semibold hover:underline mt-1"
                      >
                        📍 View Coords ›
                      </a>
                    )}
                  </td>
                  <td className="p-3.5 align-top">
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        r.severity === 'CRITICAL'
                          ? 'bg-rose-50 text-[#CA2851] border border-[#FF6766]'
                          : r.severity === 'HIGH'
                          ? 'bg-[#FFE3B3]/70 text-amber-900 border border-[#FFB173]'
                          : 'bg-slate-100 text-slate-700 border border-slate-200'
                      }`}
                    >
                      {r.severity || 'MEDIUM'}
                    </span>
                  </td>
                  <td className="p-3.5 align-top space-y-1">
                    <span
                      className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        REPORT_STATUS_STYLES[r.reportStatus] || REPORT_STATUS_STYLES.REPORTED
                      }`}
                    >
                      {(r.reportStatus || r.status || 'REPORTED').replace(/_/g, ' ')}
                    </span>
                    <p className="text-[10px] sc-muted">
                      ✓ {(r.verifiedBy?.length || r.verificationCount || 0)} verification(s)
                    </p>
                  </td>
                  <td className="p-3.5 align-top max-w-xs">
                    {r.actionTaken ? (
                      <div>
                        <p className="text-[11px] font-semibold text-emerald-700">{r.actionTaken}</p>
                        {r.resolutionNotes && (
                          <p className="text-[10px] sc-muted mt-0.5">{r.resolutionNotes}</p>
                        )}
                        {r.reviewedBy?.fullName && (
                          <p className="text-[10px] text-[#CA2851] mt-0.5">
                            By {r.reviewedBy.fullName} ({r.reviewedBy.role})
                          </p>
                        )}
                      </div>
                    ) : (
                      <span className="text-[11px] sc-muted italic">Pending review</span>
                    )}
                  </td>
                  <td className="p-3.5 align-top">
                    <div className="flex flex-wrap gap-1.5">
                      {isAlreadyVerified ? (
                        <span className="px-2 py-1 rounded-lg text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 cursor-default">
                          ✓ Verified
                        </span>
                      ) : (
                        <button
                          onClick={() => onQuickVerifyReport(r)}
                          className="px-2.5 py-1 bg-[#FFB173] hover:opacity-90 text-[#1A1115] rounded-lg text-[10px] font-bold"
                        >
                          Verify
                        </button>
                      )}

                      <button
                        onClick={() =>
                          onOpenReportActionModal(
                            r,
                            isResolved ? 'RESOLVED' : r.reportStatus === 'REPORTED' ? 'UNDER_REVIEW' : 'RESOLVED'
                          )
                        }
                        className="px-2.5 py-1 sc-marple-btn rounded-lg text-[10px] font-semibold"
                      >
                        {isResolved ? 'Update Resolution' : 'Action / Resolve'}
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
            {filteredReports.length === 0 && (
              <tr>
                <td colSpan="6" className="p-6 text-center sc-muted">
                  No reports match this filter.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <ReportActionModal
        report={actionModalReport}
        actionStatus={actionStatus}
        onActionStatusChange={onActionStatusChange}
        actionTakenText={actionTakenText}
        onActionTakenTextChange={onActionTakenTextChange}
        actionNotesText={actionNotesText}
        onActionNotesTextChange={onActionNotesTextChange}
        submitting={submittingReportAction}
        onClose={onCloseReportActionModal}
        onSubmit={onSubmitReportAction}
      />
    </div>
  );
}
