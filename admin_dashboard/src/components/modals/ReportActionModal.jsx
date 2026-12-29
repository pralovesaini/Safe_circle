import React from 'react';
import { QUICK_ACTION_PRESETS } from '../../constants/dashboard';

export default function ReportActionModal({
  report,
  actionStatus,
  onActionStatusChange,
  actionTakenText,
  onActionTakenTextChange,
  actionNotesText,
  onActionNotesTextChange,
  submitting,
  onClose,
  onSubmit
}) {
  if (!report) return null;

  return (
    <div className="fixed inset-0 bg-black/55 backdrop-blur-xs flex items-center justify-center p-4 z-50">
      <div className="sc-card rounded-2xl p-6 max-w-lg w-full space-y-4">
        <div className="flex justify-between items-start">
          <div>
            <h3 className="text-base font-bold sc-text">
              Take Authority Action / Resolve Problem
            </h3>
            <p className="text-xs sc-muted mt-0.5">
              {report.category} • {report.locality?.name || 'Locality'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="sc-muted hover:text-[#CA2851] text-lg font-bold"
          >
            ×
          </button>
        </div>

        <div className="p-3 sc-card-soft rounded-xl text-xs sc-text-2">
          {report.sanitizedDescription || report.description}
        </div>

        <form onSubmit={onSubmit} className="space-y-3">
          <div>
            <label className="text-xs font-semibold sc-text-2 block mb-1">
              New Report Status (visible on Citizen Mobile App)
            </label>
            <select
              value={actionStatus}
              onChange={(e) => {
                const val = e.target.value;
                onActionStatusChange(val);
                onActionTakenTextChange(QUICK_ACTION_PRESETS[val] || '');
              }}
              className="w-full px-3 py-2 sc-input rounded-xl text-xs"
            >
              <option value="COMMUNITY_VERIFIED">VERIFIED (Confirmed Report)</option>
              <option value="UNDER_REVIEW">UNDER REVIEW (Police / Team Inspecting)</option>
              <option value="RESOLVED">RESOLVED (Problem Solved / Hazard Cleared)</option>
              <option value="DISMISSED">DISMISSED (Closed / No Hazard)</option>
            </select>
          </div>

          <div>
            <label className="text-xs font-semibold sc-text-2 block mb-1">
              Official Action Taken (headline shown on Mobile App)
            </label>
            <input
              type="text"
              required
              value={actionTakenText}
              onChange={(e) => onActionTakenTextChange(e.target.value)}
              placeholder="e.g. Patrol unit dispatched & broken streetlight repaired"
              className="w-full px-3 py-2 sc-input rounded-xl text-xs"
            />
          </div>

          <div>
            <label className="text-xs font-semibold sc-text-2 block mb-1">
              Detailed Resolution Notes (optional)
            </label>
            <textarea
              rows={3}
              value={actionNotesText}
              onChange={(e) => onActionNotesTextChange(e.target.value)}
              placeholder="Enter resolution summary or citizen instructions..."
              className="w-full px-3 py-2 sc-input rounded-xl text-xs"
            />
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 sc-btn-soft text-xs rounded-xl font-semibold"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="px-4 py-2 sc-marple-btn text-xs rounded-xl font-semibold disabled:opacity-50"
            >
              {submitting ? 'Saving Action...' : 'Publish Status & Action'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
