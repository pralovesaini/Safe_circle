import React from 'react';
import BrandLogo from './BrandLogo';

export default function Header({
  user,
  activeSosCount,
  jurisdictionName,
  themeMode,
  onToggleTheme,
  onToggleMobileMenu,
  onLogout
}) {
  return (
    <header className="sc-header px-3 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-2 sm:gap-3 sticky top-0 z-40">
      <div className="flex items-center space-x-2.5 sm:space-x-3 min-w-0">
        <button
          type="button"
          onClick={onToggleMobileMenu}
          className="lg:hidden px-2.5 py-1.5 sc-btn-soft rounded-xl text-sm font-bold"
          aria-label="Toggle navigation menu"
        >
          ☰
        </button>
        <BrandLogo className="w-9 h-9 rounded-xl object-contain bg-white p-0.5 shadow-sm border border-[var(--sc-border)] shrink-0" />
        <div className="min-w-0">
          <h1 className="text-sm sm:text-base font-bold tracking-tight sc-text flex flex-wrap items-center gap-1.5 sm:gap-2 truncate">
            <span className="truncate">SafeCircle Police &amp; Moderator</span>
            {activeSosCount > 0 && (
              <span className="text-[10px] uppercase font-extrabold bg-[#CA2851] text-white px-2 py-0.5 rounded-full animate-pulse shadow-sm">
                🚨 {activeSosCount} LIVE SOS
              </span>
            )}
          </h1>
          <p className="text-[11px] sm:text-xs sc-muted truncate">
            Jurisdiction:{' '}
            <span className="sc-text font-semibold">{jurisdictionName || 'All Jurisdictions'}</span>
          </p>
        </div>
      </div>

      <div className="flex items-center space-x-2 sm:space-x-3">
        <button
          type="button"
          onClick={onToggleTheme}
          className="px-2.5 sm:px-3 py-1.5 sc-btn-soft rounded-full text-xs font-semibold"
          title="Switch Light / Dark theme"
        >
          {themeMode === 'light' ? '🌙 Dark' : '☀️ White'}
        </button>
        <div className="text-right hidden sm:block">
          <p className="text-xs font-semibold sc-text">{user.fullName || user.email}</p>
          <p className="text-[10px] font-bold text-[#CA2851] uppercase tracking-wider">{user.role}</p>
        </div>
        <button
          onClick={onLogout}
          className="px-2.5 sm:px-3 py-1.5 sc-btn-soft text-xs font-semibold rounded-lg"
        >
          Sign Out
        </button>
      </div>
    </header>
  );
}
