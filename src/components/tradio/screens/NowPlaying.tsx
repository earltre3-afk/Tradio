import React from 'react';
import { ChevronDown, Heart, Shuffle, SkipBack, SkipForward, Pause, Play, Cast, Share2, ListMusic, Sparkles, Menu, Loader2 } from 'lucide-react';
import { GlassCard, IconButton, Waveform, VerifiedBadge, TradioLogo } from '../ui';
import { IMG, TRACKS } from '../data';
import { usePlayer, formatTime, type Track } from '@/contexts/PlayerContext';

const UP_NEXT_FALLBACK: Array<Track & { dur?: string }> = [
  { ...TRACKS.cityLights, dur: '3:12' },
  { ...TRACKS.fallingForYou, dur: '2:58' },
  { ...TRACKS.sixAmThoughts, dur: '3:36' },
];

export const NowPlayingScreen: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const {
    currentTrack,
    queue,
    isPlaying,
    isBuffering,
    currentTime,
    duration,
    liked,
    toggle,
    next,
    prev,
    seekPct,
    toggleLike,
    play,
  } = usePlayer();

  const display = currentTrack ?? TRACKS.midnightVelvet;
  const isLiked = liked.has(display.id);
  const pct = duration > 0 ? (currentTime / duration) * 100 : 0;

  const upNextList = queue.length > 0 ? queue.slice(0, 3) : UP_NEXT_FALLBACK;

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const p = ((e.clientX - rect.left) / rect.width) * 100;
    if (!currentTrack) play(display);
    seekPct(Math.max(0, Math.min(100, p)));
  };

  return (
    <div className="space-y-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] lg:space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between px-4 pt-[max(1.5rem,env(safe-area-inset-top))] sm:px-6 lg:px-10">
        <button onClick={onClose} className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white">
          <ChevronDown className="h-5 w-5" />
        </button>
        <TradioLogo size="sm" />
        <div className="flex items-center gap-2">
          <button className="inline-flex items-center gap-1.5 rounded-full border border-purple-400/40 bg-purple-500/10 px-3 py-2 text-sm font-medium text-white">
            <Sparkles className="h-3.5 w-3.5 text-purple-300" /> AI
          </button>
          <img src={IMG.jordan} className="h-10 w-10 rounded-full border border-white/20 object-cover" alt="" />
        </div>
      </div>

      <div className="px-4 sm:px-6 lg:px-10">
        <GlassCard className="overflow-hidden">
          <div className="relative aspect-[4/5] w-full">
            <img src={display.art} alt="" className="h-full w-full object-cover" />
            <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black to-transparent" />
            <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full border border-purple-400/50 bg-black/30 px-2.5 py-1 text-[10px] font-bold text-purple-200 backdrop-blur-md">
              <Waveform className="h-3 w-3" bars={4} color="from-purple-300 to-purple-300" /> LIVE MIX
            </span>
            <button
              onClick={() => toggleLike(display.id)}
              className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full border border-white/15 bg-black/30 px-3 py-1 text-xs text-white backdrop-blur-md"
            >
              <Heart className={`h-3.5 w-3.5 ${isLiked ? 'fill-pink-400 text-pink-400' : ''}`} /> 24K
            </button>
            <div className="absolute inset-x-0 bottom-0 p-4">
              <h2 className="text-2xl font-bold text-white">{display.title}</h2>
              <div className="text-sm text-white/70">{display.artist}</div>
              <div className="mt-1 flex items-center gap-2 text-sm">
                <span className="font-bold text-fuchsia-400">LIVE</span>
                <span className="text-white/40">•</span>
                <span className="text-white/80">{display.station ?? 'Tradio'}</span>
              </div>
            </div>
          </div>

          {/* Progress */}
          <div className="px-4 pt-4">
            <div className="flex items-center gap-3">
              <span className="text-[11px] tabular-nums text-white/60">{formatTime(currentTime)}</span>
              <div
                className="relative flex h-5 flex-1 cursor-pointer items-center"
                onClick={handleSeek}
                role="slider"
                aria-label="Seek"
              >
                <div className="absolute inset-x-0 h-[3px] rounded-full bg-white/10" />
                <div
                  className="absolute left-0 h-[3px] rounded-full bg-gradient-to-r from-fuchsia-400 to-purple-500 transition-[width] duration-150"
                  style={{ width: `${pct}%` }}
                />
                <div
                  className="absolute h-3 w-3 -translate-x-1/2 rounded-full bg-white shadow-[0_0_10px_rgba(255,255,255,0.8)]"
                  style={{ left: `${pct}%` }}
                />
                <Waveform
                  className="pointer-events-none absolute right-0 h-4 opacity-60"
                  bars={32}
                  color="from-purple-400 to-fuchsia-300"
                />
              </div>
              <span className="text-[11px] tabular-nums text-white/60">{formatTime(duration)}</span>
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-between px-6 py-5">
            <button className="text-purple-300"><Shuffle className="h-5 w-5" /></button>
            <IconButton onClick={prev}><SkipBack className="h-5 w-5 fill-white" /></IconButton>
            <button
              onClick={() => (currentTrack ? toggle() : play(display))}
              className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-fuchsia-500 to-purple-600 text-white shadow-[0_0_40px_-5px_rgba(176,38,255,0.8)]"
              aria-label={isPlaying ? 'Pause' : 'Play'}
            >
              {isBuffering ? (
                <Loader2 className="h-7 w-7 animate-spin" />
              ) : isPlaying ? (
                <Pause className="h-7 w-7 fill-white" />
              ) : (
                <Play className="h-7 w-7 fill-white" />
              )}
            </button>
            <IconButton onClick={next}><SkipForward className="h-5 w-5 fill-white" /></IconButton>
            <button onClick={() => toggleLike(display.id)} className={isLiked ? 'text-pink-400' : 'text-white/60'}>
              <Heart className={`h-6 w-6 ${isLiked ? 'fill-pink-400' : ''}`} />
            </button>
          </div>

          {/* Quick actions */}
          <div className="mx-3 mb-3 grid grid-cols-4 gap-1 rounded-2xl border border-white/10 bg-white/[0.03] p-2 text-[11px]">
            {[
              { icon: <ListMusic className="h-4 w-4 text-purple-300" />, label: 'Lyrics' },
              { icon: <Menu className="h-4 w-4 text-white/70" />, label: 'Queue' },
              { icon: <Cast className="h-4 w-4 text-white/70" />, label: 'Cast' },
              { icon: <Share2 className="h-4 w-4 text-white/70" />, label: 'Share' },
            ].map((q) => (
              <button key={q.label} className="flex items-center justify-center gap-1.5 rounded-xl py-2 text-white/80 hover:bg-white/5">
                {q.icon} {q.label}
              </button>
            ))}
          </div>
        </GlassCard>
      </div>

      <div className="grid grid-cols-1 gap-3 px-4 sm:grid-cols-2 sm:px-6 lg:px-10">
        {/* Up Next */}
        <GlassCard className="p-3">
          <div className="mb-2 flex items-center justify-between">
            <div className="text-sm font-semibold text-white">Up Next</div>
            <button className="text-[11px] text-purple-300">See All</button>
          </div>
          <div className="space-y-2">
            {upNextList.map((u) => (
              <button
                key={u.id}
                onClick={() => play(u)}
                className="flex w-full items-center gap-2 text-left"
              >
                <img src={u.art} className="h-9 w-9 rounded-md object-cover" alt="" />
                <div className="min-w-0 flex-1">
                  <div className="truncate text-xs font-semibold text-white">{u.title}</div>
                  <div className="truncate text-[10px] text-white/55">{u.artist}</div>
                </div>
                <span className="text-[10px] text-white/45">{u.dur ?? ''}</span>
                <Menu className="h-4 w-4 text-white/40" />
              </button>
            ))}
          </div>
        </GlassCard>

        {/* Vibe Guide */}
        <GlassCard className="p-3">
          <div className="mb-1 flex items-center justify-between">
            <div className="flex items-center gap-1 text-sm font-semibold text-white">
              <VerifiedBadge /> Vibe Guide
            </div>
            <span className="inline-flex items-center gap-1 rounded-full border border-purple-400/40 bg-purple-500/10 px-2 py-0.5 text-[10px] text-purple-200">
              <Sparkles className="h-3 w-3" /> AI
            </span>
          </div>
          <p className="text-[11px] leading-relaxed text-white/75">
            This track fits <span className="text-fuchsia-300">{display.station ?? 'your station'}</span> because of its dreamy synths, midnight energy, and emotional depth. You've been vibing with late-night anthems about love, longing, and letting go.
          </p>
        </GlassCard>
      </div>
    </div>
  );
};

export default NowPlayingScreen;
