import React from 'react';
import { formatSosTypeLabel } from '../SosLiveMap';
import { CLOSED_SOS_STATUSES, DISPATCH_QUICK_REPLIES } from '../../constants/dashboard';
import { getSosSenderName, isSosActive } from '../../utils/formatters';

export default function EmergencyThreadsTab({
  activeSosAlerts,
  closedSosAlerts,
  sosThreadFilter,
  onSosThreadFilterChange,
  selectedSosConvo,
  onResetSelectedConvo,
  convoDetails,
  showArchivedTranscript,
  onShowArchivedTranscriptChange,
  onOpenConvo,
  onRefresh,
  onRespondToSos,
  onResolveSos,
  sosReplyInput,
  onSosReplyInputChange,
  sendingSosReply,
  onSendSosReply,
  chatEndRef
}) {
  const threadList = sosThreadFilter === 'LIVE' ? activeSosAlerts : closedSosAlerts;
  const isClosedAlert = CLOSED_SOS_STATUSES.includes(convoDetails?.alert?.status);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold sc-text">Emergency SOS Dispatch Center</h2>
          <p className="text-xs sc-muted">
            Real-time bidirectional responder communication with live SOS citizens
          </p>
        </div>
        <button
          onClick={onRefresh}
          className="px-3.5 py-1.5 sc-btn-soft rounded-xl text-xs font-semibold"
        >
          🔄 Sync Threads
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Left Thread List */}
        <div className="lg:col-span-4 sc-card rounded-2xl overflow-hidden flex flex-col min-h-[560px] max-h-[75vh]">
          <div className="px-4 py-3.5 border-b border-[var(--sc-border)] space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider sc-text-2">
                Incident Threads ({threadList.length})
              </span>
              <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-rose-50 text-[#CA2851] border border-[#FF6766]/30">
                {activeSosAlerts.length} Live
              </span>
            </div>
            <div className="grid grid-cols-2 gap-1.5 p-1 rounded-xl sc-card-soft">
              <button
                type="button"
                onClick={() => {
                  onSosThreadFilterChange('LIVE');
                  onResetSelectedConvo();
                }}
                className={`py-1.5 rounded-lg text-[11px] font-bold transition ${
                  sosThreadFilter === 'LIVE' ? 'sc-marple-btn' : 'sc-muted'
                }`}
              >
                Live ({activeSosAlerts.length})
              </button>
              <button
                type="button"
                onClick={() => {
                  onSosThreadFilterChange('ARCHIVED');
                  onResetSelectedConvo();
                }}
                className={`py-1.5 rounded-lg text-[11px] font-bold transition ${
                  sosThreadFilter === 'ARCHIVED' ? 'sc-marple-btn' : 'sc-muted'
                }`}
              >
                Closed ({closedSosAlerts.length})
              </button>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto divide-y divide-[var(--sc-border)]">
            {threadList.map((s) => {
              const isSelected = selectedSosConvo === s._id;
              const isLive = isSosActive(s.status);
              const typeInfo = formatSosTypeLabel(s.emergencyType);
              const senderName = getSosSenderName(s);
              return (
                <button
                  key={s._id}
                  type="button"
                  onClick={() => onOpenConvo(s._id)}
                  className={`w-full text-left p-4 flex items-start gap-3 transition ${
                    isSelected
                      ? 'bg-[#CA2851]/15 border-l-4 border-l-[#CA2851]'
                      : 'sc-row-hover'
                  }`}
                >
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm shrink-0 shadow-sm"
                    style={{ background: 'var(--sc-gradient-sunset)' }}
                  >
                    {senderName[0]?.toUpperCase() || 'C'}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold sc-text truncate">{senderName}</span>
                      <span className="text-[10px] sc-muted shrink-0">
                        {new Date(s.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5 mt-1">
                      <span className="text-[11px] font-semibold text-[#CA2851]">
                        {typeInfo.icon} {typeInfo.label}
                      </span>
                      <span className="text-[10px] sc-muted">•</span>
                      <span className="text-[11px] sc-muted truncate">{s.locality?.name || 'Locality'}</span>
                    </div>
                    <div className="mt-1.5 flex items-center justify-between">
                      <span
                        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          isLive
                            ? 'bg-[#FFE3B3]/70 text-[#9E1B3D] border border-[#FFB173]'
                            : 'bg-slate-100 text-slate-600 border border-slate-200'
                        }`}
                      >
                        {isLive && <span className="w-1.5 h-1.5 rounded-full bg-[#CA2851] animate-pulse" />}
                        {s.status.replace(/_/g, ' ')}
                      </span>
                      <span className="text-[10px] sc-muted font-medium">
                        👥 {s.responders?.length || 0}
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}

            {threadList.length === 0 && (
              <div className="p-8 text-center sc-muted text-xs space-y-2">
                <div className="text-3xl">{sosThreadFilter === 'LIVE' ? '🛡️' : '📦'}</div>
                <p className="font-semibold sc-text">
                  {sosThreadFilter === 'LIVE' ? 'No Live SOS Threads' : 'No Closed Threads'}
                </p>
                <p>
                  {sosThreadFilter === 'LIVE'
                    ? 'All active emergencies have been resolved or closed.'
                    : 'Resolved and cancelled SOS threads appear here.'}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Right Active Chat Workspace */}
        <div className="lg:col-span-8 sc-card rounded-2xl overflow-hidden flex flex-col min-h-[560px] max-h-[75vh]">
          {selectedSosConvo && convoDetails ? (
            <>
              <div className="px-5 py-3.5 border-b border-[var(--sc-border)] flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className="w-11 h-11 rounded-full flex items-center justify-center text-white font-extrabold text-base shrink-0 shadow-sm"
                    style={{ background: 'var(--sc-gradient-sunset)' }}
                  >
                    {getSosSenderName(convoDetails.alert)[0]?.toUpperCase() || 'C'}
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="text-sm font-bold sc-text truncate">
                        {getSosSenderName(convoDetails.alert)}
                      </h3>
                      <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-[#FFF0F2] text-[#CA2851] border border-[#FF6766]/40">
                        SOS #{selectedSosConvo.slice(-6)}
                      </span>
                    </div>
                    <p className="text-xs sc-muted mt-0.5">
                      {formatSosTypeLabel(convoDetails.alert?.emergencyType).icon}{' '}
                      {formatSosTypeLabel(convoDetails.alert?.emergencyType).label} • Status:{' '}
                      <span className="font-semibold text-[#CA2851]">
                        {convoDetails.alert?.status?.replace(/_/g, ' ')}
                      </span>{' '}
                      • 👥 {convoDetails.alert?.responders?.length || 0} Responders
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {convoDetails.alert?.mapPreviewUrl && (
                    <a
                      href={convoDetails.alert.mapPreviewUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="px-3 py-1.5 sc-btn-soft rounded-xl text-xs font-semibold"
                    >
                      🗺️ Maps
                    </a>
                  )}
                  {isSosActive(convoDetails.alert?.status) && (
                    <>
                      <button
                        onClick={() => onRespondToSos(selectedSosConvo)}
                        className="px-3 py-1.5 bg-[#FFB173] hover:opacity-90 text-xs text-[#1A1115] rounded-xl font-bold shadow-sm"
                      >
                        🚓 Acknowledge / Dispatch
                      </button>
                      <button
                        onClick={() => onResolveSos(selectedSosConvo)}
                        className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-xs text-white rounded-xl font-semibold shadow-sm"
                      >
                        ✓ Close SOS
                      </button>
                    </>
                  )}
                </div>
              </div>

              {isClosedAlert && !showArchivedTranscript ? (
                <div className="flex-1 flex flex-col items-center justify-center p-8 text-center space-y-3 sc-chat-canvas">
                  <div className="w-14 h-14 rounded-full flex items-center justify-center bg-emerald-500/15 text-emerald-500 text-2xl">
                    ✓
                  </div>
                  <p className="text-sm font-bold sc-text">
                    Incident {convoDetails.alert?.status} — Police Chat Closed
                  </p>
                  <p className="text-xs sc-muted max-w-md">
                    This SOS alert has been resolved/closed. Live police dispatch messaging is disabled.
                  </p>
                  <div className="flex items-center gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => onShowArchivedTranscriptChange(true)}
                      className="px-3.5 py-1.5 sc-btn-soft rounded-xl text-xs font-semibold"
                    >
                      View Archived Transcript
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        onSosThreadFilterChange('LIVE');
                        onResetSelectedConvo();
                      }}
                      className="px-3.5 py-1.5 sc-marple-btn rounded-xl text-xs font-semibold"
                    >
                      Back to Live Threads
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="flex-1 overflow-y-auto sc-chat-canvas p-5 space-y-3 flex flex-col">
                    {convoDetails.messages?.length > 0 ? (
                      convoDetails.messages.map((m) => {
                        const isSystem = ['SYSTEM_UPDATE', 'ALERT_BROADCAST'].includes(m.messageType);
                        const isAuthority =
                          ['POLICE_ADMIN', 'MODERATOR'].includes(m.sender?.role) || m.isStaff;

                        if (isSystem) {
                          return (
                            <div
                              key={m._id}
                              className="self-center max-w-xl w-full bg-[#FFE3B3]/45 border border-[#FFB173] rounded-2xl px-4 py-2.5 text-xs"
                            >
                              <div className="flex items-center justify-between gap-2 mb-0.5">
                                <span className="font-extrabold text-[#CA2851] uppercase tracking-wide text-[10px]">
                                  🛡️ {m.messageType === 'ALERT_BROADCAST' ? 'Official SOS Broadcast' : 'Dispatch System Update'}
                                </span>
                                <span className="text-[10px] sc-muted">
                                  {new Date(m.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                </span>
                              </div>
                              <p className="sc-text font-medium leading-relaxed">{m.text || m.content || m.message}</p>
                            </div>
                          );
                        }

                        return (
                          <div
                            key={m._id}
                            className={`max-w-[78%] flex flex-col ${isAuthority ? 'self-end items-end' : 'self-start items-start'}`}
                          >
                            <div className="flex items-center gap-1.5 mb-1 px-1 text-[11px]">
                              <span className={`font-bold ${isAuthority ? 'text-[#CA2851]' : 'sc-text-2'}`}>
                                {m.sender?.fullName || (isAuthority ? 'Dispatch Officer' : getSosSenderName(convoDetails.alert))}
                              </span>
                              {isAuthority && (
                                <span className="px-1.5 py-0.2 rounded text-[9px] font-extrabold bg-[#CA2851] text-white uppercase">
                                  {m.sender?.role === 'POLICE_ADMIN' ? 'Police' : 'Mod'}
                                </span>
                              )}
                              <span className="sc-muted text-[10px]">
                                {new Date(m.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                              </span>
                            </div>
                            <div
                              className={`px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${
                                isAuthority
                                  ? 'sc-bubble-staff rounded-br-sm'
                                  : 'sc-bubble-peer rounded-bl-sm'
                              }`}
                            >
                              <p>{m.text || m.content || m.message}</p>
                            </div>
                          </div>
                        );
                      })
                    ) : (
                      <div className="flex-1 flex flex-col items-center justify-center sc-muted text-xs space-y-2 py-12">
                        <div className="text-3xl">💬</div>
                        <p className="font-semibold sc-text">Dispatch Channel Ready</p>
                        <p>Send immediate instructions or reassurance to the citizen.</p>
                      </div>
                    )}
                    <div ref={chatEndRef} />
                  </div>

                  {isClosedAlert ? (
                    <div className="p-4 border-t border-[var(--sc-border)] bg-[var(--sc-surface-soft)] text-xs sc-muted text-center font-medium">
                      🔒 This SOS incident is {convoDetails.alert?.status} — messaging is archived.
                    </div>
                  ) : (
                    <div className="p-3.5 border-t border-[var(--sc-border)] space-y-2.5">
                      <div className="flex flex-wrap gap-1.5">
                        {DISPATCH_QUICK_REPLIES.map((preset) => (
                          <button
                            key={preset}
                            type="button"
                            onClick={() => onSosReplyInputChange(preset)}
                            className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-[#FFE3B3]/55 hover:bg-[#FFB173]/40 text-[#9E1B3D] border border-[#FFB173]/60 transition"
                          >
                            {preset}
                          </button>
                        ))}
                      </div>

                      <form onSubmit={onSendSosReply} className="flex items-end gap-2.5">
                        <label htmlFor="sos-dispatch-input" className="sr-only">
                          Police dispatch message
                        </label>
                        <textarea
                          id="sos-dispatch-input"
                          rows={1}
                          value={sosReplyInput}
                          onChange={(e) => onSosReplyInputChange(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' && !e.shiftKey) {
                              if (e.nativeEvent?.isComposing || e.keyCode === 229) return;
                              e.preventDefault();
                              onSendSosReply(e);
                            }
                          }}
                          placeholder="Type dispatch message to citizen (Enter to send)..."
                          className="flex-1 px-4 py-2.5 sc-input rounded-2xl text-sm resize-none leading-snug"
                        />
                        <button
                          type="submit"
                          disabled={sendingSosReply || !sosReplyInput.trim()}
                          className="px-5 py-2.5 sc-marple-btn text-xs font-bold rounded-full disabled:opacity-45 shrink-0"
                        >
                          {sendingSosReply ? 'Sending...' : 'Send Dispatch ➤'}
                        </button>
                      </form>
                    </div>
                  )}
                </>
              )}
            </>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center sc-muted text-xs space-y-2 p-8">
              <div className="text-4xl">📡</div>
              <p className="text-sm font-bold sc-text">Select an Emergency Thread</p>
              <p>Choose an SOS incident from the left list to inspect messages and reply live.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
