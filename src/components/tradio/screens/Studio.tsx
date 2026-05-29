import React from 'react';
import { Users, Play, Heart, User, Flame, TrendingUp, Plus, Upload, Radio, Calendar, Mic, Settings } from 'lucide-react';
import { TopBar, GlassCard, PrimaryButton, SecondaryButton, Chip, VerifiedBadge, Waveform } from '../ui';
import { IMG } from '../data';

const STATS = [
  { icon: <Users className="h-4 w-4 text-purple-300" />, label: 'Listeners', value: '287.6K', delta: '18%' },
  { icon: <Play className="h-4 w-4 text-fuchsia-300 fill-fuchsia-300" />, label: 'Station Plays', value: '1.2M', delta: '24%' },
  { icon: <Heart className="h-4 w-4 text-pink-400" />, label: 'Saves', value: '48.7K', delta: '16%' },
  { icon: <User className="h-4 w-4 text-purple-300" />, label: 'Followers', value: '86.3K', delta: '21%' },
  { icon: <Flame className="h-4 w-4 text-orange-400" />, label: 'Release Momentum', value: '96', hot: true },
];

const RELEASES = [
  { title: 'Neon Heartbreak', type: 'SINGLE', date: 'May 22, 2025', pre: '12.4K', img: IMG.neonHeartbreak },
  { title: 'After Dark', type: 'EP', date: 'Jun 6, 2025', pre: '8.7K', img: IMG.memphisAfterDark },
  { title: 'Out Of Orbit', type: 'SINGLE', date: 'Jun 20, 2025', pre: '5.3K', img: IMG.outOfOrbit },
];

const REACTIONS = [
  { quote: '"Neon Heartbreak hits different at 2AM 🔥🔥"', user: '@livinloudly', ago: '2m ago', img: IMG.noahKade },
  { quote: '"This drop is insane. Been on repeat all night."', user: '@trevbeats', ago: '15m ago', img: IMG.dariusCole },
  { quote: '"Your sound is the vibe of the future. Keep feeding us!"', user: '@sarahradio', ago: '23m ago', img: IMG.milaRain },
  { quote: '"Premiere was 🔥🔥🔥 need more of this energy"', user: '@onlyjay', ago: '1h ago', img: IMG.jordan },
];

const QUICK = [
  { icon: <Upload className="h-5 w-5 text-purple-300" />, title: 'Upload Song', sub: 'Add new music to your library' },
  { icon: <Radio className="h-5 w-5 text-purple-300" />, title: 'Start Premiere', sub: 'Launch a station listening party' },
  { icon: <Calendar className="h-5 w-5 text-purple-300" />, title: 'Schedule Drop', sub: 'Plan your release and build hype' },
  { icon: <Mic className="h-5 w-5 text-purple-300" />, title: 'Record Voice Drop', sub: 'Create a custom voice message' },
];

const PerformanceChart: React.FC = () => (
  <svg viewBox="0 0 400 160" className="h-40 w-full">
    <defs>
      <linearGradient id="g1" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#a855f7" />
        <stop offset="100%" stopColor="#d946ef" />
      </linearGradient>
      <linearGradient id="g2" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#ec4899" />
        <stop offset="100%" stopColor="#f43f5e" />
      </linearGradient>
      <linearGradient id="g3" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#0ea5e9" />
        <stop offset="100%" stopColor="#22d3ee" />
      </linearGradient>
    </defs>
    {[20, 50, 80, 110, 140].map((y, i) => (
      <line key={i} x1="0" y1={y} x2="400" y2={y} stroke="rgba(255,255,255,0.05)" />
    ))}
    <path d="M 10 110 C 60 90, 100 80, 140 65 S 240 50, 280 70 S 360 40, 390 35" stroke="url(#g1)" strokeWidth="2.5" fill="none" />
    <path d="M 10 90 C 60 70, 100 90, 140 70 S 240 40, 280 60 S 360 60, 390 70" stroke="url(#g2)" strokeWidth="2.5" fill="none" />
    <path d="M 10 130 C 60 125, 100 115, 140 120 S 240 110, 280 105 S 360 95, 390 90" stroke="url(#g3)" strokeWidth="2.5" fill="none" />
    {[10, 75, 140, 205, 270, 335, 390].map((x, i) => (
      <g key={i}>
        <circle cx={x} cy={110 - i * 8} r="3" fill="#a855f7" />
        <circle cx={x} cy={90 - i * 3} r="3" fill="#ec4899" />
        <circle cx={x} cy={130 - i * 6} r="3" fill="#22d3ee" />
      </g>
    ))}
  </svg>
);

