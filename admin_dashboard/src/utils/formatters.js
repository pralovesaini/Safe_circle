import { ACTIVE_SOS_STATUSES } from '../constants/dashboard';

export function formatAuditSummary(log) {
  if (log.details) return log.details;
  const meta = log.metadata || {};
  if (meta.newStatus) {
    const base = `Status: ${meta.previousStatus || '?'} → ${meta.newStatus}`;
    const action = meta.actionTaken ? ` • Action: ${meta.actionTaken}` : '';
    const notes = meta.notes ? ` (${meta.notes})` : '';
    return `${base}${action}${notes}`;
  }
  if (meta.targetUserEmail) {
    return `${meta.targetUserEmail}: ${meta.previousStatus || ''} → ${meta.newStatus || ''}`;
  }
  if (meta.durationMinutes !== undefined) {
    return `Restricted ${meta.durationMinutes}m — ${meta.reason || ''}`;
  }
  return Object.keys(meta).length ? JSON.stringify(meta) : log.resourceType || 'System Event';
}

export function getSosSenderName(alert) {
  return (
    alert?.sender?.fullName ||
    alert?.senderName ||
    alert?.sender?.email ||
    (alert?._id ? `Citizen #${String(alert._id).slice(-4)}` : 'Citizen')
  );
}

export function isSosActive(status) {
  return ACTIVE_SOS_STATUSES.includes(status);
}
