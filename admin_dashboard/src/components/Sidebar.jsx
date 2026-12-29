import React from 'react';
import { TABS } from '../constants/dashboard';

export default function Sidebar({
  activeTab,
  onSelectTab,
  mobileMenuOpen,
  onCloseMobileMenu,
  activeSosCount,
  pendingKycCount
}) {
  return (
    <>
      {mobileMenuOpen && (
        <div
          onClick={onCloseMobileMenu}
          className="fixed inset-0 bg-black/45 z-40 lg:hidden"
        />
      )}
      <aside
        className={`fixed inset-y-0 left-0 z-50 lg:static lg:z-auto w-64 sc-sidebar p-3 space-y-1 overflow-y-auto shrink-0 transform transition-transform duration-200 ${
          mobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="px-3 py-2 flex items-center justify-between text-[10px] font-bold sc-muted uppercase tracking-wider">
          <span>Command Navigation</span>
          <button
            type="button"
            onClick={onCloseMobileMenu}
            className="lg:hidden text-xs font-bold sc-text"
          >
            ✕
          </button>
        </div>
        {TABS.map((tab) => (
          <button
            key={tab.id}
            onClick={() => {
              onSelectTab(tab.id);
              onCloseMobileMenu();
            }}
            className={`w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl text-xs font-semibold text-left transition ${
              activeTab === tab.id ? 'sc-marple-btn' : 'sc-nav-idle'
            }`}
          >
            <span className="flex items-center gap-2.5 truncate">
              <span>{tab.icon}</span>
              <span className="truncate">{tab.label}</span>
            </span>
            {tab.id === 'sos_monitoring' && activeSosCount > 0 && (
              <span className="px-1.5 py-0.5 rounded-full text-[10px] font-bold bg-[#CA2851] text-white border border-white/40 animate-pulse">
                {activeSosCount}
              </span>
            )}
            {tab.id === 'users' && pendingKycCount > 0 && (
              <span className="px-1.5 py-0.5 rounded-full text-[10px] font-bold bg-[#FFE3B3] text-[#9E1B3D] border border-[#FFB173]">
                {pendingKycCount} KYC
              </span>
            )}
          </button>
        ))}
      </aside>
    </>
  );
}
