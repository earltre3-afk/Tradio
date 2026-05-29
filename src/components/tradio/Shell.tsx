import React, { useState } from 'react';
import {
  BarChart3,
  CalendarDays,
  Home,
  Library,
  Plus,
  Radio,
  Search,
  Sparkles,
  UploadCloud,
  Users,
  X,
} from 'lucide-react';
import BottomNav, { TabKey } from './BottomNav';
import MiniPlayer from './MiniPlayer';
import HomeScreen from './screens/Home';
import BuildStationScreen from './screens/BuildStation';
import ArtistStationScreen from './screens/ArtistStation';
import InstantReleaseScreen from './screens/InstantRelease';
import SearchScreen from './screens/Search';
import NowPlayingScreen from './screens/NowPlaying';
import LibraryScreen from './screens/Library';
import StudioScreen from './screens/Studio';
import CommunityScreen from './screens/Community';
import ScheduleScreen from './screens/Schedule';
import { PlayerProvider } from '@/contexts/PlayerContext';
import { GlassCard, TradioLogo, Waveform } from './ui';


type View =
  | { kind: 'tab'; tab: TabKey }
  | { kind: 'artist' }
  | { kind: 'build' }
  | { kind: 'release' }
  | { kind: 'community' }
  | { kind: 'schedule' };

type ScreenKey =
  | 'home'
  | 'build'
  | 'artist'
  | 'release'
  | 'search'
  | 'library'
  | 'studio'
  | 'community'
  | 'schedule';

const PRIMARY_NAV: { key: TabKey; label: string; hint: string; Icon: React.FC<{ className?: string }> }[] = [
  { key: 'home', label: 'Home', hint: 'For You radio', Icon: Home },
  { key: 'stations', label: 'Stations', hint: 'Artist-owned channels', Icon: Radio },
  { key: 'search', label: 'Search', hint: 'Music, moods, creators', Icon: Search },
  { key: 'library', label: 'Library', hint: 'Saved stations', Icon: Library },
  { key: 'studio', label: 'Studio', hint: 'Artist control room', Icon: BarChart3 },
];

const SCREEN_LABELS: { key: ScreenKey; label: string; group: string }[] = [
  { key: 'home', label: 'Home', group: 'Listener' },
  { key: 'build', label: 'Build Station', group: 'AI' },
  { key: 'artist', label: 'Artist Station', group: 'Artist' },
  { key: 'release', label: 'Instant Release', group: 'Artist' },
  { key: 'search', label: 'Search', group: 'Discovery' },
  { key: 'library', label: 'Library', group: 'Listener' },
  { key: 'studio', label: 'Studio', group: 'Artist' },
  { key: 'community', label: 'Community', group: 'Fan' },
  { key: 'schedule', label: 'Live Schedule', group: 'Radio' },
];

const FEATURE_SHORTCUTS: { key: ScreenKey; label: string; sub: string; Icon: React.FC<{ className?: string }> }[] = [
  { key: 'build', label: 'Build Station', sub: 'Generate a mood-based radio lane', Icon: Sparkles },
  { key: 'release', label: 'Instant Release', sub: 'Drop directly into Tradio', Icon: UploadCloud },
  { key: 'community', label: 'Community', sub: 'Station rooms and fan reactions', Icon: Users },
  { key: 'schedule', label: 'Live Schedule', sub: 'Premieres and radio blocks', Icon: CalendarDays },
];