export const StudioScreen: React.FC<{ onOpenRelease: () => void }> = ({ onOpenRelease }) => (
  <div className="space-y-8 pb-4 lg:space-y-10">
    <TopBar />
    <div className="px-4 sm:px-6 lg:px-10">
      <div className="flex items-center gap-2">
        <h1 className="text-3xl font-bold tracking-tight text-white">Studio Dashboard</h1>
        <Waveform className="h-5 w-8" bars={6} />
      </div>
      <p className="mt-1 text-sm text-white/60">Manage your station. Grow your sound. Own your moment.</p>
    </div>

    {/* Stats */}
    <div className="flex gap-3 overflow-x-auto px-4 sm:px-6 lg:px-10 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
      {STATS.map((s) => (
        <GlassCard key={s.label} className="w-[150px] shrink-0 p-3">
          <div className="flex items-center gap-1.5 text-[11px] text-white/65">
            {s.icon}{s.label}
          </div>
          <div className="mt-2 text-2xl font-bold text-white">{s.value}</div>
          {s.delta ? (
            <>
              <div className="mt-1 flex items-center gap-1 text-[11px] text-emerald-400">
                <TrendingUp className="h-3 w-3" /> {s.delta}
              </div>
              <div className="text-[10px] text-white/45">vs last 7 days</div>
            </>
          ) : (
            <div className="mt-1 text-[11px] font-semibold text-orange-400">🔥 Hot</div>
          )}
        </GlassCard>
      ))}
    </div>

    {/* Chart */}
    <div className="px-4 sm:px-6 lg:px-10">
      <GlassCard className="p-4">
        <div className="flex items-center justify-between">
          <div className="text-sm font-semibold text-white">Performance Over Time</div>
          <div className="flex gap-1">
            {['7D', '30D', '90D'].map((p, i) => (
              <Chip key={p} label={p} selected={i === 0} />
            ))}
          </div>
        </div>
        <PerformanceChart />
        <div className="flex items-center justify-between text-[10px] text-white/45">
          {['May 8', 'May 9', 'May 10', 'May 11', 'May 12', 'May 13', 'May 14'].map((d) => (
            <span key={d}>{d}</span>
          ))}
        </div>
        <div className="mt-3 flex items-center gap-4 text-[11px]">
          <span className="flex items-center gap-1.5 text-white/70"><span className="h-2 w-2 rounded-full bg-purple-400" /> Listeners</span>
          <span className="flex items-center gap-1.5 text-white/70"><span className="h-2 w-2 rounded-full bg-pink-400" /> Plays</span>
          <span className="flex items-center gap-1.5 text-white/70"><span className="h-2 w-2 rounded-full bg-cyan-400" /> Saves</span>
        </div>
      </GlassCard>
    </div>

    {/* Upcoming + Reactions */}
    <div className="space-y-3 px-4 sm:px-6 lg:px-10">
      <GlassCard className="p-4">
        <div className="mb-3 flex items-center justify-between">
          <div className="text-sm font-semibold text-white">Upcoming Releases</div>
          <button className="text-xs text-purple-300">See All</button>
        </div>
        <div className="space-y-3">
          {RELEASES.map((r) => (
            <div key={r.title} className="flex items-center gap-3">
              <img src={r.img} className="h-12 w-12 rounded-lg object-cover" alt="" />
              <div className="flex-1">
                <div className="text-sm font-semibold text-white">{r.title}</div>
                <div className="mt-0.5 flex items-center gap-2 text-[10px]">
                  <span className="rounded bg-white/10 px-1.5 py-0.5 text-white/70">{r.type}</span>
                  <span className="text-white/55">{r.date}</span>
                  <span className="rounded bg-purple-500/15 px-1.5 py-0.5 text-purple-200">Scheduled</span>
                </div>
              </div>
              <div className="text-right">
                <div className="text-[10px] text-white/55">Pre-saves</div>
                <div className="text-sm font-semibold text-white">{r.pre}</div>
              </div>
            </div>
          ))}
        </div>
        <PrimaryButton onClick={onOpenRelease} className="mt-3 w-full py-2.5 text-sm">
          <Plus className="h-4 w-4" /> Schedule New Release
        </PrimaryButton>
      </GlassCard>

      <GlassCard className="p-4">
        <div className="mb-3 flex items-center justify-between">
          <div className="text-sm font-semibold text-white">Recent Fan Reactions</div>
          <button className="text-xs text-purple-300">See All</button>
        </div>
        <div className="space-y-3">
          {REACTIONS.map((r) => (
            <div key={r.user} className="flex items-start gap-2.5">
              <img src={r.img} className="h-8 w-8 rounded-full object-cover" alt="" />
              <div className="flex-1">
                <div className="text-xs leading-snug text-white/85">{r.quote}</div>
                <div className="text-[10px] text-cyan-300">{r.user}</div>
              </div>
              <div className="flex flex-col items-end gap-1">
                <Heart className="h-4 w-4 fill-pink-400 text-pink-400" />
                <span className="text-[10px] text-white/45">{r.ago}</span>
              </div>
            </div>
          ))}
        </div>
      </GlassCard>
    </div>

    {/* Quick actions */}
    <div className="px-5">
      <GlassCard className="p-4">
        <div className="mb-3 text-sm font-semibold text-white">Quick Actions</div>
        <div className="grid grid-cols-2 gap-2">
          {QUICK.map((q) => (
            <button key={q.title} className="flex items-start gap-2 rounded-xl border border-white/10 bg-white/[0.03] p-3 text-left hover:bg-white/[0.06]">
              {q.icon}
              <div>
                <div className="text-xs font-semibold text-white">{q.title}</div>
                <div className="text-[10px] leading-tight text-white/55">{q.sub}</div>
              </div>
            </button>
          ))}
        </div>
      </GlassCard>
    </div>

    {/* Current station */}
    <div className="px-5">
      <GlassCard className="overflow-hidden">
        <div className="flex gap-3 p-3">
          <img src={IMG.treyTrizzy} className="h-28 w-24 rounded-xl object-cover" alt="" />
          <div className="min-w-0 flex-1">
            <div className="text-[11px] text-white/55">Current Station</div>
            <div className="flex items-center gap-1 text-lg font-bold text-white">Trey Trizzy Radio <VerifiedBadge /></div>
            <div className="text-[11px] text-white/55">Hip-Hop • Trap • Bangers</div>
            <div className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-pink-400/40 bg-pink-500/10 px-2 py-0.5 text-[10px] font-semibold text-pink-300">
              <span className="h-1.5 w-1.5 rounded-full bg-pink-400" /> Live • 24/7 Station
            </div>
            <div className="mt-2 text-[11px] text-white/55">Now Playing</div>
            <div className="text-xs font-semibold text-white">Falling For You · Mila Rain</div>
          </div>
          <div className="flex flex-col items-end justify-between">
            <div>
              <div className="text-[10px] text-white/55">Listeners Now</div>
              <div className="text-sm font-bold text-white">1,246</div>
              <div className="mt-1 text-[10px] text-white/55">Peak Today</div>
              <div className="text-sm font-bold text-white">3,872</div>
            </div>
            <SecondaryButton className="text-xs"><Settings className="h-3.5 w-3.5" /> Station Settings</SecondaryButton>
          </div>
        </div>
      </GlassCard>
    </div>
  </div>
);

export default StudioScreen;
