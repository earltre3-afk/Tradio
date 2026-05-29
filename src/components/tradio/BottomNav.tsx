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
  <div className="px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:px-4">
    <div className="relative flex items-center justify-around rounded-3xl border border-white/10 bg-gradient-to-r from-black/50 via-black/40 to-black/50 px-2 py-3 backdrop-blur-3xl shadow-premium sm:px-3 sm:py-3.5">
      {TABS.map(({ key, label, Icon }) => {
        const isActive = active === key;
        return (
          <button
            key={key}
            onClick={() => onChange(key)}
            className="relative flex flex-1 flex-col items-center gap-1.5 py-2 transition-all duration-300 group"
          >
            {isActive && (
              <span className="absolute -top-3 left-1/2 h-1 w-10 -translate-x-1/2 rounded-full bg-gradient-to-r from-fuchsia-400 via-purple-500 to-cyan-400 shadow-[0_0_20px_rgba(176,38,255,0.8)]" />
            )}
            <div className={`flex h-10 w-10 items-center justify-center rounded-full transition-all duration-300 ${
              isActive ? 'bg-gradient-to-br from-purple-500/25 to-purple-500/5 shadow-[0_0_20px_-5px_rgba(176,38,255,0.4)]' : 'group-hover:bg-white/5'
            }`}>
              <Icon
                className={`h-5 w-5 transition-colors duration-300 ${
                  isActive ? 'text-purple-300' : 'text-white/60 group-hover:text-white/80'
                }`}
              />
            </div>
            <span
              className={`text-[10px] font-medium transition-colors duration-300 ${
                isActive ? 'text-purple-300' : 'text-white/55 group-hover:text-white/75'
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
