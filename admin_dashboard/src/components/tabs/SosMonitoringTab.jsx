import React from 'react';
import SosLiveMap, { getSosCoordinates, formatSosTypeLabel } from '../SosLiveMap';
import { getSosSenderName, isSosActive } from '../../utils/formatters';

export default function SosMonitoringTab({
  sosAlerts,
  activeSosAlerts,
  stations,
  cityCenter,
  focusedSosId,
  onSelectFocusedSosId,
  sosMapFilter,
  onSosMapFilterChange,
  onRefresh,
  onRespondToSos,
  onOpenEmergencyThread,
  onResolveSos
}) {
  const visibleSos = sosMapFilter === 'ACTIVE' ? activeSosAlerts : sosAlerts;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap justify-between items-center gap-3">
        <div>
          <h2 className="text-xl font-bold sc-text">SOS Emergency Map &amp; Dispatch Log</h2>
          <p className="text-xs sc-muted">
            Acknowledge, communicate with citizens, navigate to GPS pins, and resolve alerts
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => onSosMapFilterChange('ACTIVE')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition ${
              sosMapFilter === 'ACTIVE' ? 'sc-marple-btn' : 'sc-btn-soft'
            }`}
          >
            🚨 Active ({activeSosAlerts.length})
          </button>
          <button
            onClick={() => onSosMapFilterChange('ALL')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition ${
              sosMapFilter === 'ALL' ? 'sc-marple-btn' : 'sc-btn-soft'
            }`}
          >
            All History ({sosAlerts.length})
          </button>
          <button
            onClick={onRefresh}
            className="px-3.5 py-1.5 rounded-xl text-xs font-semibold sc-btn-soft"
          >
            🔄 Refresh
          </button>
        </div>
      </div>

      <SosLiveMap
        sosAlerts={visibleSos}
        stations={stations}
        cityCenter={cityCenter}
        focusedAlertId={focusedSosId}
        onSelectAlert={onSelectFocusedSosId}
        heightClass="h-[400px]"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {visibleSos.map((s) => {
          const coords = getSosCoordinates(s);
          const typeInfo = formatSosTypeLabel(s.emergencyType);
          const isActive = isSosActive(s.status);
          const navUrl = coords
            ? `https://www.google.com/maps/dir/?api=1&destination=${coords.lat},${coords.lon}`
            : null;

          return (
            <div
              key={s._id}
              className={`sc-card rounded-2xl p-5 space-y-3 transition ${
                focusedSosId === s._id ? 'border-[#CA2851] ring-2 ring-[#CA2851]/30' : ''
              }`}
            >
              <div className="flex justify-between items-center">
                <span className="text-xs font-extrabold text-[#CA2851] uppercase tracking-wide">
                  🚨 SOS • {typeInfo.icon} {typeInfo.label}
                </span>
                <span
                  className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                    isActive
                      ? 'bg-rose-50 text-[#CA2851] border border-[#FF6766] animate-pulse'
                      : 'bg-slate-100 text-slate-600 border border-slate-200'
                  }`}
                >
                  {s.status}
                </span>
              </div>

              <div className="text-xs space-y-1">
                <p className="sc-text font-semibold">
                  Citizen: {getSosSenderName(s)}{' '}
                  <span className="sc-muted font-normal">({s.sender?.email || s.senderEmail || 'No email'})</span>
                </p>
                <p className="sc-muted">
                  Locality:{' '}
                  <span className="sc-text font-medium">
                    {s.locality?.name || s.approximateLocation?.address || 'City Area'}
                  </span>
                </p>
                <p className="sc-muted">
                  {coords?.isPrecise ? 'Exact GPS' : 'Approx Location'}:{' '}
                  <span className="text-emerald-700 font-mono font-semibold">
                    {coords ? `${coords.lat.toFixed(5)}°N, ${coords.lon.toFixed(5)}°E` : 'Unavailable'}
                  </span>
                </p>
                <p className="sc-muted">
                  Responders Assigned: <span className="text-emerald-700 font-bold">{s.responders?.length || 0}</span>
                </p>
              </div>

              <div className="pt-2.5 border-t border-[var(--sc-border)] flex flex-wrap justify-between items-center gap-2">
                <span className="text-[10px] sc-muted font-mono">
                  {new Date(s.createdAt).toLocaleString()}
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {coords && (
                    <button
                      onClick={() => onSelectFocusedSosId(s._id)}
                      className="px-2.5 py-1 bg-[#CA2851] hover:opacity-90 rounded-lg text-xs text-white font-semibold"
                    >
                      📍 Locate
                    </button>
                  )}
                  {isActive && (
                    <button
                      onClick={() => onRespondToSos(s._id)}
                      className="px-2.5 py-1 bg-[#FFB173] hover:opacity-90 rounded-lg text-xs text-[#1A1115] font-bold"
                    >
                      🚓 Acknowledge
                    </button>
                  )}
                  {navUrl && (
                    <a
                      href={navUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-500 rounded-lg text-xs text-white font-semibold"
                    >
                      🗺️ Directions
                    </a>
                  )}
                  {isActive && (
                    <button
                      onClick={() => onOpenEmergencyThread(s._id)}
                      className="px-2.5 py-1 sc-marple-btn rounded-lg text-xs font-semibold"
                    >
                      💬 Communicate →
                    </button>
                  )}
                  {isActive && (
                    <button
                      onClick={() => onResolveSos(s._id)}
                      className="px-2.5 py-1 sc-btn-soft rounded-lg text-xs font-semibold"
                    >
                      ✓ Resolve
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
        {visibleSos.length === 0 && (
          <div className="col-span-2 p-8 text-center sc-card rounded-2xl sc-muted text-xs">
            No SOS emergency alerts match this filter.
          </div>
        )}
      </div>
    </div>
  );
}
