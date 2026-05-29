import React, { useState } from 'react';
import { Moon, Heart, Zap, Waves, Droplet, Sparkles, RotateCcw, ChevronRight } from 'lucide-react';
import { TopBar, GlassCard, PrimaryButton, Chip, SectionHeader, PlayCircle, Waveform } from '../ui';
import { IMG, TRACKS } from '../data';
import { usePlayer } from '@/contexts/PlayerContext';


const VIBES: { label: string; icon: React.ReactNode }[] = [
  { label: 'Late Night', icon: <Moon className="h-3.5 w-3.5" /> },
  { label: 'Healing', icon: <Heart className="h-3.5 w-3.5" /> },
  { label: 'Turn Up', icon: <Zap className="h-3.5 w-3.5" /> },
  { label: 'Smooth', icon: <Waves className="h-3.5 w-3.5" /> },
  { label: 'Cry In Peace', icon: <Droplet className="h-3.5 w-3.5" /> },
  { label: 'Memphis', icon: <Waveform className="h-3.5 w-4" /> },
];

const Dial: React.FC<{ label: string; value: string; color: string; pct: number }> = ({ label, value, color, pct }) => {
  const radius = 36;
  const c = 2 * Math.PI * radius;
  return (
    <GlassCard className="flex flex-col items-center p-3">
      <div className="text-xs text-white/60">{label}</div>
      <div className={`mt-0.5 text-sm font-semibold ${color}`}>{value}</div>
      <div className="relative my-2 h-[90px] w-[90px]">
        <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90">
          <circle cx="50" cy="50" r={radius} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="6" />
          <circle
            cx="50"
            cy="50"
            r={radius}
            fill="none"
            stroke={`url(#g-${label})`}
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray={c}
            strokeDashoffset={c - (pct / 100) * c}
          />
          <defs>
            <linearGradient id={`g-${label}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#d946ef" />
              <stop offset="100%" stopColor="#22d3ee" />
            </linearGradient>
          </defs>
        </svg>
        <div className="absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-[0_0_12px_rgba(255,255,255,0.8)]" />
      </div>
      <div className="flex w-full justify-between px-1 text-[10px] text-white/40">
        <span>Low</span>
        <span>High</span>
      </div>
    </GlassCard>
  );
};

const RECIPES = [
  { title: 'Midnight Drive', tags: 'R&B • Trap Soul', desc: 'Moody, melodic, made for the road after dark.', img: IMG.midnightDrive, track: TRACKS.midnightVelvet },
  { title: 'Healing Waters', tags: 'R&B • Neo Soul', desc: 'Soothing sounds to relax, reset, and reflect.', img: IMG.healingLotus, track: TRACKS.fallingForYou },
  { title: 'Memphis Heat', tags: 'Rap • Southern Hip-Hop', desc: 'Hard-hitting Memphis energy, all day.', img: IMG.memphisAfterDark, track: TRACKS.memphisAfterDark },
];

export const BuildStationScreen: React.FC = () => {
  const [vibe, setVibe] = useState('Late Night');
  const [genres, setGenres] = useState(['R&B', 'Hip-Hop']);
  const { play } = usePlayer();


  return (
    <div className="space-y-8 pb-4 lg:space-y-10">
      <TopBar />
      <div className="px-4 sm:px-6 lg:px-10">
        <div className="flex items-center gap-2">
          <h1 className="text-3xl font-bold tracking-tight text-white">Build Your Station</h1>
          <Waveform className="h-5 w-8" bars={6} />
        </div>
        <p className="mt-1 text-sm leading-snug text-white/60">
          Create a radio station that's 100% you.<br />AI will tune every detail to your vibe.
        </p>
      </div>

      {/* Vibe */}
      <div>
        <div className="px-4 pb-3 sm:px-6 lg:px-10 text-base font-semibold text-white">1. Choose Your Vibe</div>
        <div className="flex gap-2 overflow-x-auto px-4 sm:px-6 lg:px-10 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {VIBES.map((v) => (
            <Chip key={v.label} label={v.label} icon={v.icon} selected={vibe === v.label} onClick={() => setVibe(v.label)} />
          ))}
        </div>
      </div>

      {/* Sound dials */}
      <div className="px-4 sm:px-6 lg:px-10">
        <div className="mb-3 flex items-center justify-between">
          <div className="text-base font-semibold text-white">2. Shape Your Sound</div>
          <button className="flex items-center gap-1 text-sm text-white/60 hover:text-white">
            <RotateCcw className="h-4 w-4" /> Reset
          </button>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <Dial label="Energy" value="Medium" color="text-purple-300" pct={55} />
          <Dial label="Discovery" value="High" color="text-fuchsia-300" pct={80} />
          <Dial label="Intimacy" value="High" color="text-pink-300" pct={80} />
          <Dial label="Tempo" value="95 BPM" color="text-cyan-300" pct={45} />
        </div>
      </div>

      {/* Flavor */}
      <div className="px-4 sm:px-6 lg:px-10">
        <div className="mb-3 text-base font-semibold text-white">3. Add Your Flavor</div>
        <GlassCard className="mb-3 p-3.5">
          <div className="flex items-center justify-between">
            <div className="text-sm font-medium text-white">Seed Artists</div>
            <button className="flex items-center gap-1 text-xs text-white/60">3 Selected <ChevronRight className="h-3.5 w-3.5" /></button>
          </div>
          <div className="mt-3 flex items-center gap-2">
            <div className="flex -space-x-3">
              {[IMG.milaRain, IMG.kianaLane, IMG.dariusCole].map((img, i) => (
                <img key={i} src={img} className="h-8 w-8 rounded-full border-2 border-[#0A0A0F] object-cover" alt="" />
              ))}
            </div>
            <div className="text-xs text-white/55">The Weeknd, SZA, Bryson Tiller</div>
          </div>
        </GlassCard>
        <GlassCard className="p-3.5">
          <div className="flex items-center justify-between">
            <div className="text-sm font-medium text-white">Genres</div>
            <button className="flex items-center gap-1 text-xs text-white/60">2 Selected <ChevronRight className="h-3.5 w-3.5" /></button>
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {genres.map((g) => (
              <Chip key={g} label={g} selected onClick={() => setGenres(genres.filter((x) => x !== g))} />
            ))}
            <Chip label="+ Add Genre" onClick={() => {}} />
          </div>
        </GlassCard>
      </div>

      {/* Preview */}
      <div className="px-5">
        <div className="mb-3 text-base font-semibold text-white">4. Preview Your Station</div>
        <GlassCard glow className="overflow-hidden p-3">
          <div className="flex gap-3">
            <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-xl">
              <img src={IMG.lateNightSoul} alt="" className="h-full w-full object-cover" />
              <span className="absolute inset-0 flex items-center justify-center bg-black/30">
                <PlayCircle size={36} gradient onClick={() => play(TRACKS.lateNightSoul)} />
              </span>

            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between">
                <div className="text-sm font-bold text-white">Late Night Soul Radio</div>
                <span className="rounded-full border border-purple-400/40 bg-purple-500/15 px-2 py-0.5 text-[9px] font-semibold text-purple-200">AI PREVIEW</span>
              </div>
              <div className="text-[11px] text-white/55">R&B • Hip-Hop • 95 BPM</div>
              <p className="mt-1 text-xs leading-snug text-white/70">
                Smooth rhythms, soulful vibes, and late night energy.
              </p>
              <div className="mt-2 flex items-center gap-2">
                <span className="text-xs font-semibold text-purple-300">Now Playing</span>
                <Waveform className="h-3 w-6" bars={5} />
              </div>
              <div className="text-[11px] text-white/55">Brent Faiyaz • Price of Fame</div>
            </div>
          </div>
          <div className="mt-3 flex items-center justify-between px-1">
            <Waveform className="h-5 w-32" bars={24} color="from-cyan-300 to-purple-400" />
            <span className="flex items-center gap-1 text-[10px] font-semibold text-fuchsia-300">
              <span className="h-1.5 w-1.5 rounded-full bg-fuchsia-400" /> LIVE PREVIEW
            </span>
          </div>
        </GlassCard>
      </div>

      {/* Generate */}
      <div className="px-5">
        <PrimaryButton className="w-full py-4 text-base">
          <Sparkles className="h-5 w-5" /> Generate My Station
        </PrimaryButton>
        <p className="mt-2 text-center text-xs text-white/45">
          AI will create a one-of-a-kind station just for you.
        </p>
      </div>

      {/* Recipes */}
      <div>
        <SectionHeader title="Recommended Recipes" onSeeAll={() => {}} />
        <div className="flex gap-3 overflow-x-auto px-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {RECIPES.map((r) => (
            <GlassCard key={r.title} className="w-[230px] shrink-0 overflow-hidden">
              <div className="flex gap-3 p-2.5">
                <img src={r.img} alt={r.title} className="h-16 w-16 rounded-lg object-cover" />
                <div className="min-w-0 flex-1">
                  <div className="truncate text-sm font-semibold text-white">{r.title}</div>
                  <div className="truncate text-[10px] text-white/55">{r.tags}</div>
                  <p className="mt-1 line-clamp-2 text-[11px] text-white/65">{r.desc}</p>
                </div>
              </div>
              <div className="flex justify-end px-2.5 pb-2.5"><PlayCircle size={30} onClick={() => play(r.track)} /></div>

            </GlassCard>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BuildStationScreen;
