import type { Track } from '@/contexts/PlayerContext';

export const IMG = {
  aiSphere: 'https://d64gsuwffb70l.cloudfront.net/6a18701749efbfb7c3f35d89_1779986662442_13f29141.png',
  midnightVelvet: 'https://d64gsuwffb70l.cloudfront.net/6a18701749efbfb7c3f35d89_1779986683829_2c697ab7.png',
  memphisAfterDark: 'https://d64gsuwffb70l.cloudfront.net/6a18701749efbfb7c3f35d89_1779986707024_a1d0505d.png',
  treyTrizzy: 'https://d64gsuwffb70l.cloudfront.net/6a18701749efbfb7c3f35d89_1779986727359_90668e12.png',
  neonHeartbreak: 'https://d64gsuwffb70l.cloudfront.net/6a18701749efbfb7c3f35d89_1779986750809_4e57f6ad.jpg',
  outOfOrbit: 'https://d64gsuwffb70l.cloudfront.net/6a18701749efbfb7c3f35d89_1779986767781_0ba6a8e1.jpg',
  milaRain: 'https://d64gsuwffb70l.cloudfront.net/6a18701749efbfb7c3f35d89_1779986787354_65419cd8.png',
  noahKade: 'https://d64gsuwffb70l.cloudfront.net/6a18701749efbfb7c3f35d89_1779986809175_9fd3c540.png',
  dariusCole: 'https://d64gsuwffb70l.cloudfront.net/6a18701749efbfb7c3f35d89_1779986835747_6ddf50eb.jpg',
  kianaLane: 'https://d64gsuwffb70l.cloudfront.net/6a18701749efbfb7c3f35d89_1779986874398_28ab4dd4.png',
  healingLotus: 'https://d64gsuwffb70l.cloudfront.net/6a18701749efbfb7c3f35d89_1779986891701_e9dca9ca.jpg',
  midnightDrive: 'https://d64gsuwffb70l.cloudfront.net/6a18701749efbfb7c3f35d89_1779986907668_f7d54282.jpg',
  instantDrop: 'https://d64gsuwffb70l.cloudfront.net/6a18701749efbfb7c3f35d89_1779986932694_df46e3b9.jpg',
  jordan: 'https://d64gsuwffb70l.cloudfront.net/6a18701749efbfb7c3f35d89_1779986950242_08bd0357.jpg',
  lateNightSoul: 'https://d64gsuwffb70l.cloudfront.net/6a18701749efbfb7c3f35d89_1779986969747_0621f927.jpg',
  flowers: 'https://d64gsuwffb70l.cloudfront.net/6a18701749efbfb7c3f35d89_1779986988018_572a0201.jpg',
};

// SoundHelix free MP3 samples — used for in-shell audio playback demo
const SH = (n: number) => `https://www.soundhelix.com/examples/mp3/SoundHelix-Song-${n}.mp3`;

// ─── Master track catalog ──────────────────────────────
export const TRACKS: Record<string, Track> = {
  midnightVelvet: { id: 'midnight-velvet', title: 'Midnight Velvet', artist: 'Trey Trizzy', art: IMG.treyTrizzy, station: 'Neon Heartbreak Radio', src: SH(1) },
  memphisAfterDark: { id: 'memphis-after-dark', title: 'Memphis After Dark', artist: 'Blues • Soul • Classic', art: IMG.memphisAfterDark, station: 'Memphis Heat', src: SH(2) },
  treyTrizzyRadio: { id: 'trey-trizzy-radio', title: 'Trey Trizzy Radio', artist: 'Hip-Hop • Trap • Bangers', art: IMG.treyTrizzy, station: 'Trey Trizzy Radio', src: SH(3) },
  neonHeartbreak: { id: 'neon-heartbreak', title: 'Neon Heartbreak', artist: 'Pop • Indie • Heartfelt', art: IMG.neonHeartbreak, station: 'Neon Heartbreak Radio', src: SH(4) },
  fallingForYou: { id: 'falling-for-you', title: 'Falling For You', artist: 'Mila Rain', art: IMG.milaRain, station: 'Trey Trizzy Radio', src: SH(5) },
  outOfOrbit: { id: 'out-of-orbit', title: 'Out Of Orbit', artist: 'Miles Avalon', art: IMG.outOfOrbit, station: 'AI Radio', src: SH(6) },
  underCityLights: { id: 'under-city-lights', title: 'Under City Lights', artist: 'Noah Kade', art: IMG.noahKade, station: 'Trey Trizzy Radio', src: SH(7) },
  sixAmThoughts: { id: '6am-thoughts', title: '6AM Thoughts', artist: 'Trey Trizzy', art: IMG.treyTrizzy, station: 'Trey Trizzy Radio', src: SH(8) },
  instantDrop: { id: 'instant-drop', title: 'Instant Drop', artist: 'Zaylen', art: IMG.instantDrop, station: 'AI Radio', src: SH(9) },
  noLookingBack: { id: 'no-looking-back', title: 'No Looking Back', artist: 'Luna Rae', art: IMG.flowers, station: 'AI Radio', src: SH(10) },
  cityLights: { id: 'city-lights', title: 'City Lights', artist: 'Noah Kade', art: IMG.noahKade, station: 'Neon Heartbreak Radio', src: SH(11) },
  afterHours: { id: 'after-hours', title: 'After Hours', artist: 'Giveon', art: IMG.midnightVelvet, station: 'Late Night R&B', src: SH(12) },
  persuasion: { id: 'persuasion', title: 'Persuasion', artist: 'Brent Faiyaz', art: IMG.midnightDrive, station: 'Late Night R&B', src: SH(13) },
  dontCall: { id: 'dont-call', title: "Don't Call", artist: 'SZA', art: IMG.flowers, station: 'Late Night R&B', src: SH(14) },
  spinning: { id: 'spinning', title: 'Spinning', artist: 'Summer Walker', art: IMG.neonHeartbreak, station: 'Late Night R&B', src: SH(15) },
  aiRadio: { id: 'ai-radio', title: 'AI Radio For You', artist: 'Tradio AI', art: IMG.aiSphere, station: 'AI Radio', src: SH(16) },
  lateNightSoul: { id: 'late-night-soul', title: 'Late Night Soul Radio', artist: 'AI Preview', art: IMG.lateNightSoul, station: 'AI Preview', src: SH(1) },
};

