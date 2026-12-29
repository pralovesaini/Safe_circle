import React from 'react';

export default function FlagStationModal({
  station,
  flagReason,
  onReasonChange,
  onClose,
  onConfirm
}) {
  if (!station) return null;

  return (
    <div className="fixed inset-0 bg-black/55 backdrop-blur-xs flex items-center justify-center p-4 z-50">
      <div className="sc-card rounded-2xl p-6 max-w-sm w-full space-y-4">
        <h3 className="text-sm font-bold sc-text">
          {station.isFlaggedOutdated ? 'Clear Outdated Flag' : 'Flag Station Outdated'}
        </h3>
        <p className="text-xs sc-muted">{station.name}</p>
        <div>
          <label className="text-xs sc-muted">Reason</label>
          <input
            type="text"
            value={flagReason}
            onChange={(e) => onReasonChange(e.target.value)}
            className="w-full mt-1 px-3 py-2 sc-input rounded-xl text-xs"
          />
        </div>
        <div className="flex justify-end gap-2 pt-2">
          <button
            onClick={onClose}
            className="px-3.5 py-1.5 sc-btn-soft text-xs rounded-xl font-semibold"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="px-3.5 py-1.5 bg-[#FFB173] hover:opacity-90 text-xs text-[#1A1115] rounded-xl font-bold"
          >
            Confirm
          </button>
        </div>
      </div>
    </div>
  );
}
