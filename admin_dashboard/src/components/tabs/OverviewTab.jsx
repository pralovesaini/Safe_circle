import React from 'react';
import SosLiveMap, { getSosCoordinates, formatSosTypeLabel } from '../SosLiveMap';
import { REPORT_STATUS_STYLES } from '../../constants/dashboard';
import { formatAuditSummary, getSosSenderName } from '../../utils/formatters';

export default function OverviewTab({
  cityCenter,
  localities,
  onSelectCityCenter,
  onDetectCityGps,
  activeSosAlerts,
  stations,
  focusedSosId,
  onSelectFocusedSosId,
  onRespondToSos,
  onOpenEmergencyThread,
  onResolveSos,
  overviewData,
  onNavigateTab,
  onOpenReportAction
}) {
  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold sc-text flex items-center gap-2">
            🗺️ Live City SOS Command Map
          </h2>
          <p className="text-xs sc-muted">
            Monitoring {cityCenter?.name || 'all city areas'} — Active SOS alerts update every 4s
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {localities.length > 0 && (
            <select
              value={cityCenter?.name || ''}
              onChange={(e) => {
                const chosen = localities.find((l) => l.name === e.target.value);
                if (chosen) {
                  onSelectCityCenter(chosen);
                }
              }}
              className="px-3 py-1.5 sc-input rounded-xl text-xs font-medium"
            >
              {!cityCenter?.name && <option value="">Select City / Locality...</option>}
              {cityCenter?.name && <option value={cityCenter.name}>City: {cityCenter.name}</option>}
              {localities
                .filter((l) => l.name !== cityCenter?.name)
                .map((l) => (
                  <option key={l._id} value={l.name}>
                    {l.name} ({l.areaCode})
                  </option>
                ))}
            </select>
          )}

          <button
            onClick={onDetectCityGps}
            className="px-3.5 py-1.5 sc-marple-btn rounded-xl text-xs font-semibold"
          >
            🎯 My City GPS
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2">
          <SosLiveMap
            sosAlerts={activeSosAlerts}
            stations={stations}
            cityCenter={cityCenter}
            focusedAlertId={focusedSosId}
            onSelectAlert={onSelectFocusedSosId}
            heightClass="h-[460px]"
          />
        </div>

        <div className="sc-card rounded-2xl p-4 flex flex-col h-[460px]">
          <div className="flex items-center justify-between pb-3 border-b border-[var(--sc-border)]">
            <h3 className="text-sm font-bold sc-text">🚨 Live SOS Feed</h3>
            <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-rose-50 text-[#CA2851] border border-[#FF6766]/40">
              {activeSosAlerts.length} Active
            </span>
          </div>

          <div className="flex-1 overflow-y-auto space-y-3 mt-3 pr-1">
            {activeSosAlerts.map((s) => {
              const coords = getSosCoordinates(s);
              const typeInfo = formatSosTypeLabel(s.emergencyType);
              const navUrl = coords
                ? `https://www.google.com/maps/dir/?api=1&destination=${coords.lat},${coords.lon}`
                : null;

              return (
                <div
                  key={s._id}
                  className={`p-3 rounded-xl border space-y-2 transition ${
                    focusedSosId === s._id
                      ? 'bg-[#CA2851]/15 border-[#CA2851] ring-1 ring-[#CA2851]'
                      : 'sc-card-soft'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-extrabold text-[#CA2851]">
                      🚨 {typeInfo.icon} {typeInfo.label}
                    </span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#CA2851] text-white animate-pulse">
                      {s.status}
                    </span>
                  </div>

                  <div className="text-[11px] sc-text-2 space-y-0.5">
                    <p className="font-semibold sc-text">
                      Citizen: {getSosSenderName(s)}
                    </p>
                    <p className="sc-muted">
                      Area: {s.locality?.name || s.approximateLocation?.address || 'City Area'}
                    </p>
                    {coords && (
                      <p className="font-mono text-emerald-700 text-[10px]">
                        GPS: {coords.lat.toFixed(5)}°N, {coords.lon.toFixed(5)}°E
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {coords && (
                      <button
                        onClick={() => onSelectFocusedSosId(s._id)}
                        className="px-2.5 py-1 bg-[#CA2851] hover:opacity-90 text-white rounded-lg text-[11px] font-semibold"
                      >
                        📍 Locate
                      </button>
                    )}
                    <button
                      onClick={() => onRespondToSos(s._id)}
                      className="px-2.5 py-1 bg-[#FFB173] hover:opacity-90 text-[#1A1115] rounded-lg text-[11px] font-bold"
                    >
                      🚓 Dispatch
                    </button>
                    {navUrl && (
                      <a
                        href={navUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-[11px] font-semibold"
                      >
                        🗺️ Navigate
                      </a>
                    )}
                    <button
                      onClick={() => onOpenEmergencyThread(s._id)}
                      className="px-2.5 py-1 sc-marple-btn rounded-lg text-[11px] font-semibold"
                    >
                      💬 Communicate
                    </button>
                    <button
                      onClick={() => onResolveSos(s._id)}
                      className="px-2.5 py-1 sc-btn-soft rounded-lg text-[11px] font-semibold"
                    >
                      ✓ Close
                    </button>
                  </div>
                </div>
              );
            })}

            {activeSosAlerts.length === 0 && (
              <div className="text-center py-16 sc-muted text-xs space-y-2">
                <div className="text-3xl">🛡️</div>
                <p className="font-semibold sc-text">No Active SOS Alerts</p>
                <p>When any citizen presses SOS, live location &amp; type appear immediately.</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {overviewData && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <button
              type="button"
              onClick={() => onNavigateTab('sos_monitoring')}
              className="text-left sc-card hover:border-[#CA2851] rounded-2xl p-4 transition"
            >
              <p className="text-xs sc-muted font-medium">Active SOS Alerts</p>
              <p className="text-2xl font-bold text-[#CA2851] mt-1">{activeSosAlerts.length}</p>
              <p className="text-[11px] text-[#FF6766] font-semibold mt-1">Manage SOS queue ›</p>
            </button>
            <button
              type="button"
              onClick={() => onNavigateTab('reports')}
              className="text-left sc-card hover:border-[#CA2851] rounded-2xl p-4 transition"
            >
              <p className="text-xs sc-muted font-medium">Incident Reports</p>
              <p className="text-2xl font-bold sc-text mt-1">
                {overviewData.counts?.reports || 0}
                <span className="text-xs font-semibold text-emerald-600 ml-2">
                  ({overviewData.counts?.resolvedReports || 0} resolved)
                </span>
              </p>
              <p className="text-[11px] text-[#CA2851] font-semibold mt-1">Verify &amp; Resolve reports ›</p>
            </button>
            <button
              type="button"
              onClick={() => onNavigateTab('users')}
              className="text-left sc-card hover:border-[#FFB173] rounded-2xl p-4 transition"
            >
              <p className="text-xs sc-muted font-medium">Citizens Registered</p>
              <p className="text-2xl font-bold sc-text mt-1">{overviewData.counts?.users || 0}</p>
              <p className="text-[11px] text-[#CA2851] font-semibold mt-1">Verify or restrict users ›</p>
            </button>
            <button
              type="button"
              onClick={() => onNavigateTab('police_stations')}
              className="text-left sc-card hover:border-emerald-500 rounded-2xl p-4 transition"
            >
              <p className="text-xs sc-muted font-medium">Police Stations Mapped</p>
              <p className="text-2xl font-bold text-emerald-600 mt-1">{stations.length}</p>
              <p className="text-[11px] text-emerald-700 font-semibold mt-1">Manage directory ›</p>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="sc-card rounded-2xl p-5">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-bold sc-text">Recent Incident Reports</h3>
                <button
                  onClick={() => onNavigateTab('reports')}
                  className="text-xs text-[#CA2851] font-semibold hover:underline"
                >
                  Open All ›
                </button>
              </div>
              <div className="space-y-2">
                {overviewData.recentReports?.length > 0 ? (
                  overviewData.recentReports.map((r) => (
                    <button
                      key={r._id}
                      type="button"
                      onClick={() => onOpenReportAction(r)}
                      className="w-full text-left p-3 sc-card-soft hover:border-[#CA2851] rounded-xl flex justify-between items-center transition"
                    >
                      <div className="min-w-0 pr-3">
                        <span className="text-xs font-bold sc-text">{r.category}</span>
                        <p className="text-[11px] sc-muted truncate">
                          {r.sanitizedDescription || r.description}
                        </p>
                      </div>
                      <span
                        className={`text-[10px] font-mono px-2 py-0.5 rounded shrink-0 ${
                          REPORT_STATUS_STYLES[r.reportStatus] || REPORT_STATUS_STYLES.REPORTED
                        }`}
                      >
                        {r.reportStatus}
                      </span>
                    </button>
                  ))
                ) : (
                  <p className="text-xs sc-muted">No recent reports found.</p>
                )}
              </div>
            </div>

            <div className="sc-card rounded-2xl p-5">
              <h3 className="text-sm font-bold sc-text mb-3">Recent Command Audit Trail</h3>
              <div className="space-y-2">
                {overviewData.recentAudits?.length > 0 ? (
                  overviewData.recentAudits.map((a) => (
                    <div key={a._id} className="p-3 sc-card-soft rounded-xl text-xs">
                      <div className="flex justify-between items-center sc-muted text-[10px]">
                        <span className="font-mono font-bold text-[#CA2851]">{a.action}</span>
                        <span>{new Date(a.timestamp || a.createdAt).toLocaleString()}</span>
                      </div>
                      <p className="sc-text mt-1 font-medium">{formatAuditSummary(a)}</p>
                    </div>
                  ))
                ) : (
                  <p className="text-xs sc-muted">No recent audit entries.</p>
                )}
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
