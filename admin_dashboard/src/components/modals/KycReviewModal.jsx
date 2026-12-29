import React from 'react';
import { api } from '../../api';

export default function KycReviewModal({
  selectedKyc,
  kycReviewNotes,
  onNotesChange,
  submitting,
  onClose,
  onReview
}) {
  if (!selectedKyc) return null;

  return (
    <div className="fixed inset-0 bg-black/65 backdrop-blur-xs flex items-center justify-center p-4 z-50">
      <div className="sc-card rounded-2xl p-6 max-w-3xl w-full max-h-[92vh] overflow-y-auto space-y-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="text-base font-bold sc-text">
              🎥 Police Video KYC Inspection — {selectedKyc.fullName}
            </h3>
            <p className="text-xs sc-muted">
              Verify citizen face, ID proof, residential details, and spoken challenge code before approving
            </p>
          </div>
          <button
            onClick={onClose}
            className="px-2.5 py-1 sc-btn-soft rounded-lg text-xs font-bold"
          >
            ✕
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-3">
            <div className="rounded-xl overflow-hidden bg-black border border-[var(--sc-border)] flex flex-col items-center justify-center min-h-[220px]">
              <video
                key={selectedKyc._id}
                controls
                autoPlay
                playsInline
                className="w-full max-h-[260px] object-contain bg-black"
                src={api.getKycVideoUrl(selectedKyc)}
              />
            </div>

            <div className="sc-card-soft rounded-xl p-3 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-bold sc-text">
                  🪪 Uploaded {selectedKyc.idType || 'ID'} Document Photo
                </span>
                <a
                  href={api.getKycDocumentUrl(selectedKyc)}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[11px] font-bold text-[#CA2851] hover:underline"
                >
                  Full View ↗
                </a>
              </div>
              <img
                src={api.getKycDocumentUrl(selectedKyc)}
                alt="Uploaded KYC ID Document"
                className="w-full max-h-[190px] object-contain rounded-lg bg-white border border-[var(--sc-border)]"
              />
              <p className="text-[10px] sc-muted">
                Media Storage: <span className="font-bold sc-text">{selectedKyc.storageProvider || 'MONGODB'}</span>
              </p>
            </div>
          </div>

          <div className="space-y-3">
            <div className="p-3.5 rounded-xl bg-[#FFE3B3]/45 border border-[#FFB173]">
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#9E1B3D]">
                Expected Spoken Challenge Code in Video
              </p>
              <p className="text-2xl font-black font-mono tracking-widest text-[#CA2851] mt-1">
                {selectedKyc.verificationCode}
              </p>
            </div>

            <div className="sc-card-soft rounded-xl p-3.5 space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="sc-muted">Full Name:</span>
                <span className="font-bold sc-text">{selectedKyc.fullName}</span>
              </div>
              <div className="flex justify-between">
                <span className="sc-muted">Email:</span>
                <span className="font-mono sc-text">{selectedKyc.user?.email || 'N/A'}</span>
              </div>
              <div className="flex justify-between">
                <span className="sc-muted">Phone:</span>
                <span className="font-bold sc-text">{selectedKyc.phone}</span>
              </div>
              <div className="flex justify-between">
                <span className="sc-muted">ID Proof:</span>
                <span className="font-bold sc-text">
                  {selectedKyc.idType} • {selectedKyc.idNumberMasked}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="sc-muted">Locality:</span>
                <span className="font-bold sc-text">{selectedKyc.locality?.name || 'N/A'}</span>
              </div>
              <div className="pt-1 border-t border-[var(--sc-border)]">
                <span className="sc-muted block mb-0.5">Address:</span>
                <span className="font-semibold sc-text">{selectedKyc.address}</span>
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold sc-text-2 block mb-1">
                Police Inspection Notes / Rejection Reason
              </label>
              <textarea
                rows={2}
                value={kycReviewNotes}
                onChange={(e) => onNotesChange(e.target.value)}
                placeholder="e.g. Face & Aadhaar matched spoken code SC-XXXX (required if rejecting)"
                className="w-full px-3 py-2 sc-input rounded-xl text-xs"
              />
            </div>

            <div className="flex flex-wrap justify-end gap-2 pt-1">
              <button
                disabled={submitting}
                onClick={() => onReview('REJECTED')}
                className="px-4 py-2 rounded-xl text-xs font-bold bg-rose-50 text-[#CA2851] border border-[#FF6766] hover:bg-rose-100 disabled:opacity-50"
              >
                ✕ Reject KYC
              </button>
              <button
                disabled={submitting}
                onClick={() => onReview('APPROVED')}
                className="px-4 py-2 rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-500 text-white disabled:opacity-50"
              >
                ✓ Approve &amp; Verify Citizen
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
