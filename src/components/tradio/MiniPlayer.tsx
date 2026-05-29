import React from 'react';
import { Play, Pause } from 'lucide-react';
import { IMG, TRACKS } from './data';
import { EqIcon } from './ui';
import { usePlayer } from '@/contexts/PlayerContext';

interface Props {
  onOpen?: () => void;
  className?: string;
}

export const MiniPlayer: React.FC<Props> = ({ onOpen, className = '' }) => {
  const { currentTrack, isPlaying, toggle, currentTime, duration, play } = usePlayer();

  // Fallback display when nothing is playing yet (so the shell never looks empty)
  const display = currentTrack ?? {
    id: 'fallback',
    title: 'Midnight Velvet',
    artist: 'Trey Trizzy • Live Mix',
    art: IMG.treyTrizzy,
  };

  const pct = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  const handlePlay = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!currentTrack) {
      play(TRACKS.midnightVelvet);
    } else {
      toggle();
    }
  };

  return (
    <div className={`px-4 pb-3 ${className}`}>
      <button
        onClick={onOpen}
        className="group relative flex w-full items-center gap-3 overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-r from-white/[0.06] via-white/[0.02] to-white/[0.01] p-3.5 pr-4 backdrop-blur-xl shadow-premium hover:shadow-premium-lg hover:border-white/15 transition-all duration-300 sm:gap-4"
      >
        <img src={display.art} alt="" className="h-12 w-12 rounded-lg object-cover shadow-[0_0_20px_-5px_rgba(176,38,255,0.3)] group-hover:shadow-[0_0_30px_-2px_rgba(176,38,255,0.5)] transition-all duration-300" />
        <div className="min-w-0 flex-1 text-left">
          <div className="truncate text-sm font-semibold text-white">{display.title}</div>
          <div className="truncate text-[11px] text-white/65">
            {display.artist}
            {currentTrack?.station ? ` • ${currentTrack.station}` : ''}
          </div>
        </div>
        <EqIcon className={`hidden h-5 w-5 transition-all duration-300 sm:flex ${isPlaying ? 'opacity-100' : 'opacity-50'}`} />
        <span
          role="button"
          onClick={handlePlay}
          className="ml-2 flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-fuchsia-500 via-purple-500 to-cyan-400 text-white shadow-[0_0_30px_-5px_rgba(176,38,255,0.7)] hover:shadow-[0_0_50px_-2px_rgba(176,38,255,0.8)] transition-all duration-300 hover:scale-105 active:scale-95"
        >
          {isPlaying ? <Pause className="h-4 w-4 fill-white" /> : <Play className="h-4 w-4 fill-white" />}
        </span>
        {/* live progress strip */}
        <span
          className="absolute bottom-0 left-0 h-[3px] bg-gradient-to-r from-fuchsia-400 via-purple-500 to-cyan-400 transition-all duration-500"
          style={{ width: `${pct}%` }}
        />
      </button>
    </div>
  );
};

export default MiniPlayer;
