import React from 'react';
import { Home, Search, Library, Radio } from 'lucide-react';

export type TabKey = 'home' | 'stations' | 'search' | 'library' | 'studio';

const StudioIcon = ({ className = '' }: { className?: string }) => (
  <div className={`flex items-end gap-[2px] ${className}`}>
    {[40, 80, 100, 60, 90, 50].map((h, i) => (
      <span key={i} className="w-[2px] rounded-full bg-current" style={{ height: `${h}%` }} />
    ))}
  </div>
);

const TABS: { key: TabKey; label: string; Icon: React.FC<{ className?: string }> }[] = [
  { key: 'home', label: 'Home', Icon: ({ className }) => <Home className={className} /> },
  { key: 'stations', label: 'Stations', Icon: ({ className }) => <Radio className={className} /> },
  { key: 'search', label: 'Search', Icon: ({ className }) => <Search className={className} /> },
  { key: 'library', label: 'Library', Icon: ({ className }) => <Library className={className} /> },
  { key: 'studio', label: 'Studio', Icon: StudioIcon },
];

export const BottomNav: React.FC<{ active: TabKey; onChange: (t: TabKey) => void }> = ({
  active,
  onChange,
}) => (
  <div className="px-3 pb-3">
    <div className="relative flex items-center justify-around rounded-2xl border border-white/10 bg-black/40 px-2 py-2.5 backdrop-blur-2xl">
      {TABS.map(({ key, label, Icon }) => {
        const isActive = active === key;
        return (
          <button
            key={key}
            onClick={() => onChange(key)}
            className="relative flex flex-1 flex-col items-center gap-1 py-1"
          >
            {isActive && (
              <span className="absolute -top-2.5 left-1/2 h-[3px] w-8 -translate-x-1/2 rounded-full bg-gradient-to-r from-fuchsia-400 to-purple-500 shadow-[0_0_12px_rgba(176,38,255,0.8)]" />
            )}
            <Icon
              className={`h-[22px] w-[22px] ${
                isActive ? 'text-purple-300' : 'text-white/55'
              }`}
            />
            <span
              className={`text-[11px] ${
                isActive ? 'text-purple-300' : 'text-white/55'
              }`}
            >
              {label}
            </span>
          </button>
        );
      })}
    </div>
  </div>
);

export default BottomNav;