export const TradioShell: React.FC = () => {
  const [tab, setTab] = useState<TabKey>('home');
  const [view, setView] = useState<View>({ kind: 'tab', tab: 'home' });
  const [playerOpen, setPlayerOpen] = useState(false);
  const [navOpen, setNavOpen] = useState(false);

  const setScreen = (key: ScreenKey) => {
    const map: Record<ScreenKey, () => void> = {
      home: () => { setTab('home'); setView({ kind: 'tab', tab: 'home' }); },
      build: () => { setTab('stations'); setView({ kind: 'build' }); },
      artist: () => { setTab('stations'); setView({ kind: 'artist' }); },
      release: () => { setTab('studio'); setView({ kind: 'release' }); },
      search: () => { setTab('search'); setView({ kind: 'tab', tab: 'search' }); },
      library: () => { setTab('library'); setView({ kind: 'tab', tab: 'library' }); },
      studio: () => { setTab('studio'); setView({ kind: 'tab', tab: 'studio' }); },
      community: () => { setTab('stations'); setView({ kind: 'community' }); },
      schedule: () => { setTab('stations'); setView({ kind: 'schedule' }); },
    };

    map[key]();
    setNavOpen(false);
  };

  const handleTab = (t: TabKey) => {
    setTab(t);
    if (t === 'stations') setView({ kind: 'artist' });
    else setView({ kind: 'tab', tab: t });
  };

  const renderScreen = () => {
    if (view.kind === 'artist') return <ArtistStationScreen onBack={() => setScreen('home')} />;
    if (view.kind === 'build') return <BuildStationScreen />;
    if (view.kind === 'release') return <InstantReleaseScreen />;
    if (view.kind === 'community') return <CommunityScreen />;
    if (view.kind === 'schedule') return <ScheduleScreen />;
    switch (view.tab) {
      case 'home':
        return (
          <HomeScreen
            onOpenPlayer={() => setPlayerOpen(true)}
            onOpenArtist={() => setScreen('artist')}
            onOpenBuild={() => setScreen('build')}
          />
        );
      case 'stations':
        return <ArtistStationScreen onBack={() => setScreen('home')} />;
      case 'search':
        return <SearchScreen />;
      case 'library':
        return <LibraryScreen />;
      case 'studio':
        return <StudioScreen onOpenRelease={() => setScreen('release')} />;
    }
  };

  return (
    <PlayerProvider>
      <div className="min-h-dvh w-full overflow-x-hidden bg-gradient-to-br from-[#0A0A0F] via-[#10061a] to-[#0A0A0F] text-white">
        {/* Luxury ambient background with enhanced glows */}
        <div className="pointer-events-none fixed inset-0 overflow-hidden">
          <div className="absolute -left-40 top-0 h-[600px] w-[600px] rounded-full bg-purple-600/25 blur-[160px] opacity-70" />
          <div className="absolute -right-40 top-1/3 h-[550px] w-[550px] rounded-full bg-fuchsia-600/20 blur-[140px] opacity-70" />
          <div className="absolute bottom-0 left-1/2 h-[400px] w-[700px] -translate-x-1/2 rounded-full bg-cyan-500/15 blur-[160px] opacity-60" />
          <div className="absolute top-1/4 right-1/4 h-[300px] w-[300px] rounded-full bg-purple-500/10 blur-[150px]" />
        </div>

        {/* Desktop sidebar */}
        <aside className="fixed inset-y-0 left-0 z-40 hidden w-[300px] flex-col overflow-y-auto border-r border-white/8 bg-gradient-to-b from-black/40 via-black/30 to-black/50 px-6 py-8 backdrop-blur-3xl lg:flex">
          <div className="mb-8 flex items-center justify-between rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.08] via-white/[0.03] to-white/[0.01] p-5 shadow-premium hover:shadow-premium-lg transition-all duration-300">
            <div>
              <TradioLogo />
              <div className="mt-1 text-xs text-white/50">AI radio for artists and fans</div>
            </div>
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-purple-400/30 bg-purple-500/10">
              <Waveform className="h-5 w-5" bars={5} color="from-fuchsia-300 to-cyan-300" />
            </div>
          </div>

          <nav className="space-y-3">
            {PRIMARY_NAV.map(({ key, label, hint, Icon }) => {
              const isActive = tab === key;
              return (
                <button
                  key={key}
                  onClick={() => handleTab(key)}
                  className={`flex w-full items-center gap-3 rounded-2xl border px-4 py-4 text-left transition-all duration-300 group ${
                    isActive
                      ? 'border-purple-400/40 bg-gradient-to-br from-purple-500/20 via-purple-500/10 to-purple-500/5 text-white shadow-[0_0_40px_-10px_rgba(176,38,255,0.6)]'
                      : 'border-white/6 bg-gradient-to-br from-white/[0.06] to-white/[0.01] text-white/70 hover:border-white/12 hover:bg-gradient-to-br hover:from-white/[0.08] hover:to-white/[0.02] hover:text-white'
                  }`}
                >
                  <span className={`flex h-12 w-12 items-center justify-center rounded-xl transition-all duration-300 ${isActive ? 'bg-gradient-to-br from-purple-500/30 to-purple-500/10 text-purple-200 shadow-[0_0_20px_-5px_rgba(176,38,255,0.4)]' : 'bg-gradient-to-br from-white/8 to-white/2 text-white/60'}`}>
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold">{label}</span>
                    <span className="block truncate text-[11px] text-white/50">{hint}</span>
                  </span>
                </button>
              );
            })}
          </nav>

          <div className="mt-8 space-y-3">
            <div className="px-1 text-[11px] font-bold uppercase tracking-[0.15em] text-white/40">Launch pads</div>
            {FEATURE_SHORTCUTS.map(({ key, label, sub, Icon }) => (
              <button
                key={key}
                onClick={() => setScreen(key)}
                className="flex w-full items-start gap-3 rounded-2xl border border-white/8 bg-gradient-to-br from-white/[0.05] via-white/[0.01] to-white/[0.005] p-4 text-left transition-all duration-300 hover:border-purple-300/30 hover:bg-gradient-to-br hover:from-purple-500/15 hover:to-purple-500/5"
              >
                <Icon className="mt-1 h-5 w-5 text-purple-300" />
                <span>
                  <span className="block text-xs font-semibold text-white">{label}</span>
                  <span className="block text-[10px] leading-snug text-white/45">{sub}</span>
                </span>
              </button>
            ))}
          </div>

          <div className="mt-auto rounded-3xl border border-cyan-300/20 bg-gradient-to-br from-cyan-500/10 via-cyan-500/5 to-cyan-500/0 p-5 shadow-premium">
            <div className="flex items-center gap-2 text-xs font-semibold text-cyan-200">
              <Sparkles className="h-4 w-4 animate-pulse" /> Desktop mode active
            </div>
            <p className="mt-3 text-[11px] leading-relaxed text-white/55">
              Wider canvas, persistent navigation, and artist controls stay visible while the player remains one tap away.
            </p>
          </div>
        </aside>

        {/* Desktop right utility rail */}
        <aside className="fixed inset-y-0 right-0 z-30 hidden w-[360px] flex-col gap-5 overflow-y-auto border-l border-white/8 bg-gradient-to-b from-black/35 via-black/25 to-black/40 p-6 backdrop-blur-3xl xl:flex">
          <GlassCard glow className="p-5">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <div className="text-sm font-semibold text-white">Now on Tradio</div>
                <div className="text-[11px] text-white/50">Persistent desktop player</div>
              </div>
              <span className="rounded-full border border-pink-400/40 bg-gradient-to-br from-pink-500/20 to-pink-500/5 px-3 py-1.5 text-[10px] font-bold text-pink-200 animate-pulse">LIVE</span>
            </div>
            <MiniPlayer onOpen={() => setPlayerOpen(true)} className="px-0 pb-0" />
          </GlassCard>

          <GlassCard className="p-5">
            <div className="mb-4 text-sm font-semibold text-white">Screen Map</div>
            <div className="grid grid-cols-2 gap-3">
              {SCREEN_LABELS.map((s) => (
                <button
                  key={s.key}
                  onClick={() => setScreen(s.key)}
                  className="rounded-2xl border border-white/8 bg-gradient-to-br from-white/[0.05] to-white/[0.01] p-4 text-left transition-all duration-300 hover:border-purple-300/30 hover:bg-gradient-to-br hover:from-purple-500/15 hover:to-purple-500/5"
                >
                  <span className="block text-xs font-semibold text-white">{s.label}</span>
                  <span className="mt-1 block text-[10px] text-white/45">{s.group}</span>
                </button>
              ))}
            </div>
          </GlassCard>

          <GlassCard className="overflow-hidden p-5">
            <div className="text-sm font-semibold text-white">Release Pulse</div>
            <div className="mt-5 space-y-3">
              {[
                ['Live listeners', '18.4K', '+22%'],
                ['Instant drops', '47', '+9%'],
                ['Fan saves', '92.1K', '+31%'],
              ].map(([label, value, delta]) => (
                <div key={label} className="flex items-center justify-between rounded-2xl border border-white/8 bg-gradient-to-br from-white/[0.05] to-white/[0.01] p-4 hover:border-white/12 transition-all duration-300">
                  <div>
                    <div className="text-[11px] text-white/50">{label}</div>
                    <div className="text-xl font-bold text-white mt-1">{value}</div>
                  </div>
                  <div className="rounded-full bg-gradient-to-br from-emerald-400/20 to-emerald-400/5 px-3 py-1.5 text-[11px] font-semibold text-emerald-300">{delta}</div>
                </div>
              ))}
            </div>
          </GlassCard>
        </aside>

        <main className="relative flex min-h-dvh w-full flex-col lg:pl-[300px] xl:pr-[360px]">
          <div className="tradio-responsive-main flex-1 overflow-y-auto pb-[calc(13rem_+_env(safe-area-inset-bottom))] lg:pb-12">
            {renderScreen()}
          </div>

          {/* Mobile mini player + bottom nav stack */}
          <div className="fixed inset-x-0 bottom-0 z-40 lg:hidden">
            <MiniPlayer onOpen={() => setPlayerOpen(true)} />
            <BottomNav active={tab} onChange={handleTab} />
          </div>

          {/* Mobile FAB - screen jumper */}
          <button
            onClick={() => setNavOpen(true)}
            className="fixed bottom-[calc(13rem_+_env(safe-area-inset-bottom))] right-4 z-30 flex h-14 w-14 items-center justify-center rounded-full border border-white/20 bg-gradient-to-br from-fuchsia-500 via-purple-500 to-cyan-400 text-white shadow-[0_0_40px_-5px_rgba(176,38,255,0.8)] hover:shadow-[0_0_60px_0px_rgba(176,38,255,0.9)] transition-all duration-300 hover:scale-110 active:scale-95 sm:right-5 lg:hidden group"
            aria-label="All screens"
          >
            <Plus className="h-6 w-6 group-hover:rotate-90 transition-transform duration-300" />
          </button>

          {/* Now playing modal */}
          {playerOpen && (
            <div className="fixed inset-0 z-50 overflow-y-auto bg-[#0A0A0F]/95 backdrop-blur-xl">
              <div className="mx-auto w-full max-w-md md:max-w-xl lg:max-w-[760px] lg:py-8">
                <NowPlayingScreen onClose={() => setPlayerOpen(false)} />
              </div>
            </div>
          )}

          {/* Mobile nav drawer with all screens */}
          {navOpen && (
            <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/80 backdrop-blur-xl lg:hidden animate-fade-in" onClick={() => setNavOpen(false)}>
              <div
                onClick={(e) => e.stopPropagation()}
                className="w-full rounded-t-[32px] border border-white/10 bg-gradient-to-b from-black/60 via-black/50 to-black/70 p-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] backdrop-blur-2xl shadow-premium-lg animate-scale-in"
              >
                <div className="mb-6 flex items-center justify-between">
                  <div>
                    <div className="text-xl font-bold text-white">All Screens</div>
                    <div className="text-xs text-white/50">Jump to any Tradio module</div>
                  </div>
                  <button onClick={() => setNavOpen(false)} className="flex h-10 w-10 items-center justify-center rounded-full border border-white/12 bg-gradient-to-br from-white/8 to-white/2 hover:border-white/20 transition-all duration-300">
                    <X className="h-4 w-4 text-white" />
                  </button>
                </div>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
                  {SCREEN_LABELS.map((s) => (
                    <button
                      key={s.key}
                      onClick={() => setScreen(s.key)}
                      className="rounded-2xl border border-white/8 bg-gradient-to-br from-white/[0.06] to-white/[0.01] p-4 text-left text-sm font-semibold text-white hover:border-white/12 hover:bg-gradient-to-br hover:from-white/[0.08] hover:to-white/[0.02] transition-all duration-300"
                    >
                      <span className="block">{s.label}</span>
                      <span className="mt-1 block text-[10px] text-white/45">{s.group}</span>
                    </button>
                  ))}
                  <button
                    onClick={() => { setPlayerOpen(true); setNavOpen(false); }}
                    className="rounded-2xl border border-purple-400/30 bg-gradient-to-br from-purple-500/20 to-purple-500/5 p-4 text-left text-sm font-semibold text-purple-200 hover:border-purple-400/50 hover:bg-gradient-to-br hover:from-purple-500/30 hover:to-purple-500/10 transition-all duration-300"
                  >
                    Now Playing
                  </button>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </PlayerProvider>
  );
};

export default TradioShell;
