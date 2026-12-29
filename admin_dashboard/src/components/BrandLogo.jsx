import React, { useState } from 'react';
import { LOGO_URL } from '../constants/dashboard';

export default function BrandLogo({ className = '' }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex items-center justify-center bg-rose-50 text-[#CA2851] font-extrabold ${className}`}
        aria-label="SafeCircle"
      >
        🛡️
      </div>
    );
  }

  return (
    <img
      src={LOGO_URL}
      alt="SafeCircle"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
