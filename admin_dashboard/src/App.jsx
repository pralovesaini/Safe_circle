import React, { useState, useEffect, useCallback, useRef } from 'react';
import { api } from './api';
import {
  ACTIVE_SOS_STATUSES,
  CLOSED_SOS_STATUSES,
  QUICK_ACTION_PRESETS
} from './constants/dashboard';
import LoginScreen from './components/LoginScreen';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import OverviewTab from './components/tabs/OverviewTab';
import SosMonitoringTab from './components/tabs/SosMonitoringTab';
import EmergencyThreadsTab from './components/tabs/EmergencyThreadsTab';
import ReportsTab from './components/tabs/ReportsTab';
import ClustersTab from './components/tabs/ClustersTab';
import UsersTab from './components/tabs/UsersTab';
import NoticesTab from './components/tabs/NoticesTab';
import ChatModerationTab from './components/tabs/ChatModerationTab';
import PoliceStationsTab from './components/tabs/PoliceStationsTab';
import AuditLogsTab from './components/tabs/AuditLogsTab';

const INITIAL_NEW_STATION = {
  stationId: '',
  name: '',
  city: '',
  localityCode: '',
  address: '',
  phone: '',
  latitude: '',
  longitude: ''
};

export default function App() {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('safecircle_admin_token'));
  const [themeMode, setThemeMode] = useState(
    () => localStorage.getItem('safecircle_admin_theme_v2') || 'light'
  );
  const [activeTab, setActiveTab] = useState('overview');
  const [loading, setLoading] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [error, setError] = useState(null);
  const [successMsg, setSuccessMsg] = useState(null);
  const chatEndRef = useRef(null);

  useEffect(() => {
    try {
      const meta = document.querySelector('meta[name="color-scheme"]');
      if (meta) meta.setAttribute('content', themeMode);
      localStorage.setItem('safecircle_admin_theme_v2', themeMode);
    } catch (e) {}
  }, [themeMode]);

  const toggleTheme = useCallback(() => {
    setThemeMode((m) => (m === 'light' ? 'dark' : 'light'));
  }, []);

  // Login form state
  const [emailInput, setEmailInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');

  // City / Map state
  const [localities, setLocalities] = useState([]);
  const [cityCenter, setCityCenter] = useState(null);

  // Overview state
  const [overviewData, setOverviewData] = useState(null);

  // Reports state & action modal
  const [reports, setReports] = useState([]);
  const [actionModalReport, setActionModalReport] = useState(null);
  const [actionStatus, setActionStatus] = useState('RESOLVED');
  const [actionTakenText, setActionTakenText] = useState(QUICK_ACTION_PRESETS.RESOLVED);
  const [actionNotesText, setActionNotesText] = useState('');
  const [submittingReportAction, setSubmittingReportAction] = useState(false);

  // Clusters state
  const [clusters, setClusters] = useState([]);

  // Users & Video KYC state
  const [usersList, setUsersList] = useState([]);
  const [userSearch, setUserSearch] = useState('');
  const [userVerificationFilter, setUserVerificationFilter] = useState('ALL');
  const [selectedUserToRestrict, setSelectedUserToRestrict] = useState(null);
  const [restrictMinutes, setRestrictMinutes] = useState(60);
  const [restrictReason, setRestrictReason] = useState('Repeated inappropriate messages');
  const [kycSubmissions, setKycSubmissions] = useState([]);
  const [pendingKycCount, setPendingKycCount] = useState(0);
  const [kycFilter, setKycFilter] = useState('PENDING');
  const [selectedKyc, setSelectedKyc] = useState(null);
  const [kycReviewNotes, setKycReviewNotes] = useState('');
  const [submittingKycReview, setSubmittingKycReview] = useState(false);
  const [selectedUserDetails, setSelectedUserDetails] = useState(null);
  const [loadingUserDetails, setLoadingUserDetails] = useState(false);

  // Notices state
  const [notices, setNotices] = useState([]);
  const [noticeForm, setNoticeForm] = useState({ title: '', content: '', locality: '' });

  // Chat Moderation state
  const [reportedMessages, setReportedMessages] = useState([]);

  // SOS state
  const [sosAlerts, setSosAlerts] = useState([]);
  const [selectedSosConvo, setSelectedSosConvo] = useState(null);
  const [convoDetails, setConvoDetails] = useState(null);
  const [sosReplyInput, setSosReplyInput] = useState('');
  const [sendingSosReply, setSendingSosReply] = useState(false);
  const [focusedSosId, setFocusedSosId] = useState(null);
  const [sosMapFilter, setSosMapFilter] = useState('ACTIVE');
  const [sosThreadFilter, setSosThreadFilter] = useState('LIVE');
  const [showArchivedTranscript, setShowArchivedTranscript] = useState(false);

  // Police stations state
  const [stations, setStations] = useState([]);
  const [flagModalStation, setFlagModalStation] = useState(null);
  const [flagReason, setFlagReason] = useState('Phone number unreachable or office relocated');
  const [showAddStationModal, setShowAddStationModal] = useState(false);
  const [newStation, setNewStation] = useState(INITIAL_NEW_STATION);

  // Audit Logs state
  const [auditLogs, setAuditLogs] = useState([]);

  const showNotification = useCallback((msg) => {
    setSuccessMsg(msg);
    setTimeout(() => setSuccessMsg(null), 4500);
  }, []);

  const handleLogout = useCallback(() => {
    localStorage.removeItem('safecircle_admin_token');
    setToken(null);
    setUser(null);
  }, []);

  const loadCurrentUser = useCallback(async () => {
    try {
      const me = await api.getMe();
      const loadedUser = me?.data?.user || me?.data;
      if (loadedUser) {
        setUser(loadedUser);
      } else {
        handleLogout();
      }
    } catch (err) {
      handleLogout();
    }
  }, [handleLogout]);

  useEffect(() => {
    if (token) {
      loadCurrentUser();
    }
  }, [token, loadCurrentUser]);

  const detectOfficerCityGps = useCallback(async () => {
    try {
      if (navigator?.geolocation) {
        const pos = await new Promise((resolve, reject) =>
          navigator.geolocation.getCurrentPosition(resolve, reject, { timeout: 4000 })
        );
        setCityCenter({
          latitude: pos.coords.latitude,
          longitude: pos.coords.longitude,
          name: 'My Current City GPS'
        });
        setFocusedSosId(null);
        showNotification('Map centered on your current city GPS');
        return;
      }
    } catch (e) {}

    try {
      const ipRes = await fetch('https://ipwho.is/');
      if (ipRes.ok) {
        const d = await ipRes.json();
        if (d?.latitude && d?.longitude) {
          setCityCenter({
            latitude: Number(d.latitude),
            longitude: Number(d.longitude),
            name: [d.city, d.region].filter(Boolean).join(', ') || 'Current City'
          });
          setFocusedSosId(null);
        }
      }
    } catch (e) {}
  }, [showNotification]);

  useEffect(() => {
    if (!user) return;
    if (user.locality?.centerLatitude && user.locality?.centerLongitude) {
      setCityCenter({
        latitude: Number(user.locality.centerLatitude),
        longitude: Number(user.locality.centerLongitude),
        name: user.locality.name || 'Assigned City'
      });
    } else {
      detectOfficerCityGps();
    }

    api
      .getLocalities()
      .then((res) => {
        if (Array.isArray(res?.localities)) {
          setLocalities(res.localities);
          if (res.localities.length > 0) {
            setNoticeForm((prev) => ({
              ...prev,
              locality: prev.locality || user.locality?._id || res.localities[0]._id
            }));
          }
          if (!user.locality?.centerLatitude && res.localities.length > 0) {
            const first = res.localities[0];
            setCityCenter((prev) =>
              prev || {
                latitude: first.centerLatitude,
                longitude: first.centerLongitude,
                name: first.name
              }
            );
          }
        }
      })
      .catch(() => {});
  }, [user, detectOfficerCityGps]);

  const fetchTabData = useCallback(
    async (tab) => {
      setError(null);
      try {
        if (tab === 'overview') {
          const [ov, sosData, stData] = await Promise.all([
            api.getOverview(),
            api.getSosAlerts(),
            api.getPoliceStations()
          ]);
          setOverviewData(ov);
          if (typeof ov?.stats?.pendingKycCount === 'number') {
            setPendingKycCount(ov.stats.pendingKycCount);
          }
          if (sosData?.alerts) setSosAlerts(sosData.alerts);
          if (stData?.stations) setStations(stData.stations);
        } else if (tab === 'reports') {
          const data = await api.getReports({ limit: 50 });
          setReports(data?.reports || []);
        } else if (tab === 'clusters') {
          const data = await api.getClusters();
          setClusters(data?.clusters || []);
        } else if (tab === 'users') {
          const params = { search: userSearch || undefined };
          if (userVerificationFilter !== 'ALL') {
            params.verificationStatus = userVerificationFilter;
          }
          const [data, kycData] = await Promise.all([
            api.getUsers(params),
            api.getKycSubmissions({ status: kycFilter })
          ]);
          setUsersList(data?.users || []);
          setKycSubmissions(kycData?.submissions || []);
          if (typeof kycData?.pendingCount === 'number') {
            setPendingKycCount(kycData.pendingCount);
          }
        } else if (tab === 'notices') {
          const data = await api.getNotices({});
          setNotices(data?.notices || []);
        } else if (tab === 'chat_moderation') {
          const data = await api.getReportedMessages();
          setReportedMessages(data?.messages || []);
        } else if (tab === 'sos_monitoring' || tab === 'emergency_convos') {
          const [data, stData] = await Promise.all([api.getSosAlerts(), api.getPoliceStations()]);
          setSosAlerts(data?.alerts || []);
          if (stData?.stations) setStations(stData.stations);
        } else if (tab === 'police_stations') {
          const data = await api.getPoliceStations();
          setStations(data?.stations || []);
        } else if (tab === 'audit_logs') {
          const data = await api.getAuditLogs();
          setAuditLogs(data?.logs || []);
        }
      } catch (err) {
        setError(err.response?.data?.message || err.message || 'Failed to load ' + tab);
      }
    },
    [userSearch, userVerificationFilter, kycFilter]
  );

  useEffect(() => {
    if (user) {
      fetchTabData(activeTab);
    }
  }, [activeTab, user, fetchTabData]);

  // Live SOS & overview polling every 4 seconds (paused when browser tab is hidden)
  useEffect(() => {
    if (!user) return;
    const pollLive = async () => {
      if (typeof document !== 'undefined' && document.hidden) return;
      try {
        const [sosRes, ovRes, convoRes] = await Promise.all([
          api.getSosAlerts(),
          activeTab === 'overview' ? api.getOverview() : Promise.resolve(null),
          activeTab === 'emergency_convos' && selectedSosConvo
            ? api.getSosConversation(selectedSosConvo).catch(() => null)
            : Promise.resolve(null)
        ]);
        if (sosRes?.alerts) setSosAlerts(sosRes.alerts);
        if (ovRes) setOverviewData(ovRes);
        if (convoRes) {
          if (
            sosThreadFilter === 'LIVE' &&
            CLOSED_SOS_STATUSES.includes(convoRes.alert?.status)
          ) {
            setSelectedSosConvo(null);
            setConvoDetails(null);
            setShowArchivedTranscript(false);
          } else {
            setConvoDetails(convoRes);
          }
        }
      } catch (e) {}
    };
    const timer = setInterval(pollLive, 4000);
    return () => clearInterval(timer);
  }, [user, activeTab, selectedSosConvo, sosThreadFilter]);

  const handleLogin = async (e) => {
    e?.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const res = await api.login(emailInput, passwordInput);
      const loggedUser = res?.data?.user || res?.user;
      if (loggedUser && !['MODERATOR', 'POLICE_ADMIN'].includes(loggedUser.role)) {
        setError('Access denied: Please sign in with a Police Admin or Moderator account.');
        return;
      }
      const authToken = res.token || res.data?.token;
      if (authToken) {
        localStorage.setItem('safecircle_admin_token', authToken);
        setToken(authToken);
        setUser(loggedUser || { email: emailInput, role: 'POLICE_ADMIN' });
        showNotification('Signed in as ' + (loggedUser?.fullName || emailInput));
      } else {
        setError('Login failed: Token not received');
      }
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Authentication error');
    } finally {
      setLoading(false);
    }
  };

  // Report verification / Action / Resolution
  const openReportActionModal = (report, presetStatus = 'RESOLVED') => {
    setActionModalReport(report);
    setActionStatus(presetStatus);
    setActionTakenText(QUICK_ACTION_PRESETS[presetStatus] || report.actionTaken || '');
    setActionNotesText(report.resolutionNotes || '');
  };

  const handleQuickVerifyReport = async (report) => {
    if (['COMMUNITY_VERIFIED', 'UNDER_REVIEW', 'RESOLVED'].includes(report.reportStatus)) return;
    try {
      const res = await api.updateReportStatus(
        report._id,
        'COMMUNITY_VERIFIED',
        QUICK_ACTION_PRESETS.COMMUNITY_VERIFIED,
        'Verified via Police & Moderator Portal'
      );
      const updated = res?.data?.report;
      if (updated) {
        setReports((prev) => prev.map((r) => (r._id === updated._id ? updated : r)));
      }
      showNotification('Report verified once and synced to citizen app.');
      if (activeTab === 'overview') fetchTabData('overview');
    } catch (err) {
      setError(err.response?.data?.message || err.message);
    }
  };

  const handleSubmitReportAction = async (e) => {
    e.preventDefault();
    if (!actionModalReport || submittingReportAction) return;
    setSubmittingReportAction(true);
    try {
      const res = await api.updateReportStatus(
        actionModalReport._id,
        actionStatus,
        actionTakenText,
        actionNotesText
      );
      const updated = res?.data?.report;
      if (updated) {
        setReports((prev) => prev.map((r) => (r._id === updated._id ? updated : r)));
      }
      showNotification(`Report updated to ${actionStatus.replace(/_/g, ' ')} and visible on citizen app.`);
      setActionModalReport(null);
      fetchTabData('reports');
    } catch (err) {
      setError(err.response?.data?.message || err.message);
    } finally {
      setSubmittingReportAction(false);
    }
  };

  // Cluster lifecycle action
  const handleClusterStatusUpdate = async (clusterId, nextStatus) => {
    try {
      await api.updateClusterStatus(
        clusterId,
        nextStatus,
        `Updated to ${nextStatus} by ${user?.role || 'Authority'}`
      );
      showNotification(`Cluster updated to ${nextStatus}`);
      fetchTabData('clusters');
    } catch (err) {
      setError(err.response?.data?.message || err.message);
    }
  };

  // Citizen Verification / Restriction
  const handleToggleUserVerification = async (targetUser, nextStatus) => {
    try {
      await api.verifyUser(
        targetUser._id,
        nextStatus,
        nextStatus === 'VERIFIED' ? 'Approved by Authority Console' : 'Revoked by Moderator'
      );
      showNotification(`${targetUser.fullName || targetUser.email} set to ${nextStatus}`);
      fetchTabData('users');
    } catch (err) {
      setError(err.response?.data?.message || err.message);
    }
  };

  const handleRestrict = async () => {
    if (!selectedUserToRestrict) return;
    try {
      await api.restrictUser(selectedUserToRestrict._id, restrictMinutes, restrictReason);
      showNotification(
        restrictMinutes > 0
          ? `User restricted from messaging for ${restrictMinutes} minutes`
          : 'User messaging restriction lifted'
      );
      setSelectedUserToRestrict(null);
      fetchTabData('users');
    } catch (err) {
      setError(err.response?.data?.message || err.message);
    }
  };

  const handleReviewKyc = async (decision) => {
    if (!selectedKyc) return;
    const notes = kycReviewNotes.trim();
    if (decision === 'REJECTED' && !notes) {
      setError('Please enter a clear reason before rejecting a Video KYC submission.');
      return;
    }
    try {
      setSubmittingKycReview(true);
      await api.reviewKycSubmission(selectedKyc._id, decision, notes);
      showNotification(
        decision === 'APPROVED'
          ? `Police Verified: ${selectedKyc.fullName} is now a VERIFIED citizen`
          : `Video KYC rejected for ${selectedKyc.fullName}`
      );
      setSelectedKyc(null);
      setKycReviewNotes('');
      fetchTabData('users');
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Failed to review KYC');
    } finally {
      setSubmittingKycReview(false);
    }
  };

  const handleInspectUser = async (userId) => {
    if (!userId) return;
    try {
      setLoadingUserDetails(true);
      const data = await api.getUserDetails(userId);
      setSelectedUserDetails(data);
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Failed to load user KYC details');
    } finally {
      setLoadingUserDetails(false);
    }
  };

  const handleOpenUserKycVideo = async (u) => {
    try {
      const res = await api.getKycSubmissions({ status: 'ALL', limit: 100 });
      const match = (res?.submissions || []).find(
        (k) => String(k._id) === String(u.latestKycId?._id || u.latestKycId)
      );
      if (match) {
        setSelectedKyc(match);
        setKycReviewNotes(match.reviewNotes || '');
      } else {
        setError('KYC recording could not be loaded.');
      }
    } catch (e) {
      setError(e?.message || 'Failed to load KYC video');
    }
  };

  const handleLiftRestriction = async (u) => {
    try {
      await api.restrictUser(u._id, 0, 'Restriction lifted by Moderator');
      showNotification(`Restriction lifted for ${u.fullName || u.email}`);
      fetchTabData('users');
    } catch (err) {
      setError(err.response?.data?.message || err.message);
    }
  };

  // Notices
  const handlePublishNotice = async (e) => {
    e.preventDefault();
    if (!noticeForm.title.trim() || !noticeForm.content.trim()) return;
    try {
      await api.createNotice(noticeForm);
      showNotification('Official Safety Bulletin published to neighborhood feed.');
      setNoticeForm((prev) => ({ ...prev, title: '', content: '' }));
      fetchTabData('notices');
    } catch (err) {
      setError(err.response?.data?.message || err.message);
    }
  };

  const handleDeleteMessage = async (msgId) => {
    if (!window.confirm('Are you sure you want to delete this message?')) return;
    try {
      await api.deleteChatMessage(msgId, 'Violates community guidelines / Spam');
      showNotification('Message deleted and removed from group feed');
      fetchTabData('chat_moderation');
    } catch (err) {
      setError(err.response?.data?.message || err.message);
    }
  };

  const handleFlagStation = async () => {
    if (!flagModalStation) return;
    try {
      const newFlagState = !flagModalStation.isFlaggedOutdated;
      await api.flagPoliceStation(
        flagModalStation._id || flagModalStation.stationId,
        newFlagState,
        flagReason
      );
      showNotification(
        `Station "${flagModalStation.name}" ${newFlagState ? 'flagged as outdated' : 'flag cleared'}`
      );
      setFlagModalStation(null);
      fetchTabData('police_stations');
    } catch (err) {
      setError(err.response?.data?.message || err.message);
    }
  };

  const handleCreateStation = async (e) => {
    e.preventDefault();
    try {
      await api.createPoliceStation(newStation);
      showNotification(`Station "${newStation.name}" created and verified`);
      setShowAddStationModal(false);
      setNewStation(INITIAL_NEW_STATION);
      fetchTabData('police_stations');
    } catch (err) {
      setError(err.response?.data?.message || err.message);
    }
  };

  const openEmergencyConvo = useCallback(async (alertId) => {
    setSelectedSosConvo(alertId);
    setShowArchivedTranscript(false);
    try {
      const data = await api.getSosConversation(alertId);
      setConvoDetails(data);
    } catch (err) {
      setError(err.response?.data?.message || err.message);
    }
  }, []);

  const handleOpenEmergencyThread = useCallback(
    (sosId, setLiveFilter = false) => {
      setActiveTab('emergency_convos');
      if (setLiveFilter) {
        setSosThreadFilter('LIVE');
      }
      openEmergencyConvo(sosId);
    },
    [openEmergencyConvo]
  );

  const handleRespondToSos = async (sosId) => {
    try {
      await api.respondToSos(sosId, 'Official police/moderator responder acknowledged & dispatched.');
      showNotification('SOS acknowledged — unit dispatch status sent to citizen.');
      fetchTabData(activeTab);
      if (selectedSosConvo === sosId) openEmergencyConvo(sosId);
    } catch (err) {
      setError(err.response?.data?.message || err.message);
    }
  };

  const handleSendSosReply = async (e) => {
    e.preventDefault();
    if (!selectedSosConvo || !sosReplyInput.trim() || sendingSosReply) return;
    setSendingSosReply(true);
    try {
      const replyText = sosReplyInput.trim();
      await api.sendSosMessage(selectedSosConvo, replyText);
      setSosReplyInput('');
      showNotification('Emergency message sent to citizen.');
      await openEmergencyConvo(selectedSosConvo);
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Failed to send reply.');
    } finally {
      setSendingSosReply(false);
    }
  };

  const handleResolveSos = async (sosId) => {
    try {
      await api.closeSosAlert(sosId);
      showNotification('SOS emergency marked as CLOSED.');
      fetchTabData(activeTab);
      if (selectedSosConvo === sosId) {
        if (sosThreadFilter === 'LIVE') {
          setSelectedSosConvo(null);
          setConvoDetails(null);
          setShowArchivedTranscript(false);
        } else {
          openEmergencyConvo(sosId);
        }
      }
    } catch (err) {
      setError(err.response?.data?.message || err.message);
    }
  };

  const activeSosAlerts = sosAlerts.filter((a) => ACTIVE_SOS_STATUSES.includes(a.status));
  const closedSosAlerts = sosAlerts.filter((a) => CLOSED_SOS_STATUSES.includes(a.status));

  // Auto-select latest LIVE SOS thread when visiting Emergency Threads tab if none selected
  useEffect(() => {
    if (
      activeTab === 'emergency_convos' &&
      !selectedSosConvo &&
      sosThreadFilter === 'LIVE' &&
      activeSosAlerts.length > 0
    ) {
      const firstActive = activeSosAlerts[0];
      if (firstActive?._id) {
        openEmergencyConvo(firstActive._id);
      }
    }
  }, [activeTab, selectedSosConvo, sosThreadFilter, activeSosAlerts, openEmergencyConvo]);

  useEffect(() => {
    if (convoDetails?.messages?.length > 0) {
      chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [convoDetails?.messages?.length, selectedSosConvo]);

  if (!token || !user) {
    return (
      <LoginScreen
        themeMode={themeMode}
        onToggleTheme={toggleTheme}
        error={error}
        emailInput={emailInput}
        onEmailChange={setEmailInput}
        passwordInput={passwordInput}
        onPasswordChange={setPasswordInput}
        loading={loading}
        onSubmit={handleLogin}
      />
    );
  }

  return (
    <div className="min-h-screen sc-shell flex flex-col font-sans">
      <Header
        user={user}
        activeSosCount={activeSosAlerts.length}
        jurisdictionName={cityCenter?.name}
        themeMode={themeMode}
        onToggleTheme={toggleTheme}
        onToggleMobileMenu={() => setMobileMenuOpen((v) => !v)}
        onLogout={handleLogout}
      />

      {successMsg && (
        <div className="bg-emerald-50 border-b border-emerald-200 text-emerald-800 px-6 py-2 text-xs font-medium flex justify-between items-center">
          <span>✓ {successMsg}</span>
          <button onClick={() => setSuccessMsg(null)} className="font-bold">×</button>
        </div>
      )}
      {error && (
        <div className="bg-rose-50 border-b border-[#FF6766] text-[#CA2851] px-6 py-2 text-xs font-medium flex justify-between items-center">
          <span>⚠ {error}</span>
          <button onClick={() => setError(null)} className="font-bold">×</button>
        </div>
      )}

      <div className="flex-1 flex overflow-hidden relative">
        <Sidebar
          activeTab={activeTab}
          onSelectTab={setActiveTab}
          mobileMenuOpen={mobileMenuOpen}
          onCloseMobileMenu={() => setMobileMenuOpen(false)}
          activeSosCount={activeSosAlerts.length}
          pendingKycCount={pendingKycCount}
        />

        <main className="flex-1 overflow-y-auto p-3 sm:p-6 sc-shell">
          {activeTab === 'overview' && (
            <OverviewTab
              cityCenter={cityCenter}
              localities={localities}
              onSelectCityCenter={(chosen) => {
                setFocusedSosId(null);
                setCityCenter({
                  latitude: chosen.centerLatitude,
                  longitude: chosen.centerLongitude,
                  name: chosen.name
                });
              }}
              onDetectCityGps={detectOfficerCityGps}
              activeSosAlerts={activeSosAlerts}
              stations={stations}
              focusedSosId={focusedSosId}
              onSelectFocusedSosId={setFocusedSosId}
              onRespondToSos={handleRespondToSos}
              onOpenEmergencyThread={(id) => handleOpenEmergencyThread(id)}
              onResolveSos={handleResolveSos}
              overviewData={overviewData}
              onNavigateTab={setActiveTab}
              onOpenReportAction={(r) => {
                setActiveTab('reports');
                openReportActionModal(
                  r,
                  r.reportStatus === 'REPORTED' ? 'UNDER_REVIEW' : 'RESOLVED'
                );
              }}
            />
          )}

          {activeTab === 'sos_monitoring' && (
            <SosMonitoringTab
              sosAlerts={sosAlerts}
              activeSosAlerts={activeSosAlerts}
              stations={stations}
              cityCenter={cityCenter}
              focusedSosId={focusedSosId}
              onSelectFocusedSosId={setFocusedSosId}
              sosMapFilter={sosMapFilter}
              onSosMapFilterChange={setSosMapFilter}
              onRefresh={() => fetchTabData('sos_monitoring')}
              onRespondToSos={handleRespondToSos}
              onOpenEmergencyThread={(id) => handleOpenEmergencyThread(id, true)}
              onResolveSos={handleResolveSos}
            />
          )}

          {activeTab === 'emergency_convos' && (
            <EmergencyThreadsTab
              activeSosAlerts={activeSosAlerts}
              closedSosAlerts={closedSosAlerts}
              sosThreadFilter={sosThreadFilter}
              onSosThreadFilterChange={setSosThreadFilter}
              selectedSosConvo={selectedSosConvo}
              onResetSelectedConvo={() => {
                setSelectedSosConvo(null);
                setConvoDetails(null);
                setShowArchivedTranscript(false);
              }}
              convoDetails={convoDetails}
              showArchivedTranscript={showArchivedTranscript}
              onShowArchivedTranscriptChange={setShowArchivedTranscript}
              onOpenConvo={openEmergencyConvo}
              onRefresh={() => fetchTabData('emergency_convos')}
              onRespondToSos={handleRespondToSos}
              onResolveSos={handleResolveSos}
              sosReplyInput={sosReplyInput}
              onSosReplyInputChange={setSosReplyInput}
              sendingSosReply={sendingSosReply}
              onSendSosReply={handleSendSosReply}
              chatEndRef={chatEndRef}
            />
          )}

          {activeTab === 'reports' && (
            <ReportsTab
              reports={reports}
              onRefresh={() => fetchTabData('reports')}
              onQuickVerifyReport={handleQuickVerifyReport}
              actionModalReport={actionModalReport}
              actionStatus={actionStatus}
              onActionStatusChange={setActionStatus}
              actionTakenText={actionTakenText}
              onActionTakenTextChange={setActionTakenText}
              actionNotesText={actionNotesText}
              onActionNotesTextChange={setActionNotesText}
              submittingReportAction={submittingReportAction}
              onOpenReportActionModal={openReportActionModal}
              onCloseReportActionModal={() => setActionModalReport(null)}
              onSubmitReportAction={handleSubmitReportAction}
            />
          )}

          {activeTab === 'clusters' && (
            <ClustersTab
              clusters={clusters}
              onRefresh={() => fetchTabData('clusters')}
              onUpdateClusterStatus={handleClusterStatusUpdate}
            />
          )}

          {activeTab === 'users' && (
            <UsersTab
              kycSubmissions={kycSubmissions}
              pendingKycCount={pendingKycCount}
              kycFilter={kycFilter}
              onKycFilterChange={setKycFilter}
              onRefresh={() => fetchTabData('users')}
              selectedKyc={selectedKyc}
              onSelectKyc={setSelectedKyc}
              kycReviewNotes={kycReviewNotes}
              onKycReviewNotesChange={setKycReviewNotes}
              submittingKycReview={submittingKycReview}
              onReviewKyc={handleReviewKyc}
              usersList={usersList}
              userVerificationFilter={userVerificationFilter}
              onUserVerificationFilterChange={setUserVerificationFilter}
              userSearch={userSearch}
              onUserSearchChange={setUserSearch}
              onInspectUser={handleInspectUser}
              onOpenUserKycVideo={handleOpenUserKycVideo}
              onToggleUserVerification={handleToggleUserVerification}
              onLiftRestriction={handleLiftRestriction}
              selectedUserToRestrict={selectedUserToRestrict}
              onSelectUserToRestrict={setSelectedUserToRestrict}
              restrictMinutes={restrictMinutes}
              onRestrictMinutesChange={setRestrictMinutes}
              restrictReason={restrictReason}
              onRestrictReasonChange={setRestrictReason}
              onConfirmRestrict={handleRestrict}
              selectedUserDetails={selectedUserDetails}
              loadingUserDetails={loadingUserDetails}
              onCloseUserDetails={() => setSelectedUserDetails(null)}
            />
          )}

          {activeTab === 'notices' && (
            <NoticesTab
              localities={localities}
              noticeForm={noticeForm}
              onNoticeFormChange={setNoticeForm}
              notices={notices}
              onPublishNotice={handlePublishNotice}
            />
          )}

          {activeTab === 'chat_moderation' && (
            <ChatModerationTab
              reportedMessages={reportedMessages}
              onDeleteMessage={handleDeleteMessage}
            />
          )}

          {activeTab === 'police_stations' && (
            <PoliceStationsTab
              stations={stations}
              flagModalStation={flagModalStation}
              onSelectFlagStation={setFlagModalStation}
              flagReason={flagReason}
              onFlagReasonChange={setFlagReason}
              onConfirmFlagStation={handleFlagStation}
              showAddStationModal={showAddStationModal}
              onOpenAddStationModal={() => setShowAddStationModal(true)}
              onCloseAddStationModal={() => setShowAddStationModal(false)}
              newStation={newStation}
              onNewStationChange={setNewStation}
              onCreateStation={handleCreateStation}
            />
          )}

          {activeTab === 'audit_logs' && <AuditLogsTab auditLogs={auditLogs} />}
        </main>
      </div>
    </div>
  );
}
