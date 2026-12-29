import React from 'react';
import { api } from '../../api';

export default function UserDetailsModal({
  userDetails,
  loading,
  onClose,
  onOpenKycReview
}) {
  return (
    <>
      {loading && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="sc-card rounded-2xl px-6 py-5 text-xs font-semibold sc-text">
            Loading citizen details &amp; recorded KYC...
          </div>
        </div>
      )}

      {userDetails && (
        <div className="fixed inset-0 bg-black/65 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 z-50">
          <div className="sc-card rounded-2xl p-5 sm:p-6 max-w-4xl w-full max-h-[92vh] overflow-y-auto space-y-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="text-base sm:text-lg font-bold sc-text flex flex-wrap items-center gap-2">
                  👤 {userDetails.user?.fullName || 'Citizen Profile'}
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                      userDetails.user?.verificationStatus === 'VERIFIED'
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                        : 'bg-[#FFE3B3]/75 text-amber-900 border border-[#FFB173]'
                    }`}
                  >
                    {userDetails.user?.verificationStatus || 'UNVERIFIED'}
                  </span>
                </h3>
                <p className="text-xs sc-muted">
                  {userDetails.user?.email} • Role: {userDetails.user?.role}
                </p>
              </div>
              <button
                onClick={onClose}
                className="px-2.5 py-1 sc-btn-soft rounded-lg text-xs font-bold"
              >
                ✕
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
              <div className="sc-card-soft rounded-xl p-3">
                <p className="text-[10px] sc-muted uppercase font-bold">Locality</p>
                <p className="font-bold sc-text mt-0.5">
                  {userDetails.user?.locality?.name || 'Not assigned'}
                </p>
              </div>
              <div className="sc-card-soft rounded-xl p-3">
                <p className="text-[10px] sc-muted uppercase font-bold">KYC Status</p>
                <p className="font-bold sc-text mt-0.5">
                  {userDetails.user?.kycStatus || 'NOT_SUBMITTED'}
                </p>
              </div>
              <div className="sc-card-soft rounded-xl p-3">
                <p className="text-[10px] sc-muted uppercase font-bold">Incident Reports</p>
                <p className="font-bold sc-text mt-0.5">
                  {userDetails.activityStats?.reportsCount ?? 0}
                </p>
              </div>
              <div className="sc-card-soft rounded-xl p-3">
                <p className="text-[10px] sc-muted uppercase font-bold">SOS Alerts Triggered</p>
                <p className="font-bold text-[#CA2851] mt-0.5">
                  {userDetails.activityStats?.sosCount ?? 0}
                </p>
              </div>
            </div>

            {userDetails.latestKyc ? (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="text-sm font-bold sc-text">
                    🎥 Recorded Video KYC &amp; Submitted Document Details
                  </h4>
                  <span className="text-[11px] sc-muted">
                    Submitted: {new Date(userDetails.latestKyc.createdAt).toLocaleString()}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-3">
                    <div className="rounded-xl overflow-hidden bg-black border border-[var(--sc-border)] flex items-center justify-center min-h-[210px]">
                      <video
                        key={userDetails.latestKyc._id}
                        controls
                        playsInline
                        className="w-full max-h-[250px] object-contain bg-black"
                        src={api.getKycVideoUrl(userDetails.latestKyc)}
                      />
                    </div>

                    <div className="sc-card-soft rounded-xl p-3 space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-bold sc-text">
                          🪪 Uploaded {userDetails.latestKyc.idType} Photo
                        </span>
                        <a
                          href={api.getKycDocumentUrl(userDetails.latestKyc)}
                          target="_blank"
                          rel="noreferrer"
                          className="text-[11px] font-bold text-[#CA2851] hover:underline"
                        >
                          Open Full Image ↗
                        </a>
                      </div>
                      <img
                        src={api.getKycDocumentUrl(userDetails.latestKyc)}
                        alt="Uploaded KYC ID"
                        className="w-full max-h-[180px] object-contain rounded-lg bg-white border border-[var(--sc-border)]"
                      />
                    </div>
                  </div>

                  <div className="space-y-3 text-xs">
                    <div className="p-3 rounded-xl bg-[#FFE3B3]/45 border border-[#FFB173]">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-[#9E1B3D]">
                        Spoken KYC Challenge Code
                      </p>
                      <p className="text-xl font-black font-mono tracking-widest text-[#CA2851] mt-0.5">
                        {userDetails.latestKyc.verificationCode}
                      </p>
                    </div>

                    <div className="sc-card-soft rounded-xl p-3.5 space-y-2">
                      <div className="flex justify-between gap-2">
                        <span className="sc-muted">Full Legal Name:</span>
                        <span className="font-bold sc-text text-right">{userDetails.latestKyc.fullName}</span>
                      </div>
                      <div className="flex justify-between gap-2">
                        <span className="sc-muted">Mobile Number:</span>
                        <span className="font-bold sc-text">{userDetails.latestKyc.phone}</span>
                      </div>
                      <div className="flex justify-between gap-2">
                        <span className="sc-muted">ID Proof &amp; Number:</span>
                        <span className="font-bold sc-text">
                          {userDetails.latestKyc.idType} • {userDetails.latestKyc.idNumberMasked}
                        </span>
                      </div>
                      <div className="flex justify-between gap-2">
                        <span className="sc-muted">KYC Locality:</span>
                        <span className="font-bold sc-text">
                          {userDetails.latestKyc.locality?.name || 'N/A'}
                        </span>
                      </div>
                      <div className="flex justify-between gap-2">
                        <span className="sc-muted">Media Storage:</span>
                        <span className="font-bold sc-text">
                          {userDetails.latestKyc.storageProvider || 'MONGODB'}
                        </span>
                      </div>
                      <div className="pt-1 border-t border-[var(--sc-border)]">
                        <span className="sc-muted block mb-0.5">Recorded Address:</span>
                        <span className="font-semibold sc-text">{userDetails.latestKyc.address}</span>
                      </div>
                      {userDetails.latestKyc.reviewNotes && (
                        <div className="pt-1 border-t border-[var(--sc-border)]">
                          <span className="sc-muted block mb-0.5">
                            Review Notes ({userDetails.latestKyc.status}):
                          </span>
                          <span className="font-semibold sc-text">
                            {userDetails.latestKyc.reviewNotes}
                          </span>
                        </div>
                      )}
                    </div>

                    <div className="flex flex-wrap justify-end gap-2">
                      <button
                        onClick={() => onOpenKycReview(userDetails.latestKyc, userDetails.user)}
                        className="px-4 py-2 sc-marple-btn rounded-xl text-xs font-bold"
                      >
                        Approve / Reject This KYC →
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="sc-card-soft rounded-xl p-5 text-center text-xs sc-muted">
                This citizen has not submitted a Video KYC recording or ID document yet.
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