export const FEATURED_STATIONS = [
  { id: 1, title: 'Midnight Velvet', tags: 'Soul • R&B • Late Night', img: IMG.midnightVelvet, track: TRACKS.midnightVelvet },
  { id: 2, title: 'Memphis After Dark', tags: 'Blues • Soul • Classic', img: IMG.memphisAfterDark, track: TRACKS.memphisAfterDark },
  { id: 3, title: 'Trey Trizzy Radio', tags: 'Hip-Hop • Trap • Bangers', img: IMG.treyTrizzy, track: TRACKS.treyTrizzyRadio },
  { id: 4, title: 'Neon Heartbreak', tags: 'Pop • Indie • Heartfelt', img: IMG.neonHeartbreak, track: TRACKS.neonHeartbreak },
];

export const ARTIST_STATIONS = [
  { id: 1, name: 'Kiana Lane', img: IMG.kianaLane, verified: true, track: TRACKS.fallingForYou },
  { id: 2, name: 'JAYE.', img: IMG.noahKade, verified: true, track: TRACKS.cityLights },
  { id: 3, name: 'Darius Cole', img: IMG.dariusCole, verified: true, track: TRACKS.treyTrizzyRadio },
  { id: 4, name: 'Mila Rain', img: IMG.milaRain, verified: true, track: TRACKS.fallingForYou },
];

export const INSTANT_RELEASES = [
  { id: 1, title: 'Instant Drop', artist: 'Zaylen', released: '2m ago', img: IMG.instantDrop, track: TRACKS.instantDrop },
  { id: 2, title: 'No Looking Back', artist: 'Luna Rae', released: '7m ago', img: IMG.flowers, track: TRACKS.noLookingBack },
  { id: 3, title: 'Out Of Orbit', artist: 'Miles Avalon', released: '11m ago', img: IMG.outOfOrbit, track: TRACKS.outOfOrbit },
];

export const TRENDING = [
  { rank: 1, title: 'Under City Lights', artist: 'Noah Kade', delta: '24%', img: IMG.noahKade, track: TRACKS.underCityLights },
  { rank: 2, title: 'Falling For You', artist: 'Mila Rain', delta: '18%', img: IMG.milaRain, track: TRACKS.fallingForYou },
  { rank: 3, title: '6AM Thoughts', artist: 'Trey Trizzy', delta: '15%', img: IMG.treyTrizzy, track: TRACKS.sixAmThoughts },
];

export const ROTATION = [
  { n: 1, title: 'Falling For You', artist: 'Mila Rain', dur: '3:18', img: IMG.milaRain, track: TRACKS.fallingForYou },
  { n: 2, title: 'Out Of Orbit', artist: 'Miles Avalon', dur: '2:54', img: IMG.outOfOrbit, track: TRACKS.outOfOrbit },
  { n: 3, title: 'Memphis After Dark', artist: 'Blues • Soul • Classic', dur: '4:07', img: IMG.memphisAfterDark, track: TRACKS.memphisAfterDark },
  { n: 4, title: 'Under City Lights', artist: 'Noah Kade', dur: '3:21', img: IMG.noahKade, track: TRACKS.underCityLights },
];

// Search results
export const SEARCH_SONGS = [
  { ...TRACKS.afterHours, dur: '3:28' },
  { ...TRACKS.persuasion, dur: '2:49' },
  { ...TRACKS.dontCall, dur: '3:15' },
  { ...TRACKS.spinning, dur: '2:57' },
];

// Collections for Library
export const COLLECTIONS = [
  { title: 'Late Night Essentials', sub: '32 tracks • Updated 2d ago', img: IMG.midnightVelvet, tracks: [TRACKS.midnightVelvet, TRACKS.afterHours, TRACKS.fallingForYou] },
  { title: 'Heartbreak Hotel', sub: '24 tracks • Updated 5d ago', img: IMG.neonHeartbreak, tracks: [TRACKS.neonHeartbreak, TRACKS.dontCall, TRACKS.spinning] },
  { title: 'Morning Elevation', sub: '18 tracks • Updated 1w ago', img: IMG.flowers, tracks: [TRACKS.cityLights, TRACKS.underCityLights, TRACKS.outOfOrbit] },
];
