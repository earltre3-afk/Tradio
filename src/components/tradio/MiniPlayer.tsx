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
    <div className={`px-3 pb-2 ${className}`}>
      <button
        onClick={onOpen}
        className="group relative flex w-full items-center gap-3 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] p-2.5 pr-3 backdrop-blur-xl"
      >
        <img src={display.art} alt="" className="h-11 w-11 rounded-lg object-cover" />
        <div className="min-w-0 flex-1 text-left">
          <div className="truncate text-sm font-semibold text-white">{display.title}</div>
          <div className="truncate text-[11px] text-white/60">
            {display.artist}
            {currentTrack?.station ? ` • ${currentTrack.station}` : ''}
          </div>
        </div>
        <EqIcon className={`h-5 w-5 ${isPlaying ? 'opacity-100' : 'opacity-40'}`} />
        <span
          role="button"
          onClick={handlePlay}
          className="ml-1 flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-fuchsia-500 to-purple-600 text-white shadow-[0_0_20px_-5px_rgba(176,38,255,0.7)]"
        >
          {isPlaying ? <Pause className="h-4 w-4 fill-white" /> : <Play className="h-4 w-4 fill-white" />}
        </span>
        {/* live progress strip */}
        <span
          className="absolute bottom-0 left-0 h-[2px] bg-gradient-to-r from-fuchsia-400 to-purple-500"
          style={{ width: `${pct}%` }}
        />
      </button>
    </div>
  );
};

export default MiniPlayer;
