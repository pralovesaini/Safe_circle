import React from 'react';

export default function ChatModerationTab({ reportedMessages, onDeleteMessage }) {
  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-xl font-bold sc-text">Chat Moderation</h2>
        <p className="text-xs sc-muted">Review reported messages and remove spam or abuse</p>
      </div>

      <div className="sc-card rounded-2xl overflow-hidden">
        <table className="w-full text-left text-xs">
          <thead className="sc-thead uppercase text-[10px]">
            <tr>
              <th className="p-3.5">Sender</th>
              <th className="p-3.5">Content</th>
              <th className="p-3.5">Spam Score</th>
              <th className="p-3.5">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--sc-border)]">
            {reportedMessages.map((m) => (
              <tr key={m._id} className="sc-row-hover">
                <td className="p-3.5">
                  <p className="font-bold sc-text">{m.sender?.fullName || m.senderName || 'Citizen'}</p>
                </td>
                <td className="p-3.5 sc-text-2 max-w-sm">{m.text || m.content}</td>
                <td className="p-3.5">
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      (m.spamScore || 0) > 0.7
                        ? 'bg-rose-50 text-[#CA2851] border border-[#FF6766]'
                        : 'bg-[#FFE3B3]/70 text-amber-900 border border-[#FFB173]'
                    }`}
                  >
                    {m.spamScore ? (m.spamScore * 100).toFixed(0) + '%' : 'Flagged'}
                  </span>
                </td>
                <td className="p-3.5">
                  <button
                    onClick={() => onDeleteMessage(m._id)}
                    className="px-2.5 py-1 bg-[#CA2851] hover:opacity-90 rounded-lg text-[10px] text-white font-semibold"
                  >
                    Remove Message
                  </button>
                </td>
              </tr>
            ))}
            {reportedMessages.length === 0 && (
              <tr>
                <td colSpan="4" className="p-6 text-center sc-muted">
                  No reported or flagged chat messages.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
