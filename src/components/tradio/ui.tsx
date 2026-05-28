import React from 'react';
import { Sparkles, Bell, ChevronRight, Play, Pause, MoreHorizontal, Check } from 'lucide-react';
import { IMG } from './data';

// ─── TRADIO LOGO ─────────────────────────────────────────
export const TradioLogo: React.FC<{ size?: 'sm' | 'md' }> = ({ size = 'md' }) => (
  <div className={`font-black tracking-[0.18em] ${size === 'sm' ? 'text-lg' : 'text-2xl'}`}>
    <span className="bg-gradient-to-r from-fuchsia-400 via-purple-400 to-cyan-300 bg-clip-text text-transparent">
      TRA
    </span>
    <span className="bg-gradient-to-r from-purple-400 to-cyan-300 bg-clip-text text-transparent">
      D
    </span>
    <span className="bg-gradient-to-r from-purple-400 to-cyan-300 bg-clip-text text-transparent">
      IO
    </span>
  </div>
);

// ─── GLASS CARD ──────────────────────────────────────────
export const GlassCard: React.FC<React.HTMLAttributes<HTMLDivElement> & { glow?: boolean }> = ({
  className = '',
  glow = false,
  children,
  ...rest
}) => (
  <div
    className={`relative rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-xl ${
      glow ? 'shadow-[0_0_40px_-10px_rgba(176,38,255,0.4)]' : ''
    } ${className}`}
    {...rest}
  >
    {children}
  </div>
);

// ─── BUTTONS ─────────────────────────────────────────────
export const PrimaryButton: React.FC<React.ButtonHTMLAttributes<HTMLButtonElement>> = ({
  className = '',
  children,
  ...rest
}) => (
  <button
    className={`relative inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-fuchsia-500 via-purple-500 to-cyan-400 px-5 py-3 text-sm font-semibold text-white shadow-[0_8px_30px_-6px_rgba(176,38,255,0.6)] transition active:scale-[0.98] hover:brightness-110 ${className}`}
    {...rest}
  >
    {children}
  </button>
);

export const SecondaryButton: React.FC<React.ButtonHTMLAttributes<HTMLButtonElement>> = ({
  className = '',
  children,
  ...rest
}) => (
  <button
    className={`inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-medium text-white/90 backdrop-blur-md transition hover:bg-white/10 active:scale-[0.98] ${className}`}
    {...rest}
  >
    {children}
  </button>
);

export const IconButton: React.FC<
  React.ButtonHTMLAttributes<HTMLButtonElement> & { active?: boolean }
> = ({ className = '', active, children, ...rest }) => (
  <button
    className={`inline-flex h-11 w-11 items-center justify-center rounded-full border ${
      active
        ? 'border-purple-400/60 bg-purple-500/20 text-purple-200'
        : 'border-white/10 bg-white/5 text-white/80'
    } backdrop-blur-md transition hover:bg-white/10 active:scale-95 ${className}`}
    {...rest}
  >
    {children}
  </button>
);

// ─── AI PILL ─────────────────────────────────────────────
export const AIPill: React.FC<{ label?: string; onClick?: () => void }> = ({ label = 'AI', onClick }) => (
  <button
    onClick={onClick}
    className="inline-flex items-center gap-1.5 rounded-full border border-purple-400/40 bg-purple-500/10 px-3 py-2 text-sm font-medium text-white backdrop-blur-md transition hover:bg-purple-500/20"
  >
    <Sparkles className="h-3.5 w-3.5 text-purple-300" />
    {label}
  </button>
);

