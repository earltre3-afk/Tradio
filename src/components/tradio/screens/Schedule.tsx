import React, { useState } from 'react';
import { Bell, BellPlus, SlidersHorizontal, Play } from 'lucide-react';
import { TopBar, GlassCard, PrimaryButton, SecondaryButton, Chip, Waveform, PlayCircle } from '../ui';
import { IMG, TRACKS } from '../data';
import { usePlayer } from '@/contexts/PlayerContext';

const SCHEDULE = [
  { time1: '10:00 PM', time2: '12:00 AM', title: 'Midnight Mood Radio', sub: 'Soul • R&B • Late Night', img: IMG.midnightVelvet, live: true, track: TRACKS.midnightVelvet },
  { time1: '12:00 AM', time2: '2:00 AM', title: 'Trey Trizzy Live Mix', sub: 'Hip-Hop • Trap • Bangers', desc: 'High energy mix from Trey Trizzy. Turn it up.', img: IMG.treyTrizzy, track: TRACKS.treyTrizzyRadio },
  { time1: '2:00 AM', time2: '3:00 AM', title: 'New Release Hour', sub: 'Pop • Indie • Top 40', desc: 'The hottest new tracks, every hour.', img: IMG.neonHeartbreak, track: TRACKS.neonHeartbreak },
  { time1: '3:00 AM', time2: '5:00 AM', title: 'Memphis Heat', sub: 'Blues • Soul • Classic', desc: 'Timeless sounds from the heart of Memphis.', img: IMG.memphisAfterDark, track: TRACKS.memphisAfterDark },
];

const GENRES = ['All Stations', 'Hip-Hop', 'R&B', 'Pop', 'Rock', 'Soul', 'Electronic'];

export const ScheduleScreen: React.FC = () => {
  const [tab, setTab] = useState('Live');
  const [genre, setGenre] = useState('All Stations');
  const { play, playQueue } = usePlayer();

  return (
    <div className="space-y-8 pb-4 lg:space-y-10">
      <TopBar />
      <div className="flex items-start justify-between px-4 sm:px-6 lg:px-10">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-3xl font-bold tracking-tight text-white">Today on Tradio</h1>
            <Waveform className="h-5 w-8" bars={6} />
          </div>
          <p className="mt-1 text-sm text-white/60">Live schedule & programming guide.</p>
        </div>
        <SecondaryButton><Bell className="h-4 w-4" /> Remind Me</SecondaryButton>
      </div>

      {/* Live now hero */}
      <div className="px-4 sm:px-6 lg:px-10">
        <GlassCard glow className="overflow-hidden">
          <div className="relative">
            <img src={IMG.aiSphere} className="absolute right-0 top-0 h-full w-2/5 object-cover" alt="" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/40 to-transparent" />
            <div className="relative p-4">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-fuchsia-400/40 bg-fuchsia-500/15 px-2.5 py-1 text-[10px] font-bold text-fuchsia-200">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-fuchsia-400" /> LIVE NOW
              </span>
              <div className="mt-3 flex gap-3">
                <img src={IMG.midnightVelvet} className="h-24 w-24 rounded-xl object-cover" alt="" />
                <div className="min-w-0 flex-1">
                  <div className="text-[11px] text-white/65">10:00 PM – 12:00 AM</div>
                  <div className="text-lg font-bold text-white">Midnight Mood Radio</div>
                  <div className="text-[11px] text-white/55">Soul • R&B • Late Night</div>
                  <p className="mt-1 text-xs text-white/70">Smooth vibes. Deep cuts. Perfect for late nights and city lights.</p>
                </div>
              </div>
              <div className="mt-4 flex items-center justify-between">
                <PrimaryButton className="text-sm" onClick={() => playQueue(SCHEDULE.map((s) => s.track))}>
                  <Play className="h-4 w-4 fill-white" /> Listen Live
                </PrimaryButton>

                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-cyan-300">
                  <Waveform className="h-3 w-4" bars={4} color="from-cyan-300 to-cyan-300" /> ON AIR
                </span>
              </div>
            </div>
          </div>
        </GlassCard>
      </div>

      {/* Tabs */}
      <div className="px-4 sm:px-6 lg:px-10">
        <GlassCard className="grid grid-cols-3 gap-1 p-1">
          {['Live', 'Upcoming', 'Replays'].map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`rounded-xl py-2.5 text-sm transition ${
                tab === t
                  ? 'border border-purple-400/60 bg-purple-500/20 font-semibold text-white shadow-[0_0_20px_-5px_rgba(176,38,255,0.6)]'
                  : 'text-white/55'
              }`}
            >
              {t}
            </button>
          ))}
        </GlassCard>
      </div>

      {/* Genre filters */}
      <div className="flex items-center gap-2 overflow-x-auto px-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {GENRES.map((g) => (
          <Chip key={g} label={g} selected={genre === g} onClick={() => setGenre(g)} />
        ))}
        <button className="ml-auto flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/70">
          <SlidersHorizontal className="h-4 w-4" />
        </button>
      </div>

      {/* Timeline */}
      <div className="px-5">
        <div className="relative">
          <div className="absolute left-[58px] top-2 bottom-2 w-px bg-white/10" />
          <div className="space-y-3">
            {SCHEDULE.map((s, i) => (
              <div key={i} className="flex items-start gap-3">
                <div className="w-12 shrink-0 pt-3 text-right text-[11px] text-white/55">
                  <div>{s.time1}</div>
                  <div>{s.time2}</div>
                </div>
                <div className="relative pt-4">
                  <span className={`block h-3 w-3 rounded-full border-2 ${s.live ? 'border-fuchsia-400 bg-fuchsia-500 shadow-[0_0_10px_rgba(217,70,239,0.8)]' : 'border-white/30 bg-transparent'}`} />
                </div>
                <GlassCard className={`flex-1 p-2.5 ${s.live ? 'border-purple-400/40 shadow-[0_0_25px_-10px_rgba(176,38,255,0.6)]' : ''}`}>
                  <div className="flex items-center gap-3">
                    <img src={s.img} className="h-16 w-16 rounded-lg object-cover" alt="" />
                    <div className="min-w-0 flex-1">
                      {s.live && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-fuchsia-500/15 px-2 py-0.5 text-[9px] font-bold text-fuchsia-300">
                          <span className="h-1 w-1 rounded-full bg-fuchsia-400" /> LIVE
                        </span>
                      )}
                      <div className="text-sm font-semibold text-white">{s.title}</div>
                      <div className="text-[11px] text-white/55">{s.sub}</div>
                      {s.desc && <div className="mt-1 text-[11px] text-white/65">{s.desc}</div>}
                    </div>
                    {s.live ? (
                      <Waveform className="h-6 w-8" bars={8} />
                    ) : (
                      <button className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-purple-300">
                        <BellPlus className="h-4 w-4" />
                      </button>
                    )}
                    <PlayCircle size={36} onClick={() => play(s.track)} />

                  </div>
                </GlassCard>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ScheduleScreen;
