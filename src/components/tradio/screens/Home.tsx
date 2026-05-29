import React from 'react';
import { Search as SearchIcon, Sparkles, TrendingUp, Play } from 'lucide-react';
import { TopBar, GlassCard, PrimaryButton, SectionHeader, VerifiedBadge, PlayCircle, Waveform } from '../ui';
import { IMG, FEATURED_STATIONS, ARTIST_STATIONS, INSTANT_RELEASES, TRENDING, TRACKS } from '../data';
import { usePlayer, type Track } from '@/contexts/PlayerContext';

interface Props {
  onOpenPlayer: () => void;
  onOpenArtist: () => void;
  onOpenBuild: () => void;
}

export const HomeScreen: React.FC<Props> = ({ onOpenPlayer, onOpenArtist, onOpenBuild }) => {
  const { play, playQueue, currentTrack, isPlaying } = usePlayer();

  const playStation = (track: Track, queue?: Track[]) => {
    if (queue) playQueue([track, ...queue]);
    else play(track);
    onOpenPlayer();
  };

  return (
    <div className="space-y-10 pb-4 lg:space-y-12">
      <TopBar />

      {/* Greeting */}
      <div className="px-4 sm:px-6 lg:px-10">
        <div className="flex items-center gap-2">
          <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">Good evening, Jordan</h1>
          <Waveform className="h-5 w-8" bars={6} />
        </div>
        <p className="mt-1 text-sm text-white/60">Music that understands you.</p>
      </div>

      {/* Search */}
      <div className="px-4 sm:px-6 lg:px-10">
        <div className="flex items-center gap-2 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 backdrop-blur-xl">
          <SearchIcon className="h-5 w-5 text-white/50" />
          <input
            placeholder="Search artists, stations, moods..."
            className="flex-1 bg-transparent text-sm text-white placeholder:text-white/40 focus:outline-none"
          />
          <button className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-fuchsia-500 to-purple-600">
            <Waveform className="h-4 w-4" bars={4} color="from-white to-white" />
          </button>
        </div>
      </div>

      {/* AI Radio Hero */}
      <div className="px-4 sm:px-6 lg:px-10">
        <GlassCard glow className="overflow-hidden">
          <div className="relative">
            <img src={IMG.aiSphere} alt="" className="absolute right-0 top-0 h-full w-1/2 object-cover opacity-90" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
            <div className="relative p-5">
              <span className="inline-flex items-center gap-1 rounded-full border border-purple-400/40 bg-purple-500/15 px-2.5 py-1 text-[11px] font-semibold text-purple-200">
                <Sparkles className="h-3 w-3" /> AI RADIO
              </span>
              <h2 className="mt-4 text-2xl font-bold tracking-tight text-white">AI Radio For You</h2>
              <p className="mt-2 max-w-[60%] text-sm leading-snug text-white/70">
                Continuously listening. Always perfect. Tradio mixes what you love with what you'll love next.
              </p>
              <PrimaryButton
                onClick={() =>
                  playStation(TRACKS.aiRadio, [
                    TRACKS.midnightVelvet,
                    TRACKS.fallingForYou,
                    TRACKS.cityLights,
                  ])
                }
                className="mt-5"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/20">
                  <Play className="h-3.5 w-3.5 fill-white" />
                </span>
                Play Your Station
              </PrimaryButton>
              <div className="mt-4 flex justify-end">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-purple-300">
                  <Waveform className="h-3 w-4" bars={5} color="from-purple-300 to-purple-300" />
                  LIVE MIX
                </span>
              </div>
            </div>
          </div>
        </GlassCard>
      </div>

      {/* Featured stations */}
      <div>
        <SectionHeader title="Featured Stations" onSeeAll={() => {}} />
        <div className="flex gap-3 overflow-x-auto px-4 pb-1 sm:px-6 lg:px-10 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {FEATURED_STATIONS.map((s) => {
            const playingThis = currentTrack?.id === s.track.id && isPlaying;
            return (
              <button
                key={s.id}
                onClick={() => playStation(s.track)}
                className="group w-[160px] shrink-0 text-left"
              >
                <div className="relative aspect-square overflow-hidden rounded-2xl border border-white/10">
                  <img src={s.img} alt={s.title} className="h-full w-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                  <span className="absolute bottom-2 right-2"><PlayCircle size={36} /></span>
                  <Waveform className={`absolute bottom-2 left-2 h-3 w-12 ${playingThis ? 'opacity-100' : 'opacity-50'}`} bars={10} />
                </div>
                <div className="mt-2 truncate text-sm font-semibold text-white">{s.title}</div>
                <div className="truncate text-[11px] text-white/55">{s.tags}</div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Artist-Owned Stations */}
      <div>
        <SectionHeader title="Artist-Owned Stations" onSeeAll={() => {}} />
        <div className="flex gap-3 overflow-x-auto px-4 pb-1 sm:px-6 lg:px-10 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {ARTIST_STATIONS.map((a) => (
            <GlassCard key={a.id} className="flex w-[210px] shrink-0 items-center gap-3 p-2.5 pr-3">
              <img src={a.img} alt={a.name} className="h-12 w-12 rounded-full border border-purple-400/40 object-cover" />
              <div className="min-w-0 flex-1">
                <button onClick={onOpenArtist} className="flex items-center gap-1 truncate text-left text-sm font-semibold text-white">
                  {a.name} {a.verified && <VerifiedBadge />}
                </button>
                <div className="text-[11px] text-white/55">Station</div>
              </div>
              <PlayCircle size={32} onClick={() => playStation(a.track)} />
            </GlassCard>
          ))}
        </div>
      </div>

      {/* Instant Releases */}
      <div>
        <SectionHeader title="Instant Releases" onSeeAll={() => {}} />
        <div className="flex gap-3 overflow-x-auto px-4 pb-1 sm:px-6 lg:px-10 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {INSTANT_RELEASES.map((r) => (
            <GlassCard key={r.id} className="flex w-[270px] shrink-0 items-center gap-3 p-2.5">
              <img src={r.img} alt={r.title} className="h-14 w-14 rounded-lg object-cover" />
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2 text-sm font-semibold text-white">
                  {r.title}
                  <span className="rounded bg-cyan-400/15 px-1.5 py-0.5 text-[9px] font-bold tracking-wider text-cyan-300">
                    NEW
                  </span>
                </div>
                <div className="truncate text-[11px] text-white/55">{r.artist}</div>
                <div className="mt-1 flex items-center gap-2">
                  <Waveform className="h-2.5 w-16" bars={14} />
                  <span className="text-[10px] text-white/40">Released {r.released}</span>
                </div>
              </div>
              <PlayCircle size={32} onClick={() => playStation(r.track)} />
            </GlassCard>
          ))}
        </div>
      </div>

      {/* Trending Now */}
      <div className="animate-fade-in">
        <SectionHeader title="Trending Now" onSeeAll={() => {}} />
        <div className="flex gap-4 overflow-x-auto px-4 pb-2 sm:px-6 lg:px-8 xl:px-12 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {TRENDING.map((t) => (
            <GlassCard key={t.rank} className="flex w-[270px] shrink-0 items-center gap-4 p-4 hover:shadow-premium-lg transition-all duration-300 group">
              <span className="text-3xl font-black text-purple-300/80 group-hover:text-purple-300 transition-colors">{t.rank}</span>
              <img src={t.img} alt={t.title} className="h-13 w-13 rounded-2xl object-cover shadow-[0_0_15px_-5px_rgba(176,38,255,0.2)] group-hover:shadow-[0_0_25px_-2px_rgba(176,38,255,0.4)] transition-all duration-300" />
              <div className="min-w-0 flex-1">
                <div className="truncate text-sm font-semibold text-white">{t.title}</div>
                <div className="truncate text-[11px] text-white/55">{t.artist}</div>
                <div className="mt-1.5 flex items-center gap-1.5 text-[10px] text-emerald-400">
                  <TrendingUp className="h-3.5 w-3.5" /> {t.delta}
                </div>
              </div>
              <PlayCircle size={40} onClick={() => playStation(t.track)} gradient />
            </GlassCard>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HomeScreen;
