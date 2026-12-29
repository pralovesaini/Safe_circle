import React from 'react';
import KycReviewModal from '../modals/KycReviewModal';
import UserDetailsModal from '../modals/UserDetailsModal';
import RestrictUserModal from '../modals/RestrictUserModal';

export default function UsersTab({
  kycSubmissions,
  pendingKycCount,
  kycFilter,
  onKycFilterChange,
  onRefresh,
  selectedKyc,
  onSelectKyc,
  kycReviewNotes,
  onKycReviewNotesChange,
  submittingKycReview,
  onReviewKyc,
  usersList,
  userVerificationFilter,
  onUserVerificationFilterChange,
  userSearch,
  onUserSearchChange,
  onInspectUser,
  onOpenUserKycVideo,
  onToggleUserVerification,
  onLiftRestriction,
  selectedUserToRestrict,
  onSelectUserToRestrict,
  restrictMinutes,
  onRestrictMinutesChange,
  restrictReason,
  onRestrictReasonChange,
  onConfirmRestrict,
  selectedUserDetails,
  loadingUserDetails,
  onCloseUserDetails
}) {
  return (
    <div className="space-y-5">
      {/* VIDEO KYC POLICE REVIEW QUEUE */}
      <div className="sc-card rounded-2xl p-5 space-y-4">
        <div className="flex flex-wrap justify-between items-center gap-3">
          <div>
            <h2 className="text-lg font-bold sc-text flex items-center gap-2">
              🎥 Police Video KYC Queue
              {pendingKycCount > 0 && (
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#CA2851] text-white">
                  {pendingKycCount} Pending Review
                </span>
              )}
            </h2>
            <p className="text-xs sc-muted">
              Watch citizen video recordings, verify their ID &amp; spoken KYC code, and approve or reject verification
            </p>
          </div>
          <div className="flex items-center gap-2">
            <select
              value={kycFilter}
              onChange={(e) => onKycFilterChange(e.target.value)}
              className="px-3 py-1.5 sc-input rounded-xl text-xs font-medium"
            >
              <option value="PENDING">Pending Video KYC</option>
              <option value="APPROVED">Approved KYC</option>
              <option value="REJECTED">Rejected KYC</option>
              <option value="ALL">All Submissions</option>
            </select>
            <button
              onClick={onRefresh}
              className="px-3.5 py-1.5 sc-btn-soft rounded-xl text-xs font-semibold"
            >
              Refresh
            </button>
          </div>
        </div>

        {kycSubmissions.length === 0 ? (
          <div className="p-6 text-center rounded-xl sc-card-soft text-xs sc-muted">
            No {kycFilter === 'ALL' ? '' : kycFilter.toLowerCase()} Video KYC submissions right now.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3.5">
            {kycSubmissions.map((kyc) => (
              <div key={kyc._id} className="sc-card-soft rounded-xl p-4 flex flex-col justify-between gap-3">
                <div className="space-y-1.5">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="font-bold text-sm sc-text">{kyc.fullName}</p>
                      <p className="text-[11px] sc-muted font-mono">{kyc.user?.email || 'Citizen'}</p>
                    </div>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        kyc.status === 'APPROVED'
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          : kyc.status === 'REJECTED'
                          ? 'bg-rose-50 text-[#CA2851] border border-rose-200'
                          : 'bg-[#FFE3B3]/75 text-amber-900 border border-[#FFB173]'
                      }`}
                    >
                      {kyc.status}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-1.5 pt-1 text-[11px]">
                    <div>
                      <span className="sc-muted">Phone: </span>
                      <span className="font-semibold sc-text">{kyc.phone}</span>
                    </div>
                    <div>
                      <span className="sc-muted">KYC Code: </span>
                      <span className="font-bold text-[#CA2851] font-mono">{kyc.verificationCode}</span>
                    </div>
                    <div>
                      <span className="sc-muted">ID: </span>
                      <span className="font-semibold sc-text">
                        {kyc.idType} ({kyc.idNumberMasked})
                      </span>
                    </div>
                    <div>
                      <span className="sc-muted">Area: </span>
                      <span className="font-semibold sc-text">{kyc.locality?.name || 'N/A'}</span>
                    </div>
                  </div>

                  <p className="text-[11px] sc-text-2 line-clamp-2">
                    <span className="sc-muted">Address: </span>
                    {kyc.address}
                  </p>
                  <p className="text-[10px] sc-muted">
                    Submitted: {new Date(kyc.createdAt).toLocaleString()} • Storage:{' '}
                    <span className="font-bold sc-text">{kyc.storageProvider || 'MONGODB'}</span>
                  </p>
                </div>

                <button
                  onClick={() => {
                    onSelectKyc(kyc);
                    onKycReviewNotesChange(kyc.reviewNotes || '');
                  }}
                  className="w-full py-2 sc-marple-btn rounded-xl text-xs font-semibold"
                >
                  🎥 Watch KYC Video &amp; Review
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* USERS DIRECTORY */}
      <div className="flex flex-wrap justify-between items-center gap-3">
        <div>
          <h2 className="text-xl font-bold sc-text">Users, Citizen Verification &amp; Restrictions</h2>
          <p className="text-xs sc-muted">
            Approve verified citizens or restrict spam/abusive accounts
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <select
            value={userVerificationFilter}
            onChange={(e) => onUserVerificationFilterChange(e.target.value)}
            className="px-3 py-1.5 sc-input rounded-xl text-xs"
          >
            <option value="ALL">All Statuses</option>
            <option value="UNVERIFIED">Unverified</option>
            <option value="PENDING">Pending Verification</option>
            <option value="VERIFIED">Verified</option>
          </select>
          <input
            type="text"
            placeholder="Search by name/email..."
            value={userSearch}
            onChange={(e) => onUserSearchChange(e.target.value)}
            className="px-3 py-1.5 sc-input rounded-xl text-xs"
          />
          <button
            onClick={onRefresh}
            className="px-3.5 py-1.5 sc-marple-btn rounded-xl text-xs font-semibold"
          >
            Search
          </button>
        </div>
      </div>

      <div className="sc-card rounded-2xl overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead className="sc-thead uppercase text-[10px]">
            <tr>
              <th className="p-3.5">User</th>
              <th className="p-3.5">Role</th>
              <th className="p-3.5">Verification</th>
              <th className="p-3.5">Messaging</th>
              <th className="p-3.5">Authority Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--sc-border)]">
            {usersList.map((u) => {
              const isRestricted =
                u.messagingRestrictedUntil && new Date(u.messagingRestrictedUntil) > new Date();
              const isVerified = u.verificationStatus === 'VERIFIED';

              return (
                <tr
                  key={u._id}
                  onClick={() => onInspectUser(u._id)}
                  className="sc-row-hover cursor-pointer"
                >
                  <td className="p-3.5">
                    <p className="font-bold sc-text hover:text-[#CA2851] transition">
                      {u.fullName || u.name}
                    </p>
                    <p className="text-[10px] sc-muted font-mono">{u.email}</p>
                    <p className="text-[10px] text-[#CA2851] font-semibold mt-0.5">
                      {u.latestKycId ? `🪪 ${u.latestKycId.idType} • Tap to view KYC details` : 'Tap for profile details'}
                    </p>
                  </td>
                  <td className="p-3.5">
                    <span className="font-mono text-[10px] px-2.5 py-0.5 rounded-full sc-card-soft sc-text-2 font-semibold">
                      {u.role}
                    </span>
                  </td>
                  <td className="p-3.5">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                        isVerified
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          : 'bg-[#FFE3B3]/70 text-amber-900 border border-[#FFB173]'
                      }`}
                    >
                      {u.verificationStatus || 'UNVERIFIED'}
                    </span>
                  </td>
                  <td className="p-3.5">
                    {isRestricted ? (
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-rose-50 text-[#CA2851] border border-[#FF6766]">
                        Restricted until {new Date(u.messagingRestrictedUntil).toLocaleTimeString()}
                      </span>
                    ) : (
                      <span className="text-emerald-700 font-semibold text-[10px]">Active</span>
                    )}
                  </td>
                  <td className="p-3.5">
                    <div className="flex flex-wrap gap-1.5" onClick={(e) => e.stopPropagation()}>
                      <button
                        onClick={() => onInspectUser(u._id)}
                        className="px-2.5 py-1 sc-btn-soft rounded-lg text-[10px] font-semibold"
                      >
                        👤 Details &amp; KYC
                      </button>
                      {u.latestKycId && (
                        <button
                          onClick={() => onOpenUserKycVideo(u)}
                          className="px-2.5 py-1 sc-marple-btn rounded-lg text-[10px] font-semibold"
                        >
                          🎥 KYC Video
                        </button>
                      )}

                      {isVerified ? (
                        <button
                          onClick={() => onToggleUserVerification(u, 'UNVERIFIED')}
                          className="px-2.5 py-1 sc-btn-soft rounded-lg text-[10px] font-semibold"
                        >
                          Revoke Verify
                        </button>
                      ) : (
                        <button
                          onClick={() => onToggleUserVerification(u, 'VERIFIED')}
                          className="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-500 rounded-lg text-[10px] text-white font-semibold"
                        >
                          ✓ Verify Citizen
                        </button>
                      )}

                      {isRestricted ? (
                        <button
                          onClick={() => onLiftRestriction(u)}
                          className="px-2.5 py-1 sc-marple-btn rounded-lg text-[10px] font-semibold"
                        >
                          Lift Restriction
                        </button>
                      ) : (
                        <button
                          onClick={() => onSelectUserToRestrict(u)}
                          className="px-2.5 py-1 bg-[#FFE3B3]/75 hover:bg-[#FFB173]/60 border border-[#FFB173] rounded-lg text-[10px] text-[#9E1B3D] font-bold"
                        >
                          Restrict
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              );
            })}
            {usersList.length === 0 && (
              <tr>
                <td colSpan="5" className="p-6 text-center sc-muted">
                  No users match this query.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <KycReviewModal
        selectedKyc={selectedKyc}
        kycReviewNotes={kycReviewNotes}
        onNotesChange={onKycReviewNotesChange}
        submitting={submittingKycReview}
        onClose={() => onSelectKyc(null)}
        onReview={onReviewKyc}
      />

      <UserDetailsModal
        userDetails={selectedUserDetails}
        loading={loadingUserDetails}
        onClose={onCloseUserDetails}
        onOpenKycReview={(kyc, targetUser) => {
          onCloseUserDetails();
          onSelectKyc({ ...kyc, user: targetUser });
          onKycReviewNotesChange(kyc.reviewNotes || '');
        }}
      />

      <RestrictUserModal
        user={selectedUserToRestrict}
        minutes={restrictMinutes}
        onMinutesChange={onRestrictMinutesChange}
        reason={restrictReason}
        onReasonChange={onRestrictReasonChange}
        onClose={() => onSelectUserToRestrict(null)}
        onConfirm={onConfirmRestrict}
      />
    </div>
  );
}
