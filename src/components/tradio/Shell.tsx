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
      <div className="min-h-dvh w-full overflow-x-hidden bg-[#0A0A0F] text-white">
        {/* Ambient background glow */}
        <div className="pointer-events-none fixed inset-0 overflow-hidden">
          <div className="absolute -left-32 top-0 h-[400px] w-[400px] rounded-full bg-purple-600/20 blur-[120px]" />
          <div className="absolute -right-32 top-1/3 h-[400px] w-[400px] rounded-full bg-fuchsia-600/15 blur-[120px]" />
          <div className="absolute bottom-0 left-1/2 h-[300px] w-[500px] -translate-x-1/2 rounded-full bg-cyan-500/10 blur-[120px]" />
        </div>

        {/* Desktop sidebar */}
        <aside className="fixed inset-y-0 left-0 z-40 hidden w-[280px] flex-col border-r border-white/10 bg-black/30 px-4 py-5 backdrop-blur-2xl lg:flex">
          <div className="mb-7 flex items-center justify-between rounded-3xl border border-white/10 bg-white/[0.035] p-4">
            <div>
              <TradioLogo />
              <div className="mt-1 text-xs text-white/50">AI radio for artists and fans</div>
            </div>
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-purple-400/30 bg-purple-500/10">
              <Waveform className="h-5 w-5" bars={5} color="from-fuchsia-300 to-cyan-300" />
            </div>
          </div>

          <nav className="space-y-2">
            {PRIMARY_NAV.map(({ key, label, hint, Icon }) => {
              const isActive = tab === key;
              return (
                <button
                  key={key}
                  onClick={() => handleTab(key)}
                  className={`flex w-full items-center gap-3 rounded-2xl border px-3 py-3 text-left transition ${
                    isActive
                      ? 'border-purple-400/50 bg-purple-500/15 text-white shadow-[0_0_30px_-12px_rgba(176,38,255,0.8)]'
                      : 'border-white/5 bg-white/[0.025] text-white/70 hover:border-white/15 hover:bg-white/[0.055] hover:text-white'
                  }`}
                >
                  <span className={`flex h-10 w-10 items-center justify-center rounded-xl ${isActive ? 'bg-purple-500/20 text-purple-200' : 'bg-white/5 text-white/55'}`}>
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold">{label}</span>
                    <span className="block truncate text-[11px] text-white/45">{hint}</span>
                  </span>
                </button>
              );
            })}
          </nav>

          <div className="mt-6 space-y-2">
            <div className="px-1 text-[11px] font-bold uppercase tracking-[0.2em] text-white/35">Launch pads</div>
            {FEATURE_SHORTCUTS.map(({ key, label, sub, Icon }) => (
              <button
                key={key}
                onClick={() => setScreen(key)}
                className="flex w-full items-start gap-3 rounded-2xl border border-white/5 bg-white/[0.025] p-3 text-left transition hover:border-purple-300/25 hover:bg-purple-500/10"
              >
                <Icon className="mt-0.5 h-4 w-4 text-purple-300" />
                <span>
                  <span className="block text-xs font-semibold text-white">{label}</span>
                  <span className="block text-[10px] leading-snug text-white/45">{sub}</span>
                </span>
              </button>
            ))}
          </div>

          <div className="mt-auto rounded-3xl border border-cyan-300/15 bg-cyan-400/5 p-4">
            <div className="flex items-center gap-2 text-xs font-semibold text-cyan-200">
              <Sparkles className="h-4 w-4" /> Desktop mode active
            </div>
            <p className="mt-2 text-[11px] leading-relaxed text-white/50">
              Wider canvas, persistent navigation, and artist controls stay visible while the player remains one tap away.
            </p>
          </div>
        </aside>

        {/* Desktop right utility rail */}
        <aside className="fixed inset-y-0 right-0 z-30 hidden w-[340px] flex-col gap-4 border-l border-white/10 bg-black/25 p-4 backdrop-blur-2xl 2xl:flex">
          <GlassCard className="p-4">
            <div className="mb-3 flex items-center justify-between">
              <div>
                <div className="text-sm font-semibold text-white">Now on Tradio</div>
                <div className="text-[11px] text-white/45">Persistent desktop player</div>
              </div>
              <span className="rounded-full border border-pink-400/40 bg-pink-500/10 px-2.5 py-1 text-[10px] font-bold text-pink-200">LIVE</span>
            </div>
            <MiniPlayer onOpen={() => setPlayerOpen(true)} className="px-0 pb-0" />
          </GlassCard>

          <GlassCard className="p-4">
            <div className="mb-3 text-sm font-semibold text-white">Screen Map</div>
            <div className="grid grid-cols-2 gap-2">
              {SCREEN_LABELS.map((s) => (
                <button
                  key={s.key}
                  onClick={() => setScreen(s.key)}
                  className="rounded-2xl border border-white/10 bg-white/[0.03] p-3 text-left transition hover:border-purple-300/30 hover:bg-purple-500/10"
                >
                  <span className="block text-xs font-semibold text-white">{s.label}</span>
                  <span className="mt-0.5 block text-[10px] text-white/40">{s.group}</span>
                </button>
              ))}
            </div>
          </GlassCard>

          <GlassCard className="overflow-hidden p-4">
            <div className="text-sm font-semibold text-white">Release Pulse</div>
            <div className="mt-4 space-y-3">
              {[
                ['Live listeners', '18.4K', '+22%'],
                ['Instant drops', '47', '+9%'],
                ['Fan saves', '92.1K', '+31%'],
              ].map(([label, value, delta]) => (
                <div key={label} className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.025] p-3">
                  <div>
                    <div className="text-[11px] text-white/45">{label}</div>
                    <div className="text-lg font-bold text-white">{value}</div>
                  </div>
                  <div className="rounded-full bg-emerald-400/10 px-2 py-1 text-[11px] font-semibold text-emerald-300">{delta}</div>
                </div>
              ))}
            </div>
          </GlassCard>
        </aside>

        <main className="relative mx-auto flex min-h-dvh w-full max-w-md flex-col lg:max-w-none lg:pl-[280px] 2xl:pr-[340px]">
          <div className="tradio-responsive-main flex-1 overflow-y-auto pb-44 lg:mx-auto lg:w-full lg:max-w-[1040px] lg:pb-10">
            {renderScreen()}
          </div>

          {/* Mobile mini player + bottom nav stack */}
          <div className="fixed inset-x-0 bottom-0 z-40 mx-auto w-full max-w-md lg:hidden">
            <MiniPlayer onOpen={() => setPlayerOpen(true)} />
            <BottomNav active={tab} onChange={handleTab} />
          </div>

          {/* Mobile FAB - screen jumper */}
          <button
            onClick={() => setNavOpen(true)}
            className="fixed bottom-44 right-4 z-30 flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-gradient-to-br from-fuchsia-500 to-purple-600 text-white shadow-[0_0_30px_-5px_rgba(176,38,255,0.7)] lg:hidden"
            aria-label="All screens"
          >
            <Plus className="h-5 w-5" />
          </button>

          {/* Now playing modal */}
          {playerOpen && (
            <div className="fixed inset-0 z-50 overflow-y-auto bg-[#0A0A0F]/95 backdrop-blur-xl">
              <div className="mx-auto w-full max-w-md lg:max-w-[760px] lg:py-8">
                <NowPlayingScreen onClose={() => setPlayerOpen(false)} />
              </div>
            </div>
          )}

          {/* Mobile nav drawer with all screens */}
          {navOpen && (
            <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 backdrop-blur-md lg:hidden" onClick={() => setNavOpen(false)}>
              <div
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-md rounded-t-3xl border border-white/10 bg-[#0F0F18] p-5"
              >
                <div className="mb-4 flex items-center justify-between">
                  <div>
                    <div className="text-lg font-bold text-white">All Screens</div>
                    <div className="text-xs text-white/45">Jump to any Tradio module</div>
                  </div>
                  <button onClick={() => setNavOpen(false)} className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5">
                    <X className="h-4 w-4 text-white" />
                  </button>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {SCREEN_LABELS.map((s) => (
                    <button
                      key={s.key}
                      onClick={() => setScreen(s.key)}
                      className="rounded-xl border border-white/10 bg-white/[0.04] p-3 text-left text-sm font-medium text-white hover:bg-white/10"
                    >
                      <span className="block">{s.label}</span>
                      <span className="mt-0.5 block text-[10px] text-white/40">{s.group}</span>
                    </button>
                  ))}
                  <button
                    onClick={() => { setPlayerOpen(true); setNavOpen(false); }}
                    className="rounded-xl border border-purple-400/40 bg-purple-500/15 p-3 text-left text-sm font-medium text-purple-200"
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