// ─── CHIP / PILL ─────────────────────────────────────────
export const Chip: React.FC<{
  label: string;
  selected?: boolean;
  onClick?: () => void;
  icon?: React.ReactNode;
}> = ({ label, selected, onClick, icon }) => (
  <button
    onClick={onClick}
    className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3.5 py-2 text-sm transition ${
      selected
        ? 'border-purple-400/60 bg-purple-500/20 text-white shadow-[0_0_20px_-5px_rgba(176,38,255,0.6)]'
        : 'border-white/10 bg-white/[0.04] text-white/70 hover:bg-white/10'
    }`}
  >
    {icon}
    {label}
  </button>
);

// ─── HEADER ──────────────────────────────────────────────
export const TopBar: React.FC<{ showBack?: boolean; onBack?: () => void; centerLogo?: boolean }> = ({
  showBack,
  onBack,
  centerLogo,
}) => (
  <div className="flex items-center justify-between px-5 pt-6 pb-4">
    {showBack ? (
      <button
        onClick={onBack}
        className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white backdrop-blur-md"
        aria-label="Back"
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2}>
          <path d="M15 18l-6-6 6-6" />
        </svg>
      </button>
    ) : (
      <TradioLogo />
    )}
    {centerLogo && <TradioLogo size="sm" />}
    <div className="flex items-center gap-2.5">
      <AIPill />
      <img
        src={IMG.jordan}
        alt="profile"
        className="h-10 w-10 rounded-full border border-white/20 object-cover ring-2 ring-purple-500/30"
      />
    </div>
  </div>
);

// ─── WAVEFORM ────────────────────────────────────────────
export const Waveform: React.FC<{ className?: string; bars?: number; color?: string }> = ({
  className = '',
  bars = 28,
  color = 'from-fuchsia-400 to-purple-500',
}) => (
  <div className={`flex items-end gap-[2px] ${className}`}>
    {Array.from({ length: bars }).map((_, i) => {
      const h = 20 + Math.abs(Math.sin(i * 0.7)) * 80;
      return (
        <div
          key={i}
          className={`w-[2px] rounded-full bg-gradient-to-t ${color}`}
          style={{ height: `${h}%`, opacity: 0.4 + (i / bars) * 0.6 }}
        />
      );
    })}
  </div>
);

// ─── SECTION HEADER ──────────────────────────────────────
export const SectionHeader: React.FC<{ title: string; onSeeAll?: () => void }> = ({
  title,
  onSeeAll,
}) => (
  <div className="mb-4 flex items-center justify-between px-6 lg:mb-5 lg:px-10">
    <h3 className="text-lg font-semibold tracking-tight text-white">{title}</h3>
    {onSeeAll && (
      <button onClick={onSeeAll} className="flex items-center gap-1 text-sm text-purple-300 hover:text-purple-200">
        See All <ChevronRight className="h-4 w-4" />
      </button>
    )}
  </div>
);

// ─── VERIFIED BADGE ──────────────────────────────────────
export const VerifiedBadge: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 24 24" className={`h-4 w-4 text-purple-400 ${className}`} fill="currentColor">
    <path d="M12 2l2.39 2.39 3.39-.39.61 3.39L21 9l-1.61 3 1.61 3-2.61 1.61-.61 3.39-3.39-.39L12 22l-2.39-2.39-3.39.39-.61-3.39L3 15l1.61-3L3 9l2.61-1.61.61-3.39 3.39.39L12 2z" />
    <path d="M9.5 12l2 2 3.5-4" stroke="#0A0A0F" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

// ─── PLAY BUTTON CIRCLE ─────────────────────────────────
export const PlayCircle: React.FC<{ size?: number; onClick?: () => void; gradient?: boolean }> = ({
  size = 44,
  onClick,
  gradient,
}) => (
  <button
    onClick={onClick}
    style={{ width: size, height: size }}
    className={`flex items-center justify-center rounded-full ${
      gradient
        ? 'bg-gradient-to-br from-fuchsia-500 to-purple-600 shadow-[0_0_30px_-5px_rgba(176,38,255,0.7)]'
        : 'border border-white/15 bg-white/5 backdrop-blur-md'
    } text-white transition hover:scale-105 active:scale-95`}
  >
    <Play className="h-1/2 w-1/2 fill-white" />
  </button>
);

// ─── TOGGLE ──────────────────────────────────────────────
export const Toggle: React.FC<{ on: boolean; onChange: (v: boolean) => void }> = ({ on, onChange }) => (
  <button
    onClick={() => onChange(!on)}
    className={`relative h-7 w-12 rounded-full transition ${
      on ? 'bg-gradient-to-r from-fuchsia-500 to-purple-500' : 'bg-white/10'
    }`}
  >
    <span
      className={`absolute top-0.5 h-6 w-6 rounded-full bg-white shadow-md transition ${
        on ? 'left-[22px]' : 'left-0.5'
      }`}
    />
  </button>
);

// ─── EQ ICON ─────────────────────────────────────────────
export const EqIcon: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`flex items-end gap-[2px] ${className}`}>
    {[40, 80, 50, 90, 30, 70].map((h, i) => (
      <span
        key={i}
        className="w-[2px] rounded-full bg-purple-400"
        style={{ height: `${h}%` }}
      />
    ))}
  </div>
);
