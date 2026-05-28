import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';

export interface Track {
  id: string;
  title: string;
  artist: string;
  art: string;
  station?: string;
  src: string;
  duration?: number; // optional pre-known duration
}

interface PlayerState {
  currentTrack: Track | null;
  queue: Track[];          // upcoming
  history: Track[];        // already played
  isPlaying: boolean;
  isBuffering: boolean;
  currentTime: number;
  duration: number;
  liked: Set<string>;
  volume: number;
}

interface PlayerActions {
  play: (track: Track, queue?: Track[]) => void;
  playQueue: (tracks: Track[], startIndex?: number) => void;
  toggle: () => void;
  pause: () => void;
  resume: () => void;
  next: () => void;
  prev: () => void;
  seek: (timeSec: number) => void;
  seekPct: (pct: number) => void;
  setVolume: (v: number) => void;
  toggleLike: (id: string) => void;
  enqueue: (track: Track) => void;
}

type PlayerCtx = PlayerState & PlayerActions;

const Ctx = createContext<PlayerCtx | null>(null);

export const PlayerProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  if (typeof window !== 'undefined' && !audioRef.current) {
    audioRef.current = new Audio();
    audioRef.current.preload = 'metadata';
  }

  const [currentTrack, setCurrentTrack] = useState<Track | null>(null);
  const [queue, setQueue] = useState<Track[]>([]);
  const [history, setHistory] = useState<Track[]>([]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isBuffering, setIsBuffering] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [liked, setLiked] = useState<Set<string>>(new Set());
  const [volume, setVolumeState] = useState(0.8);

  // Wire audio element events
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    const onTime = () => setCurrentTime(audio.currentTime || 0);
    const onLoaded = () => setDuration(audio.duration || 0);
    const onPlay = () => setIsPlaying(true);
    const onPause = () => setIsPlaying(false);
    const onWaiting = () => setIsBuffering(true);
    const onPlaying = () => setIsBuffering(false);
    const onEnd = () => {
      // play next from queue
      setQueue((q) => {
        if (q.length === 0) {
          setIsPlaying(false);
          return q;
        }
        const [nextTrack, ...rest] = q;
        setHistory((h) => (currentTrack ? [currentTrack, ...h].slice(0, 50) : h));
        playInternal(nextTrack);
        return rest;
      });
    };

    audio.addEventListener('timeupdate', onTime);
    audio.addEventListener('loadedmetadata', onLoaded);
    audio.addEventListener('play', onPlay);
    audio.addEventListener('pause', onPause);
    audio.addEventListener('waiting', onWaiting);
    audio.addEventListener('playing', onPlaying);
    audio.addEventListener('ended', onEnd);
    audio.volume = volume;
    return () => {
      audio.removeEventListener('timeupdate', onTime);
      audio.removeEventListener('loadedmetadata', onLoaded);
      audio.removeEventListener('play', onPlay);
      audio.removeEventListener('pause', onPause);
      audio.removeEventListener('waiting', onWaiting);
      audio.removeEventListener('playing', onPlaying);
      audio.removeEventListener('ended', onEnd);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentTrack]);

  const playInternal = useCallback((track: Track) => {
    const audio = audioRef.current;
    if (!audio) return;
    setCurrentTrack(track);
    setCurrentTime(0);
    setDuration(track.duration || 0);
    audio.src = track.src;
    const playPromise = audio.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        // autoplay blocked / network — leave paused, user can press play
        setIsPlaying(false);
      });
    }
  }, []);

  const play = useCallback(
    (track: Track, newQueue?: Track[]) => {
      if (newQueue) setQueue(newQueue);
      if (currentTrack && currentTrack.id !== track.id) {
        setHistory((h) => [currentTrack, ...h].slice(0, 50));
      }
      playInternal(track);
    },
    [currentTrack, playInternal]
  );

  const playQueue = useCallback(
    (tracks: Track[], startIndex = 0) => {
      if (!tracks.length) return;
      const start = tracks[startIndex];
      const rest = tracks.slice(startIndex + 1);
      setQueue(rest);
      playInternal(start);
    },
    [playInternal]
  );

  const pause = useCallback(() => {
    audioRef.current?.pause();
  }, []);

  const resume = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (!currentTrack) return;
    const p = audio.play();
    if (p && typeof p.catch === 'function') p.catch(() => setIsPlaying(false));
  }, [currentTrack]);

  const toggle = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || !currentTrack) return;
    if (audio.paused) {
      const p = audio.play();
      if (p && typeof p.catch === 'function') p.catch(() => setIsPlaying(false));
    } else {
      audio.pause();
    }
  }, [currentTrack]);

  const next = useCallback(() => {
    setQueue((q) => {
      if (q.length === 0) return q;
      const [nextTrack, ...rest] = q;
      setHistory((h) => (currentTrack ? [currentTrack, ...h].slice(0, 50) : h));
      playInternal(nextTrack);
      return rest;
    });
  }, [currentTrack, playInternal]);

  const prev = useCallback(() => {
    const audio = audioRef.current;
    if (audio && audio.currentTime > 3) {
      audio.currentTime = 0;
      return;
    }
    setHistory((h) => {
      if (h.length === 0) {
        if (audio) audio.currentTime = 0;
        return h;
      }
      const [prevTrack, ...rest] = h;
      if (currentTrack) setQueue((q) => [currentTrack, ...q]);
      playInternal(prevTrack);
      return rest;
    });
  }, [currentTrack, playInternal]);

  const seek = useCallback((timeSec: number) => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.currentTime = Math.max(0, Math.min(timeSec, audio.duration || timeSec));
  }, []);

  const seekPct = useCallback(
    (pct: number) => {
      const audio = audioRef.current;
      if (!audio || !audio.duration) return;
      audio.currentTime = (pct / 100) * audio.duration;
    },
    []
  );

  const setVolume = useCallback((v: number) => {
    const audio = audioRef.current;
    setVolumeState(v);
    if (audio) audio.volume = v;
  }, []);

  const toggleLike = useCallback((id: string) => {
    setLiked((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  const enqueue = useCallback((track: Track) => {
    setQueue((q) => [...q, track]);
  }, []);

  const value: PlayerCtx = {
    currentTrack,
    queue,
    history,
    isPlaying,
    isBuffering,
    currentTime,
    duration,
    liked,
    volume,
    play,
    playQueue,
    toggle,
    pause,
    resume,
    next,
    prev,
    seek,
    seekPct,
    setVolume,
    toggleLike,
    enqueue,
  };

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
};

export const usePlayer = (): PlayerCtx => {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('usePlayer must be used within PlayerProvider');
  return ctx;
};

export const formatTime = (s: number) => {
  if (!isFinite(s) || s < 0) s = 0;
  const m = Math.floor(s / 60);
  const sec = Math.floor(s % 60);
  return `${m}:${sec.toString().padStart(2, '0')}`;
};
