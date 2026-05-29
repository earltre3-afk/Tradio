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
    className={`relative rounded-3xl border border-white/8 bg-gradient-to-br from-white/[0.06] via-white/[0.02] to-white/[0.01] backdrop-blur-2xl shadow-premium transition-smooth hover:shadow-premium-lg hover:border-white/12 ${
      glow ? 'shadow-[0_0_50px_-10px_rgba(176,38,255,0.5)] hover:shadow-[0_0_70px_-5px_rgba(176,38,255,0.6)]' : ''
    } ${className}`}
    {...rest}
  >
    <div className="absolute inset-0 rounded-3xl overflow-hidden pointer-events-none">
      <div className="absolute inset-0 bg-gradient-to-tr from-purple-500/0 via-transparent to-cyan-500/0 opacity-0 group-hover:opacity-20 transition-opacity" />
    </div>
    <div className="relative">{children}</div>
  </div>
);

// ─── BUTTONS ─────────────────────────────────────────────
export const PrimaryButton: React.FC<React.ButtonHTMLAttributes<HTMLButtonElement>> = ({
  className = '',
  children,
  ...rest
}) => (
  <button
    className={`relative inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-fuchsia-500 via-purple-500 to-cyan-400 px-6 py-3.5 text-sm font-semibold text-white shadow-[0_20px_50px_-10px_rgba(176,38,255,0.7)] transition-all duration-300 active:scale-95 hover:shadow-[0_30px_70px_-10px_rgba(176,38,255,0.8)] hover:brightness-125 group overflow-hidden ${className}`}
    {...rest}
  >
    <span className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity" style={{background: 'radial-gradient(circle at 30% 30%, rgba(255,255,255,0.3), transparent)'}} />
    <span className="relative flex items-center justify-center gap-2">{children}</span>
  </button>
);

export const SecondaryButton: React.FC<React.ButtonHTMLAttributes<HTMLButtonElement>> = ({
  className = '',
  children,
  ...rest
}) => (
  <button
    className={`inline-flex items-center justify-center gap-2 rounded-full border border-white/12 bg-gradient-to-br from-white/8 to-white/3 px-5 py-3 text-sm font-medium text-white backdrop-blur-xl transition-all duration-300 hover:border-white/20 hover:bg-gradient-to-br hover:from-white/12 hover:to-white/6 hover:shadow-[0_10px_30px_-10px_rgba(255,255,255,0.1)] active:scale-95 ${className}`}
    {...rest}
  >
    {children}
  </button>
);

export const IconButton: React.FC<
  React.ButtonHTMLAttributes<HTMLButtonElement> & { active?: boolean }
> = ({ className = '', active, children, ...rest }) => (
  <button
    className={`inline-flex h-12 w-12 items-center justify-center rounded-full border transition-all duration-300 backdrop-blur-lg ${
      active
        ? 'border-purple-400/50 bg-gradient-to-br from-purple-500/25 to-purple-500/10 text-purple-200 shadow-[0_0_20px_-5px_rgba(176,38,255,0.4)]'
        : 'border-white/12 bg-gradient-to-br from-white/10 to-white/3 text-white/80 hover:border-white/20 hover:bg-gradient-to-br hover:from-white/15 hover:to-white/5'
    } active:scale-95 ${className}`}
    {...rest}
  >
    {children}
  </button>
);

// ─── AI PILL ─────────────────────────────────────────────
export const AIPill: React.FC<{ label?: string; onClick?: () => void }> = ({ label = 'AI', onClick }) => (
  <button
    onClick={onClick}
    className="inline-flex items-center gap-1.5 rounded-full border border-purple-400/30 bg-gradient-to-r from-purple-500/15 to-purple-500/5 px-4 py-2.5 text-sm font-medium text-purple-200 backdrop-blur-xl transition-all duration-300 hover:border-purple-400/50 hover:bg-gradient-to-r hover:from-purple-500/25 hover:to-purple-500/10 hover:shadow-[0_0_20px_-5px_rgba(176,38,255,0.3)]"
  >
    <Sparkles className="h-4 w-4 text-purple-300 animate-pulse" />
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
    className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-4 py-2.5 text-sm font-medium transition-all duration-300 ${
      selected
        ? 'border-purple-400/50 bg-gradient-to-r from-purple-500/25 to-purple-500/10 text-white shadow-[0_0_30px_-8px_rgba(176,38,255,0.5)]'
        : 'border-white/10 bg-gradient-to-br from-white/8 to-white/2 text-white/75 hover:border-white/15 hover:bg-gradient-to-br hover:from-white/12 hover:to-white/5'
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
  <div className="flex items-center justify-between px-4 pt-[max(2rem,env(safe-area-inset-top))] pb-6 animate-fade-in sm:px-6 lg:px-10">
    {showBack ? (
      <button
        onClick={onBack}
        className="flex h-12 w-12 items-center justify-center rounded-full border border-white/12 bg-gradient-to-br from-white/10 to-white/3 text-white backdrop-blur-lg hover:border-white/20 transition-all duration-300"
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
    <div className="flex items-center gap-3">
      <AIPill />
      <img
        src={IMG.jordan}
        alt="profile"
        className="h-11 w-11 rounded-full border border-white/30 object-cover ring-2 ring-purple-500/40 shadow-[0_0_20px_-5px_rgba(176,38,255,0.3)]"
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
  <div className="mb-4 flex items-center justify-between px-4 sm:px-6 lg:px-10">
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
  size = 48,
  onClick,
  gradient,
}) => (
  <button
    onClick={onClick}
    style={{ width: size, height: size }}
    className={`flex items-center justify-center rounded-full transition-all duration-300 ${
      gradient
        ? 'bg-gradient-to-br from-fuchsia-500 via-purple-500 to-cyan-400 shadow-[0_0_40px_-5px_rgba(176,38,255,0.8)] hover:shadow-[0_0_60px_0px_rgba(176,38,255,0.9)]'
        : 'border border-white/15 bg-gradient-to-br from-white/10 to-white/3 backdrop-blur-lg hover:border-white/25 hover:bg-gradient-to-br hover:from-white/15 hover:to-white/5'
    } text-white hover:scale-110 active:scale-95 group`}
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
