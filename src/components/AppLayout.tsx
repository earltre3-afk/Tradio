import React from 'react';
import TradioShell from './tradio/Shell';

/**
 * AppLayout — Tradio
 *
 * Tradio is an AI-powered radio + streaming platform with:
 *   • AI radio discovery
 *   • Artist-owned radio stations
 *   • Instant releases directly to Tradio
 *   • Community around stations
 *   • Future-ready streaming library
 *   • Artist studio / station management
 *
 * The full mobile app shell — including the persistent mini player,
 * 5-tab bottom navigation (Home · Stations · Search · Library · Studio),
 * the immersive Now Playing modal, the screen-jumper drawer, and all
 * 10 production-ready screens (Home, Build Your Station, Artist Station,
 * Instant Release, Search, Now Playing, Library, Studio Dashboard,
 * Station Community, Live Schedule) — is rendered by <TradioShell />.
 *
 * Design system primitives live in `src/components/tradio/ui.tsx`,
 * shared mock data in `src/components/tradio/data.ts`, and each screen
 * is a standalone module inside `src/components/tradio/screens/`.
 */
const AppLayout: React.FC = () => {
  return (
    <div className="tradio-root min-h-screen w-full bg-[#0A0A0F] text-white antialiased">
      <TradioShell />
    </div>
  );
};

export default AppLayout;
