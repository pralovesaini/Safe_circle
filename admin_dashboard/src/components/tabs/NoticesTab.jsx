import React from 'react';

export default function NoticesTab({
  localities,
  noticeForm,
  onNoticeFormChange,
  notices,
  onPublishNotice
}) {
  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-xl font-bold sc-text">Official Safety Bulletins</h2>
        <p className="text-xs sc-muted">
          Publish public advisories directly to citizens&apos; Notification Bell and Safety Bulletins screen
        </p>
      </div>

      <form onSubmit={onPublishNotice} className="sc-card rounded-2xl p-5 space-y-3">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div>
            <label className="text-xs sc-text-2 font-semibold block mb-1">Bulletin Title</label>
            <input
              type="text"
              required
              value={noticeForm.title}
              onChange={(e) => onNoticeFormChange({ ...noticeForm, title: e.target.value })}
              placeholder="e.g. Night Patrol Alert / Road Hazard Advisory"
              className="w-full px-3.5 py-2 sc-input rounded-xl text-xs"
            />
          </div>
          <div>
            <label className="text-xs sc-text-2 font-semibold block mb-1">Target Locality</label>
            <select
              required
              value={noticeForm.locality}
              onChange={(e) => onNoticeFormChange({ ...noticeForm, locality: e.target.value })}
              className="w-full px-3.5 py-2 sc-input rounded-xl text-xs"
            >
              {localities.map((l) => (
                <option key={l._id} value={l._id}>
                  {l.name} ({l.areaCode})
                </option>
              ))}
            </select>
          </div>
        </div>
        <div>
          <label className="text-xs sc-text-2 font-semibold block mb-1">Advisory Message</label>
          <textarea
            rows={3}
            required
            value={noticeForm.content}
            onChange={(e) => onNoticeFormChange({ ...noticeForm, content: e.target.value })}
            placeholder="Write official safety instructions for neighborhood residents..."
            className="w-full px-3.5 py-2 sc-input rounded-xl text-xs"
          />
        </div>
        <button
          type="submit"
          className="px-4 py-2 sc-marple-btn text-xs font-semibold rounded-xl"
        >
          📢 Publish Safety Bulletin
        </button>
      </form>

      <div className="space-y-3">
        {notices.map((n) => (
          <div key={n._id} className="sc-card rounded-2xl p-4">
            <div className="flex justify-between items-center">
              <h4 className="text-sm font-bold sc-text">{n.title}</h4>
              <span className="text-[10px] sc-muted">
                {n.locality?.name || 'Ward'} • {new Date(n.createdAt).toLocaleString()}
              </span>
            </div>
            <p className="text-xs sc-text-2 mt-1.5">{n.content}</p>
            <p className="text-[10px] text-[#CA2851] font-semibold mt-2">
              Issued by {n.author?.fullName || 'Authority'} ({n.author?.role || 'STAFF'})
            </p>
          </div>
        ))}
        {notices.length === 0 && (
          <div className="sc-card rounded-2xl p-6 text-center text-xs sc-muted">
            No active safety bulletins posted yet.
          </div>
        )}
      </div>
    </div>
  );
}
