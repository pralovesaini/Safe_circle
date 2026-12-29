import React from 'react';
import BrandLogo from './BrandLogo';

export default function LoginScreen({
  themeMode,
  onToggleTheme,
  error,
  emailInput,
  onEmailChange,
  passwordInput,
  onPasswordChange,
  loading,
  onSubmit
}) {
  return (
    <div className="min-h-screen sc-shell flex items-center justify-center p-6">
      <div className="max-w-md w-full sc-card rounded-2xl p-8">
        <div className="flex justify-end mb-2">
          <button
            type="button"
            onClick={onToggleTheme}
            className="px-2.5 py-1 sc-btn-soft rounded-full text-[11px] font-semibold"
          >
            {themeMode === 'light' ? '🌙 Dark Mode' : '☀️ White Mode'}
          </button>
        </div>
        <div className="text-center mb-7">
          <BrandLogo className="w-20 h-20 mx-auto mb-3 rounded-2xl object-contain shadow-md bg-white p-1 border border-[var(--sc-border)]" />
          <h1 className="text-2xl font-bold tracking-tight sc-text">
            SafeCircle Command Console
          </h1>
          <p className="text-xs sc-muted mt-1.5">
            Live City SOS Map, Incident Resolution &amp; Dispatch Portal
          </p>
        </div>

        {error && (
          <div className="mb-4 p-3 bg-rose-50 border border-[#FF6766] rounded-lg text-xs text-[#CA2851] font-medium">
            ⚠ {error}
          </div>
        )}

        <form onSubmit={onSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold sc-text-2 uppercase tracking-wider mb-1">
              Official Police / Moderator Email
            </label>
            <input
              type="email"
              placeholder="police@safecircle.local"
              value={emailInput}
              onChange={(e) => onEmailChange(e.target.value)}
              required
              className="w-full px-4 py-2.5 sc-input rounded-xl text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold sc-text-2 uppercase tracking-wider mb-1">
              Password
            </label>
            <input
              type="password"
              placeholder="Enter password"
              value={passwordInput}
              onChange={(e) => onPasswordChange(e.target.value)}
              required
              className="w-full px-4 py-2.5 sc-input rounded-xl text-sm"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 sc-marple-btn font-semibold rounded-xl text-sm disabled:opacity-50"
          >
            {loading ? 'Authenticating...' : 'Sign In to Command Portal'}
          </button>
        </form>
      </div>
    </div>
  );
}
