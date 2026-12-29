import React from 'react';
import FlagStationModal from '../modals/FlagStationModal';
import AddStationModal from '../modals/AddStationModal';

export default function PoliceStationsTab({
  stations,
  flagModalStation,
  onSelectFlagStation,
  flagReason,
  onFlagReasonChange,
  onConfirmFlagStation,
  showAddStationModal,
  onOpenAddStationModal,
  onCloseAddStationModal,
  newStation,
  onNewStationChange,
  onCreateStation
}) {
  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-xl font-bold sc-text">Police Station Directory</h2>
          <p className="text-xs sc-muted">
            Verified police station pins plotted on the command map
          </p>
        </div>
        <button
          onClick={onOpenAddStationModal}
          className="px-3.5 py-1.5 sc-marple-btn rounded-xl text-xs font-semibold"
        >
          + Add Police Station
        </button>
      </div>

      <div className="sc-card rounded-2xl overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead className="sc-thead uppercase text-[10px]">
            <tr>
              <th className="p-3.5">Station Name</th>
              <th className="p-3.5">City / Code</th>
              <th className="p-3.5">Address</th>
              <th className="p-3.5">Phone</th>
              <th className="p-3.5">Status</th>
              <th className="p-3.5">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--sc-border)]">
            {stations.map((st) => (
              <tr key={st._id || st.stationId} className="sc-row-hover">
                <td className="p-3.5 font-bold sc-text">{st.name}</td>
                <td className="p-3.5 sc-muted">{st.localityCode} • {st.city}</td>
                <td className="p-3.5 sc-text-2 max-w-xs truncate">{st.address}</td>
                <td className="p-3.5 font-mono text-[#CA2851] font-semibold">{st.phone}</td>
                <td className="p-3.5">
                  {st.isFlaggedOutdated ? (
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#FFE3B3]/75 text-amber-900 border border-[#FFB173]">
                      Flagged Outdated
                    </span>
                  ) : (
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                      Verified
                    </span>
                  )}
                </td>
                <td className="p-3.5">
                  <button
                    onClick={() => onSelectFlagStation(st)}
                    className="px-2.5 py-1 sc-btn-soft rounded-lg text-[10px] font-semibold"
                  >
                    {st.isFlaggedOutdated ? 'Unflag' : 'Flag Outdated'}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <FlagStationModal
        station={flagModalStation}
        flagReason={flagReason}
        onReasonChange={onFlagReasonChange}
        onClose={() => onSelectFlagStation(null)}
        onConfirm={onConfirmFlagStation}
      />

      <AddStationModal
        isOpen={showAddStationModal}
        station={newStation}
        onChange={onNewStationChange}
        onClose={onCloseAddStationModal}
        onSubmit={onCreateStation}
      />
    </div>
  );
}
