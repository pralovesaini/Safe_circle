import React from 'react';

export default function ClustersTab({ clusters, onRefresh, onUpdateClusterStatus }) {
  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-xl font-bold sc-text">Incident Hotspot Clusters</h2>
          <p className="text-xs sc-muted">
            Manage overlapping incident hotspots and mark them Investigating or Resolved
          </p>
        </div>
        <button
          onClick={onRefresh}
          className="px-3.5 py-1.5 sc-btn-soft rounded-xl text-xs font-semibold"
        >
          🔄 Refresh
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {clusters.map((c) => {
          const st = c.clusterStatus || c.status || 'ACTIVE';
          return (
            <div key={c._id} className="sc-card rounded-2xl p-5 space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-xs font-bold sc-text uppercase">
                  {c.title || c.category || 'Incident Cluster'}
                </span>
                <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-[#FFE3B3]/70 text-[#9E1B3D] border border-[#FFB173]">
                  {st}
                </span>
              </div>
              <p className="text-xs sc-muted">
                Locality:{' '}
                <span className="sc-text font-medium">{c.locality?.name || c.localityCode || 'Area'}</span>
              </p>
              <p className="text-xs sc-muted">
                Report Count:{' '}
                <span className="sc-text font-bold">{c.reportCount || c.reports?.length || 1}</span>
              </p>
              <div className="flex flex-wrap gap-2 pt-2.5 border-t border-[var(--sc-border)]">
                {st !== 'INVESTIGATING' && st !== 'RESOLVED' && (
                  <button
                    onClick={() => onUpdateClusterStatus(c._id, 'INVESTIGATING')}
                    className="px-3 py-1 bg-[#FFB173] hover:opacity-90 text-[#1A1115] rounded-lg text-[11px] font-bold"
                  >
                    Start Investigation
                  </button>
                )}
                {st !== 'RESOLVED' && (
                  <button
                    onClick={() => onUpdateClusterStatus(c._id, 'RESOLVED')}
                    className="px-3 py-1 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-[11px] font-semibold"
                  >
                    ✓ Mark Resolved
                  </button>
                )}
              </div>
            </div>
          );
        })}
        {clusters.length === 0 && (
          <div className="col-span-2 p-8 text-center sc-card rounded-2xl sc-muted text-xs">
            No active incident clusters detected.
          </div>
        )}
      </div>
    </div>
  );
}
