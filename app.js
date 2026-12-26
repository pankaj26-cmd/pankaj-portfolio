// SUMMIT // 24H — Pankaj Yadav (@pankaj26-cmd) Living Portfolio
// Copyright © 2026 Pankaj Yadav (pankaj26-cmd) · MIT License

const GITHUB_USER = 'pankaj26-cmd';
const COPYRIGHT_HOLDER = '© 2026 Pankaj Yadav (pankaj26-cmd)';

const CURATED_PROJECTS = [
  {
    name: 'UniversalCast', displayName: 'UniversalCast', version: 'v2.3.4', icon: '📡',
    peakTag: '01 · SIGNAL TOWER', peakX: 0.14, color: '#00E5FF',
    badge: 'MIT · Live', actionLabel: '⚡ Fire Live Cast Beam',
    language: 'C# / Kotlin', categories: ['android', 'windows', 'web', 'live'],
    license: 'MIT License',
    shortDesc: 'Free, encrypted screen mirroring across Windows, Android & any browser with live chat, voice mic & SHA-256 file transfers.',
    description: 'Free, open-source, offline-first and any-network screen mirroring for Windows 10/11, Android, and browsers with WebRTC HD P2P, Cloudflare Durable Objects E2EE relay, two-way live voice mic & chat, lossless SHA-256 file transfers, and MediaSession ±10s remote controls.',
    highlights: [
      'Direct LAN + global Cloudflare Durable Objects E2EE relay (₹0 forever)',
      'Zero-install browser streaming via shareable room link',
      'Two-way live voice mic talkback, chat, emojis & voice notes',
      'Direct MediaSession ±10s controls & tunneled PC keyboard shortcuts',
      'In-app self-updating Windows EXE & signed Android APK'
    ],
    tags: ['WebRTC', 'AES-256-GCM', 'Avalonia', 'Jetpack Compose', 'Cloudflare DO'],
    url: 'https://github.com/pankaj26-cmd/UniversalCast',
    homepage: 'https://universalcast-p2p.vercel.app',
    releaseUrl: 'https://github.com/pankaj26-cmd/UniversalCast/releases/latest',
    pushedAt: '2026-12-26T15:21:49Z'
  },
  {
    name: 'MonoClock', displayName: 'MonoClock', version: 'v3.3.1', icon: '🕰️',
    peakTag: '02 · OBSERVATORY DOME', peakX: 0.33, color: '#FBBF24',
    badge: 'MIT · 370 Faces', actionLabel: '🕰 Cycle Live Clock Face',
    language: 'Kotlin', categories: ['android'],
    license: 'MIT License',
    shortDesc: 'Pure-AMOLED (#000000) Android clock gallery with 370 live animated faces, AOD screensaver, DreamService & live wallpaper.',
    description: 'Pure-AMOLED (#000000) Android live clock gallery, Always-On Lock Screensaver (AOD), System DreamService, and Home/Lock Live Wallpaper featuring 370 real-time animated clock faces across 20 categories engineered for minimal battery drain.',
    highlights: [
      '370 real-time animated pure-black AMOLED clock faces',
      '20 distinct curated categories with live preview',
      'Works as AOD screensaver, DreamService & live wallpaper',
      '2.5s animated orbital launch splash & minimal battery drain'
    ],
    tags: ['Android', 'Kotlin', 'AMOLED', 'Live Wallpaper', 'DreamService'],
    url: 'https://github.com/pankaj26-cmd/MonoClock',
    homepage: '', releaseUrl: '',
    pushedAt: '2026-12-15T10:37:26Z'
  },
  {
    name: 'limit-crosses', displayName: 'Limit Crosses', version: 'v2.3.1', icon: '⏳',
    peakTag: '03 · ZEN TORII GATE', peakX: 0.51, color: '#34D399',
    badge: 'MIT · Wellbeing', actionLabel: '🌧 Toggle Focus Rain',
    language: 'Kotlin', categories: ['android', 'live'],
    license: 'MIT License',
    shortDesc: 'Android digital wellbeing app enforcing ONE shared daily time budget across all social media apps to resist easy bypasses.',
    description: 'Native Android digital wellbeing application enforcing a single shared daily time budget across multiple social media platforms instead of easily bypassed per-app timers.',
    highlights: [
      'One shared daily budget across distracting social apps',
      'Built with Kotlin, Jetpack Compose & Material 3 (Android 8+)',
      'Hardened against quick bypasses with strong lock rules',
      'Includes privacy/data-flow docs and automated tests'
    ],
    tags: ['Digital Wellbeing', 'Kotlin', 'Jetpack Compose', 'Material 3'],
    url: 'https://github.com/pankaj26-cmd/limit-crosses',
    homepage: '', releaseUrl: 'https://github.com/pankaj26-cmd/limit-crosses/releases/latest',
    pushedAt: '2026-12-09T05:20:40Z'
  },
  {
    name: 'ai-purge-studio', displayName: 'AI Purge Studio', version: 'v2.0.0', icon: '🛡️',
    peakTag: '04 · PRISM LAB', peakX: 0.69, color: '#C084FC',
    badge: 'MIT · Privacy', actionLabel: '🔮 Trigger X-Ray Scan',
    language: 'HTML / Python', categories: ['android', 'windows', 'web'],
    license: 'MIT License',
    shortDesc: '100% local privacy studio to strip C2PA manifests, IPTC AI tags & disrupt invisible SynthID watermarks in photos & videos.',
    description: 'Local-first privacy studio to strip C2PA manifests, IPTC generative AI tags, and disrupt invisible SynthID watermarks from photos & videos on Windows PC (Web + CLI) and Android (signed native APK + offline HTML).',
    highlights: [
      '100% local & private — zero media files ever leave your device',
      'Windows Web + CLI, signed Android APK & portable offline HTML',
      'Supports both photo & video metadata scrubbing'
    ],
    tags: ['Privacy', 'Python', 'Offline HTML', 'Android APK'],
    url: 'https://github.com/pankaj26-cmd/ai-purge-studio',
    homepage: '', releaseUrl: '',
    pushedAt: '2026-12-07T11:59:09Z'
  },
  {
    name: 'dot-clock', displayName: 'Dot Clock', version: 'v1.0', icon: '🔴',
    peakTag: '05 · CLIFF MONOLITH', peakX: 0.87, color: '#FF4D4D',
    badge: 'MIT · © 2026', actionLabel: '🛡 Pulse Copyright Seal',
    language: 'Kotlin', categories: ['android'],
    license: 'MIT License',
    shortDesc: 'Bold Nothing-inspired full-screen landscape black & white clock companion and red-dot live wallpaper for Android.',
    description: 'Minimalist Android live-wallpaper companion with a bold full-screen landscape black clock, crisp white typography, and signature Nothing-inspired red dot accent.',
    highlights: [
      'Immersive full-screen black & white landscape clock display',
      'Signature dot-pattern live wallpaper with red accent',
      'Ultra-lightweight native Kotlin companion app'
    ],
    tags: ['Android', 'Kotlin', 'Nothing OS', 'Live Wallpaper'],
    url: 'https://github.com/pankaj26-cmd/dot-clock',
    homepage: '', releaseUrl: '',
    pushedAt: '2026-11-18T13:47:44Z'
  },
  {
    name: 'pankaj-portfolio', displayName: 'SUMMIT // 24H Portfolio', version: 'v1.0', icon: '🏔️',
    language: 'HTML / CSS / JS', categories: ['web', 'live'],
    license: 'MIT License',
    shortDesc: 'Living 24-hour interactive Himalayan portfolio with real-time sky, weather VFX, hover monument tooltips, SFX & focus timer.',
    description: 'Interactive personal portfolio website of Pankaj Yadav (@pankaj26-cmd) featuring a real-time 24-hour Himalayan canvas world, weather VFX (Aurora/Rain/Storm), hover project tooltips, 5/5 collectible relics, Web Audio SFX, Pomodoro focus timer, and live GitHub API auto-sync.',
    highlights: [
      'Real-time 24-hour sky engine + Aurora, Rain & Storm VFX',
      'Hover any mountain monument for instant project summary & tags',
      '5/5 persistent collectible relics, Web Audio SFX & Focus Timer',
      'Hosted ₹0 forever on Vercel Hobby with auto-deploy from GitHub'
    ],
    tags: ['HTML5 Canvas', 'Web Audio', 'GitHub API', 'Vercel Hobby'],
    url: 'https://github.com/pankaj26-cmd/pankaj-portfolio',
    homepage: 'https://pankaj-portfolio-chi-dusky.vercel.app',
    releaseUrl: '',
    pushedAt: '2026-12-26T16:33:00Z'
  }
];

const MONUMENTS = CURATED_PROJECTS.slice(0, 5);
let allProjects = [...CURATED_PROJECTS];
let activeFilter = 'all';
let searchQuery = '';

// Living World State
const canvas = document.getElementById('summitCanvas');
const ctx = canvas.getContext('2d');
const $ = (s) => document.querySelector(s);

const nowInit = new Date();
let minutes = nowInit.getHours() * 60 + nowInit.getMinutes();
let useAutoClock = true;
let weather = 'aurora';
let worldScroll = 0.08;
let targetScroll = 0.08;
let activeIdx = 0;
let hoveredIdx = -1;
let clockFaceIdx = 0;
let beamPulse = 0, scanPulse = 0, vaultPulse = 0, lightning = 0;
let autoCruise = false;
let soundOn = false, audioCtx = null;
let time = 0;
let dragging = false, dragStartX = 0, dragStartScroll = 0;
let keys = {};
let monumentScreenPos = [];
let shootStar = null;

// Persistent collected relics
const collected = new Set(JSON.parse(localStorage.getItem('py_summit_relics') || '[]'));

const STARS = Array.from({ length: 160 }, (_, i) => ({
  x: ((i * 73) % 1000) / 1000, y: ((i * 41) % 520) / 1000,
  r: (i % 4 === 0) ? 2.1 : 1.1, ph: i * 1.7
}));
const RAIN = Array.from({ length: 120 }, () => ({ x: Math.random(), y: Math.random(), len: 13 + Math.random() * 14, sp: 0.7 + Math.random() * 0.6 }));
const FLIES = Array.from({ length: 30 }, (_, i) => ({ x: Math.random(), y: 0.56 + Math.random() * 0.34, ph: i * 0.9, sp: 0.5 + Math.random() * 0.6 }));

function escapeHtml(s) {
  return String(s || '').replace(/[&<>"']/g, m => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[m]));
}

function chime(freq = 540, dur = 0.16, type = 'sine') {
  if (!soundOn) return;
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const o = audioCtx.createOscillator(), g = audioCtx.createGain();
    o.type = type;
    o.frequency.setValueAtTime(freq, audioCtx.currentTime);
    o.frequency.exponentialRampToValueAtTime(freq * 1.32, audioCtx.currentTime + dur);
    g.gain.setValueAtTime(0.06, audioCtx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + dur);
    o.connect(g); g.connect(audioCtx.destination);
    o.start(); o.stop(audioCtx.currentTime + dur);
  } catch {}
}

function showToast(msg) {
  const el = $('#worldToast');
  el.textContent = msg;
  el.classList.remove('hidden');
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => el.classList.add('hidden'), 2600);
}

function collectRelic(idx) {
  const m = MONUMENTS[idx];
  if (!m) return;
  if (!collected.has(m.name)) {
    collected.add(m.name);
    localStorage.setItem('py_summit_relics', JSON.stringify([...collected]));
    if (collected.size === 5) {
      showToast('🏆 All 5 Mountain Relics Unlocked!');
      chime(784, 0.35);
    } else {
      showToast(`✨ Discovered ${m.displayName} (${collected.size}/5)`);
      chime(587, 0.18);
    }
  }
  $('#relicCounter').textContent = `RELICS ${collected.size} / 5`;
}

function lerp(a, b, t) { return a + (b - a) * t; }
function mixRGB(c1, c2, t) { return `rgb(${Math.round(lerp(c1[0],c2[0],t))},${Math.round(lerp(c1[1],c2[1],t))},${Math.round(lerp(c1[2],c2[2],t))})`; }
function getSky(min) {
  const h = min / 60;
  if (h < 5.5) return { top:[6,10,28], mid:[18,24,64], hor:[38,40,94], night:1, label:'Midnight' };
  if (h < 7.5) {
    const t = (h - 5.5) / 2;
    return { top:[lerp(6,28,t),lerp(10,58,t),lerp(28,118,t)], mid:[lerp(18,160,t),lerp(24,84,t),lerp(64,120,t)], hor:[lerp(38,255,t),lerp(40,148,t),lerp(94,82,t)], night:1-t, label:'Dawn' };
  }
  if (h < 16.5) return { top:[22,86,168], mid:[70,152,226], hor:[186,226,255], night:0, label:'Daylight' };
  if (h < 19.2) {
    const t = (h - 16.5) / 2.7;
    return { top:[lerp(22,22,t),lerp(86,24,t),lerp(168,62,t)], mid:[lerp(70,196,t),lerp(152,78,t),lerp(226,96,t)], hor:[lerp(186,255,t),lerp(226,118,t),lerp(255,48,t)], night:t*0.75, label:'Sunset' };
  }
  return { top:[8,12,34], mid:[20,30,72], hor:[44,58,108], night:0.95, label:'Dusk' };
}

function drawRidge(W, H, camX, parallax, baseH, amp, freq, seed, color) {
  ctx.fillStyle = color; ctx.beginPath(); ctx.moveTo(0, H);
  for (let sx = -10; sx <= W + 24; sx += 24) {
    const wx = sx + camX * parallax;
    const y = baseH - Math.abs(Math.sin(wx*freq + seed))*amp - Math.sin(wx*freq*2.3 + seed*1.9)*(amp*0.26) - Math.cos(wx*freq*0.55 + seed)*(amp*0.2);
    ctx.lineTo(sx, y);
  }
  ctx.lineTo(W, H); ctx.closePath(); ctx.fill();
}

function drawMonument(m, sx, groundY, t, isFocused, isHovered) {
  ctx.save();
  const boost = isHovered ? 1.1 : (isFocused ? 1.04 : 1.0);
  ctx.translate(sx, groundY);
  ctx.scale(boost, boost);
  ctx.translate(-sx, -groundY);

  // Light pillar beacon
  const bg = ctx.createLinearGradient(sx, groundY, sx, groundY - 220);
  bg.addColorStop(0, m.color + (isHovered ? '88' : (isFocused ? '60' : '2E')));
  bg.addColorStop(1, 'transparent');
  ctx.fillStyle = bg;
  ctx.fillRect(sx - (isHovered ? 28 : 16), groundY - 220, isHovered ? 56 : 32, 220);

  ctx.shadowColor = m.color;
  ctx.shadowBlur = isHovered ? 30 : (isFocused ? 20 : 10);

  if (m.name === 'UniversalCast') {
    ctx.strokeStyle = '#00E5FF'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(sx-20, groundY); ctx.lineTo(sx, groundY-108); ctx.lineTo(sx+20, groundY); ctx.stroke();
    ctx.fillStyle = '#00E5FF'; ctx.beginPath(); ctx.arc(sx, groundY-112, 9, 0, Math.PI*2); ctx.fill();
    for (let i=0;i<3;i++){
      const p = (t*0.85 + i/3) % 1;
      ctx.globalAlpha = (1-p)*0.85;
      ctx.strokeStyle = '#00E5FF'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.arc(sx, groundY-112, 16 + p*62, 0, Math.PI*2); ctx.stroke();
    }
    ctx.globalAlpha = 1;
  } else if (m.name === 'MonoClock') {
    ctx.fillStyle = '#1E293B'; ctx.fillRect(sx-28, groundY-48, 56, 48);
    ctx.fillStyle = '#05080F'; ctx.strokeStyle = '#FBBF24'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(sx, groundY-76, 38, 0, Math.PI*2); ctx.fill(); ctx.stroke();
    if (clockFaceIdx % 3 === 0) {
      const sa = t*1.4 - Math.PI/2, ma = t*0.25 - Math.PI/2;
      ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(sx,groundY-76); ctx.lineTo(sx+Math.cos(ma)*20,groundY-76+Math.sin(ma)*20); ctx.stroke();
      ctx.strokeStyle = '#FF4D4D'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(sx,groundY-76); ctx.lineTo(sx+Math.cos(sa)*29,groundY-76+Math.sin(sa)*29); ctx.stroke();
    } else if (clockFaceIdx % 3 === 1) {
      ctx.shadowBlur = 0; ctx.fillStyle = '#FBBF24'; ctx.font = '800 15px JetBrains Mono,monospace'; ctx.textAlign = 'center';
      ctx.fillText(`${String(Math.floor(minutes/60)).padStart(2,'0')}:${String(Math.floor(minutes%60)).padStart(2,'0')}`, sx, groundY-71);
    } else {
      for (let i=0;i<12;i++){
        const a=(i/12)*Math.PI*2 + t*0.6;
        ctx.fillStyle = i%3===0 ? '#FF4D4D' : '#FBBF24';
        ctx.beginPath(); ctx.arc(sx+Math.cos(a)*26, groundY-76+Math.sin(a)*26, 3, 0, Math.PI*2); ctx.fill();
      }
    }
  } else if (m.name === 'limit-crosses') {
    ctx.fillStyle = '#34D399';
    ctx.fillRect(sx-28, groundY-84, 9, 84);
    ctx.fillRect(sx+19, groundY-84, 9, 84);
    ctx.fillRect(sx-42, groundY-94, 84, 11);
    ctx.fillRect(sx-32, groundY-68, 64, 8);
    ctx.fillStyle = '#064E3B'; ctx.beginPath(); ctx.arc(sx, groundY-38, 12 + Math.sin(t*2)*2.5, 0, Math.PI*2); ctx.fill();
  } else if (m.name === 'ai-purge-studio') {
    const bob = Math.sin(t*2.2)*9;
    ctx.fillStyle = 'rgba(192,132,252,0.35)'; ctx.strokeStyle = '#C084FC'; ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.moveTo(sx, groundY-122+bob); ctx.lineTo(sx+30, groundY-74+bob);
    ctx.lineTo(sx, groundY-30+bob); ctx.lineTo(sx-30, groundY-74+bob);
    ctx.closePath(); ctx.fill(); ctx.stroke();
  } else {
    ctx.fillStyle = '#0A0D12';
    ctx.strokeStyle = vaultPulse > 0 ? '#34D399' : '#FF4D4D'; ctx.lineWidth = 3.2;
    ctx.fillRect(sx-22, groundY-106, 44, 106);
    ctx.strokeRect(sx-22, groundY-106, 44, 106);
    ctx.fillStyle = '#FF2E2E';
    ctx.beginPath(); ctx.arc(sx, groundY-74, 10 + Math.sin(t*3)*1.5, 0, Math.PI*2); ctx.fill();
    ctx.shadowBlur = 0; ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 10px JetBrains Mono,monospace'; ctx.textAlign = 'center';
    ctx.fillText('©2026', sx, groundY-28);
  }

  // Label pill underneath monument
  ctx.shadowBlur = 0;
  ctx.fillStyle = isHovered ? m.color : 'rgba(6,10,20,0.88)';
  ctx.strokeStyle = m.color;
  ctx.lineWidth = isHovered || isFocused ? 2.2 : 1.2;
  ctx.beginPath(); ctx.roundRect(sx-62, groundY+12, 124, 28, 14); ctx.fill(); ctx.stroke();
  ctx.fillStyle = isHovered ? '#05101A' : '#FFFFFF';
  ctx.font = '700 11.5px Inter,system-ui,sans-serif'; ctx.textAlign = 'center';
  ctx.fillText(m.displayName, sx, groundY+30);
  ctx.restore();
}

function updateTooltip() {
  // Handled cleanly by the single hover-activated #monumentCard pop-up
}

function renderWorld() {
  const rect = canvas.getBoundingClientRect();
  const W = rect.width || 1200, H = rect.height || 620;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  if (canvas.width !== Math.floor(W*dpr) || canvas.height !== Math.floor(H*dpr)) {
    canvas.width = Math.floor(W*dpr); canvas.height = Math.floor(H*dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  const pal = getSky(minutes);
  const sky = ctx.createLinearGradient(0, 0, 0, H*0.8);
  sky.addColorStop(0, mixRGB(pal.top, pal.top, 0));
  sky.addColorStop(0.55, mixRGB(pal.mid, pal.mid, 0));
  sky.addColorStop(1, mixRGB(pal.hor, pal.hor, 0));
  ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);

  if (pal.night > 0.15) {
    for (const s of STARS) {
      ctx.globalAlpha = pal.night * (0.42 + 0.58 * Math.sin(time*2 + s.ph));
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath(); ctx.arc(s.x*W, s.y*H, s.r, 0, Math.PI*2); ctx.fill();
    }
    ctx.globalAlpha = 1;
    if (!shootStar && Math.random() < 0.006) shootStar = { x: Math.random()*0.8*W, y: Math.random()*0.25*H, life: 1 };
    if (shootStar) {
      ctx.strokeStyle = `rgba(255,255,255,${shootStar.life})`; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(shootStar.x, shootStar.y); ctx.lineTo(shootStar.x-54, shootStar.y-22); ctx.stroke();
      shootStar.x += 12; shootStar.y += 5; shootStar.life -= 0.038;
      if (shootStar.life <= 0) shootStar = null;
    }
  }

  if (weather === 'aurora' && pal.night > 0.1) {
    for (let i=0;i<3;i++){
      const ag = ctx.createLinearGradient(0, 20, 0, H*0.5);
      ag.addColorStop(0,'transparent');
      ag.addColorStop(0.5, i===1 ? 'rgba(0,229,255,0.24)' : 'rgba(52,211,153,0.22)');
      ag.addColorStop(1,'transparent');
      ctx.fillStyle = ag; ctx.beginPath(); ctx.moveTo(0, H*0.5);
      for (let x=0;x<=W;x+=36) ctx.lineTo(x, H*0.18 + i*28 + Math.sin(x*0.006 + time*(0.5+i*0.15) + i)*36);
      ctx.lineTo(W, H*0.5); ctx.closePath(); ctx.fill();
    }
  }

  const isDay = minutes >= 360 && minutes <= 1120;
  const cx = W*(0.12 + (minutes/1440)*0.76);
  const cy = H*(0.5 - Math.sin((minutes/1440)*Math.PI)*0.34);
  const cg = ctx.createRadialGradient(cx, cy, 8, cx, cy, 95);
  cg.addColorStop(0, isDay?'#FFFBEB':'#E0F2FE');
  cg.addColorStop(0.35, isDay?'rgba(255,180,80,0.65)':'rgba(148,197,255,0.45)');
  cg.addColorStop(1, 'transparent');
  ctx.fillStyle = cg; ctx.beginPath(); ctx.arc(cx, cy, 95, 0, Math.PI*2); ctx.fill();
  ctx.fillStyle = isDay?'#FEF3C7':'#F1F5F9';
  ctx.beginPath(); ctx.arc(cx, cy, isDay?24:18, 0, Math.PI*2); ctx.fill();

  const worldW = Math.max(W * 1.45, 1180);
  const camX = worldScroll * (worldW - W);
  const sh = pal.night;
  drawRidge(W, H, camX, 0.14, H*0.54, 96, 0.0036, 0.8, mixRGB([96,128,176],[18,28,56],sh));
  drawRidge(W, H, camX, 0.28, H*0.62, 102, 0.0046, 2.1, mixRGB([62,92,126],[14,22,42],sh));
  drawRidge(W, H, camX, 0.48, H*0.70, 76, 0.0055, 3.7, mixRGB([40,68,78],[10,17,32],sh));
  drawRidge(W, H, camX, 0.78, H*0.78, 42, 0.007, 5.2, mixRGB([26,48,46],[7,12,24],sh));

  const groundY = H * 0.60;
  const gg = ctx.createLinearGradient(0, groundY, 0, H);
  gg.addColorStop(0, mixRGB([32,52,48],[10,15,28],sh));
  gg.addColorStop(1, '#060A15');
  ctx.fillStyle = gg; ctx.fillRect(0, groundY, W, H - groundY);

  // Glowing summit trail line
  ctx.strokeStyle = 'rgba(0,229,255,0.45)'; ctx.lineWidth = 2.5; ctx.setLineDash([8, 8]);
  ctx.beginPath();
  MONUMENTS.forEach((m, i) => {
    const sx = m.peakX * worldW - camX;
    if (i===0) ctx.moveTo(sx, groundY); else ctx.lineTo(sx, groundY);
  });
  ctx.stroke(); ctx.setLineDash([]);

  // Action FX pulses
  if (beamPulse > 0) {
    const x1 = MONUMENTS[0].peakX * worldW - camX;
    const x2 = MONUMENTS[1].peakX * worldW - camX;
    ctx.save(); ctx.strokeStyle = '#00E5FF'; ctx.lineWidth = 5 * beamPulse;
    ctx.shadowColor = '#00E5FF'; ctx.shadowBlur = 24;
    ctx.beginPath(); ctx.moveTo(x1, groundY-112); ctx.quadraticCurveTo((x1+x2)/2, groundY-240, x2, groundY-76); ctx.stroke();
    ctx.restore();
  }
  if (scanPulse > 0) {
    const sx = MONUMENTS[3].peakX * worldW - camX;
    ctx.save(); ctx.strokeStyle = `rgba(192,132,252,${scanPulse})`; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(sx, groundY-74, (1-scanPulse)*280 + 24, 0, Math.PI*2); ctx.stroke();
    ctx.restore();
  }
  if (vaultPulse > 0) {
    const sx = MONUMENTS[4].peakX * worldW - camX;
    ctx.save(); ctx.strokeStyle = `rgba(52,211,153,${vaultPulse})`; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.arc(sx, groundY-55, (1-vaultPulse)*260 + 24, 0, Math.PI*2); ctx.stroke();
    ctx.restore();
  }

  monumentScreenPos = MONUMENTS.map((m, i) => {
    const sx = m.peakX * worldW - camX;
    drawMonument(m, sx, groundY, time, i === activeIdx, i === hoveredIdx);
    return { x: sx, y: groundY };
  });

  if (pal.night > 0.3 && weather !== 'rain') {
    for (const f of FLIES) {
      const fx = ((f.x*W + Math.sin(time*f.sp + f.ph)*28) + W) % W;
      const fy = f.y*H + Math.cos(time*1.1 + f.ph)*14;
      ctx.globalAlpha = 0.4 + 0.55*Math.sin(time*3.2 + f.ph);
      ctx.fillStyle = '#FDE68A';
      ctx.beginPath(); ctx.arc(fx, fy, 2.3, 0, Math.PI*2); ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  if (weather === 'rain' || weather === 'storm') {
    ctx.strokeStyle = 'rgba(186,230,253,0.48)'; ctx.lineWidth = 1.4;
    ctx.beginPath();
    for (const r of RAIN) {
      const rx = r.x*W, ry = r.y*H;
      ctx.moveTo(rx, ry); ctx.lineTo(rx-5, ry+r.len);
      r.y += r.sp*0.03; r.x -= 0.004;
      if (r.y > 1) { r.y = 0; r.x = Math.random(); }
      if (r.x < 0) r.x = 1;
    }
    ctx.stroke();
    if (weather === 'storm' && lightning <= 0 && Math.random() < 0.007) { lightning = 1; chime(120, 0.25); }
    if (lightning > 0) {
      ctx.fillStyle = `rgba(224,242,254,${lightning * 0.3})`;
      ctx.fillRect(0, 0, W, H); lightning -= 0.08;
    }
  }

  const hh = String(Math.floor(minutes/60)).padStart(2,'0');
  const mm = String(Math.floor(minutes%60)).padStart(2,'0');
  $('#hourReadout').textContent = `${hh}:${mm}`;
  $('#skyStatus').textContent = `${hh}:${mm} · ${pal.label.toUpperCase()} · ${weather.toUpperCase()}`;
  updateTooltip(rect);
}

function selectMonument(i, focusScroll = true) {
  activeIdx = i;
  const m = MONUMENTS[i];
  if (focusScroll) targetScroll = Math.max(0, Math.min(1, (m.peakX - 0.14) / 0.72));
  $('#mTag').textContent = m.peakTag;
  $('#mTag').style.color = m.color;
  $('#mTitle').textContent = `${m.displayName} ${m.version}`;
  $('#mBadge').textContent = m.badge;
  $('#mDesc').textContent = m.shortDesc;
  $('#mActionBtn').textContent = m.actionLabel;
  $('#mActionBtn').style.background = m.color;
  $('#mRepoLink').href = m.url;
  const liveEl = $('#mLiveLink');
  if (m.homepage) { liveEl.href = m.homepage; liveEl.classList.remove('hidden'); }
  else if (m.releaseUrl) { liveEl.href = m.releaseUrl; liveEl.textContent = 'Release ↗'; liveEl.classList.remove('hidden'); }
  else liveEl.classList.add('hidden');
  $('#mFeedback').textContent = '';
  collectRelic(i);
  renderPins();
}

function renderPins() {
  const wrap = $('#pinButtons');
  wrap.innerHTML = MONUMENTS.map((m, i) => `
    <button type="button" data-i="${i}" class="pin-btn ${i===activeIdx?'active':''}">${collected.has(m.name)?'✓ ':''}${m.displayName}</button>
  `).join('');
  wrap.querySelectorAll('button').forEach(b => b.addEventListener('click', () => {
    autoCruise = false; $('#btnCruise').textContent = '▶ Cruise';
    selectMonument(Number(b.dataset.i), true);
  }));
}

// Projects Grid below the world
function renderProjects() {
  const grid = $('#projectsGrid');
  const filtered = allProjects.filter(p => {
    if (activeFilter !== 'all' && !p.categories.includes(activeFilter)) return false;
    if (!searchQuery) return true;
    return [p.displayName, p.shortDesc, p.description, p.language, ...(p.tags || [])].join(' ').toLowerCase().includes(searchQuery);
  });
  if (!filtered.length) {
    grid.innerHTML = `<div class="panel" style="grid-column:1/-1;text-align:center;">No matching projects found.</div>`;
    return;
  }
  grid.innerHTML = filtered.map(p => {
    const idx = allProjects.indexOf(p);
    return `
      <article class="project-card" tabindex="0" data-idx="${idx}">
        <div class="project-top">
          <div class="project-icon">${escapeHtml(p.icon)}</div>
          <div style="display:flex;gap:5px;flex-wrap:wrap;justify-content:flex-end;">
            ${p.version ? `<span class="lang-tag">${escapeHtml(p.version)}</span>` : ''}
            <span class="lang-tag">${escapeHtml(p.language)}</span>
          </div>
        </div>
        <h3>${escapeHtml(p.displayName)}</h3>
        <p class="project-short">${escapeHtml(p.shortDesc || p.description)}</p>
        <div class="project-hover-extra">
          ${escapeHtml((p.highlights && p.highlights[0]) || 'Click for full specs, downloads & MIT copyright notice.')}
        </div>
        <div class="tag-cloud">${(p.tags || []).slice(0, 4).map(t => `<span>${escapeHtml(t)}</span>`).join('')}</div>
        <div class="project-foot">
          <span class="mono">${escapeHtml(p.license)} · © 2026</span>
          <div class="project-links">
            ${p.homepage ? `<a href="${escapeHtml(p.homepage)}" target="_blank" rel="noopener noreferrer" data-stop>Live ↗</a>` : ''}
            ${p.releaseUrl ? `<a href="${escapeHtml(p.releaseUrl)}" target="_blank" rel="noopener noreferrer" data-stop>Release ↗</a>` : ''}
            <a href="${escapeHtml(p.url)}" target="_blank" rel="noopener noreferrer" data-stop>GitHub ↗</a>
          </div>
        </div>
      </article>
    `;
  }).join('');

  grid.querySelectorAll('.project-card').forEach(card => {
    const open = () => openModal(allProjects[Number(card.dataset.idx)]);
    card.addEventListener('click', e => { if (!e.target.closest('[data-stop]')) open(); });
    card.addEventListener('keydown', e => { if (e.key==='Enter' || e.key===' ') { e.preventDefault(); open(); } });
  });
  $('#statRepos').textContent = String(allProjects.length);
  const allChip = document.querySelector('.filter-chip[data-filter="all"]');
  if (allChip) allChip.textContent = `All (${allProjects.length})`;
}

function renderLicenseTable() {
  $('#licenseTableBody').innerHTML = allProjects.map(p => `
    <tr>
      <td><a href="${escapeHtml(p.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(p.displayName)}</a></td>
      <td class="mono">${escapeHtml(p.language)}</td>
      <td>${escapeHtml(COPYRIGHT_HOLDER)}</td>
      <td><a href="${escapeHtml(p.url)}/blob/main/LICENSE" target="_blank" rel="noopener noreferrer">${escapeHtml(p.license || 'MIT License')}</a></td>
    </tr>
  `).join('');
}

function openModal(p) {
  if (!p) return;
  $('#modalTitle').textContent = `${p.icon} ${p.displayName}`;
  $('#modalDesc').textContent = p.description;
  $('#modalBadges').innerHTML = `
    ${p.version ? `<span class="lang-tag">${escapeHtml(p.version)}</span>` : ''}
    <span class="lang-tag">${escapeHtml(p.language)}</span>
    <span class="lang-tag">${escapeHtml(p.license)}</span>
  `;
  $('#modalHighlights').innerHTML = (p.highlights && p.highlights.length)
    ? `<ul>${p.highlights.map(h => `<li>${escapeHtml(h)}</li>`).join('')}</ul>`
    : `<p class="muted" style="margin:0;">Open-source project by Pankaj Yadav (@pankaj26-cmd).</p>`;
  $('#modalCopyright').textContent = `Copyright ${COPYRIGHT_HOLDER} · ${p.license}`;
  $('#modalActions').innerHTML = `
    <a class="btn-solid-cyan" href="${escapeHtml(p.url)}" target="_blank" rel="noopener noreferrer">View Repository ↗</a>
    ${p.homepage ? `<a class="btn-glass" href="${escapeHtml(p.homepage)}" target="_blank" rel="noopener noreferrer">Open Live App ↗</a>` : ''}
    ${p.releaseUrl ? `<a class="btn-glass" href="${escapeHtml(p.releaseUrl)}" target="_blank" rel="noopener noreferrer">Latest Release ↗</a>` : ''}
  `;
  $('#projectModal').classList.remove('hidden');
}

// Live GitHub API auto-sync
async function syncGitHub() {
  try {
    const [uRes, rRes] = await Promise.all([
      fetch(`https://api.github.com/users/${GITHUB_USER}`, { headers: { Accept: 'application/vnd.github+json' } }),
      fetch(`https://api.github.com/users/${GITHUB_USER}/repos?per_page=100&sort=pushed`, { headers: { Accept: 'application/vnd.github+json' } })
    ]);
    if (uRes.ok) {
      const u = await uRes.json();
      if (u.created_at) $('#statSince').textContent = String(new Date(u.created_at).getFullYear());
    }
    if (rRes.ok) {
      const repos = await rRes.json();
      const map = new Map(CURATED_PROJECTS.map(p => [p.name.toLowerCase(), { ...p }]));
      for (const r of repos) {
        if (r.fork || r.private) continue;
        const key = r.name.toLowerCase();
        if (map.has(key)) {
          const item = map.get(key);
          item.pushedAt = r.pushed_at || item.pushedAt;
          if (r.license && r.license.name && r.license.name !== 'Other') item.license = r.license.name;
        } else {
          const lang = r.language || 'Code';
          map.set(key, {
            name: r.name, displayName: r.name, version: '', icon: '💻', language: lang,
            categories: /kotlin|java/i.test(lang) ? ['android'] : (/c#/i.test(lang) ? ['windows'] : ['web']),
            license: (r.license && r.license.name) || 'MIT License',
            shortDesc: r.description || 'Open-source project created by Pankaj Yadav (@pankaj26-cmd).',
            description: r.description || 'Open-source project created by Pankaj Yadav (@pankaj26-cmd).',
            highlights: [], tags: [lang, 'Open Source'],
            url: r.html_url, homepage: r.homepage || '', releaseUrl: '', pushedAt: r.pushed_at
          });
        }
      }
      allProjects = [...map.values()].sort((a, b) => new Date(b.pushedAt || 0) - new Date(a.pushedAt || 0));
      renderProjects();
      renderLicenseTable();
    }
  } catch {}
}

// Pomodoro Focus Timer
let pomoRunning = false, pomoSec = 25 * 60, pomoInterval = null;
function updatePomoUI() {
  const m = String(Math.floor(pomoSec/60)).padStart(2,'0');
  const s = String(pomoSec%60).padStart(2,'0');
  $('#pomoTime').textContent = `${m}:${s}`;
}

// Event Wiring
document.addEventListener('DOMContentLoaded', () => {
  $('#relicCounter').textContent = `RELICS ${collected.size} / 5`;

  // Monument hover hit-test — #monumentCard ONLY appears when hovering a project monument!
  let cardHideTimer = null;
  let isCardHovered = false;
  const monCard = $('#monumentCard');

  function cancelCardHide() {
    if (cardHideTimer) { clearTimeout(cardHideTimer); cardHideTimer = null; }
  }
  function scheduleCardHide() {
    cancelCardHide();
    cardHideTimer = setTimeout(() => {
      if (hoveredIdx < 0 && !isCardHovered) monCard.classList.add('hidden');
    }, 240);
  }
  function showMonumentPopup(i) {
    cancelCardHide();
    activeIdx = i;
    const m = MONUMENTS[i];
    $('#mTag').textContent = m.peakTag;
    $('#mTag').style.color = m.color;
    $('#mTitle').textContent = `${m.displayName} ${m.version}`;
    $('#mBadge').textContent = m.badge;
    $('#mDesc').textContent = m.shortDesc;
    $('#mActionBtn').textContent = m.actionLabel;
    $('#mActionBtn').style.background = m.color;
    $('#mRepoLink').href = m.url;
    const liveEl = $('#mLiveLink');
    if (m.homepage) { liveEl.href = m.homepage; liveEl.textContent = 'Live App ↗'; liveEl.classList.remove('hidden'); }
    else if (m.releaseUrl) { liveEl.href = m.releaseUrl; liveEl.textContent = 'Release ↗'; liveEl.classList.remove('hidden'); }
    else liveEl.classList.add('hidden');
    $('#mFeedback').textContent = '';
    monCard.style.borderColor = m.color;
    monCard.classList.remove('hidden');
    renderPins();
  }

  monCard.addEventListener('pointerenter', () => { isCardHovered = true; cancelCardHide(); });
  monCard.addEventListener('pointerleave', () => { isCardHovered = false; scheduleCardHide(); });

  canvas.addEventListener('pointermove', e => {
    const r = canvas.getBoundingClientRect();
    const mx = e.clientX - r.left, my = e.clientY - r.top;
    if (dragging) {
      autoCruise = false;
      targetScroll = Math.max(0, Math.min(1, dragStartScroll - (e.clientX - dragStartX) / 680));
      hoveredIdx = -1;
      scheduleCardHide();
      return;
    }
    let found = -1, bestD = 76;
    monumentScreenPos.forEach((p, i) => {
      const d = Math.abs(mx - p.x);
      if (d < bestD && my >= p.y - 165 && my <= p.y + 48) { bestD = d; found = i; }
    });
    if (found !== hoveredIdx) {
      hoveredIdx = found;
      canvas.style.cursor = found >= 0 ? 'pointer' : 'grab';
      if (found >= 0) {
        chime(460 + found * 55, 0.08);
        showMonumentPopup(found);
      } else {
        scheduleCardHide();
      }
    }
  });
  canvas.addEventListener('pointerleave', () => { hoveredIdx = -1; dragging = false; scheduleCardHide(); });
  canvas.addEventListener('pointerdown', e => { dragging = true; dragStartX = e.clientX; dragStartScroll = targetScroll; canvas.style.cursor = 'grabbing'; });
  window.addEventListener('pointerup', () => { dragging = false; canvas.style.cursor = hoveredIdx >= 0 ? 'pointer' : 'grab'; });
  canvas.addEventListener('click', e => {
    if (Math.abs(e.clientX - dragStartX) > 8) return;
    // Touch devices don't emit hover — hit-test monument directly at tap coordinates!
    const r = canvas.getBoundingClientRect();
    const mx = e.clientX - r.left, my = e.clientY - r.top;
    let tapped = hoveredIdx;
    if (tapped < 0) {
      let bestD = 78;
      monumentScreenPos.forEach((p, i) => {
        const d = Math.abs(mx - p.x);
        if (d < bestD && my >= p.y - 165 && my <= p.y + 48) { bestD = d; tapped = i; }
      });
    }
    if (tapped >= 0) {
      autoCruise = false; $('#btnCruise').textContent = '▶ Cruise';
      selectMonument(tapped, true);
      showMonumentPopup(tapped);
    } else {
      monCard.classList.add('hidden');
    }
  });
  canvas.addEventListener('wheel', e => {
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
      e.preventDefault(); autoCruise = false;
      targetScroll = Math.max(0, Math.min(1, targetScroll + e.deltaX * 0.0008));
    }
  }, { passive: false });

  // Active monument mini-action
  $('#mActionBtn').addEventListener('click', () => {
    const m = MONUMENTS[activeIdx];
    collectRelic(activeIdx);
    if (m.name === 'UniversalCast') { beamPulse = 1; chime(680, 0.24); $('#mFeedback').textContent = 'Encrypted P2P beam fired across the valley!'; }
    else if (m.name === 'MonoClock') { clockFaceIdx++; chime(540, 0.14); $('#mFeedback').textContent = ['Analog Face', 'Digital Face', 'Orbital Dots'][clockFaceIdx % 3]; }
    else if (m.name === 'limit-crosses') { weather = weather === 'rain' ? 'aurora' : 'rain'; $('#pomoWidget').classList.remove('hidden'); chime(440, 0.2); $('#mFeedback').textContent = 'Focus Timer opened + ambiance updated!'; }
    else if (m.name === 'ai-purge-studio') { scanPulse = 1; chime(720, 0.24); $('#mFeedback').textContent = 'X-Ray scan complete: 0 metadata leaked!'; }
    else { vaultPulse = 1; chime(820, 0.3); $('#mFeedback').textContent = '11/11 GitHub repos sealed © 2026!'; }
  });

  // Sky / Weather / Cruise controls
  $('#sunSlider').addEventListener('input', e => {
    useAutoClock = false; minutes = Number(e.target.value);
    document.querySelectorAll('.hr-btn').forEach(x => x.classList.remove('active'));
  });
  document.querySelectorAll('.hr-btn').forEach(b => b.addEventListener('click', () => {
    document.querySelectorAll('.hr-btn').forEach(x => x.classList.remove('active'));
    b.classList.add('active');
    if (b.dataset.hour === 'auto') {
      useAutoClock = true;
      const n = new Date(); minutes = n.getHours()*60 + n.getMinutes();
    } else {
      useAutoClock = false; minutes = Number(b.dataset.hour);
    }
    $('#sunSlider').value = String(minutes); chime(480, 0.12);
  }));
  document.querySelectorAll('.wx-btn').forEach(b => b.addEventListener('click', () => {
    document.querySelectorAll('.wx-btn').forEach(x => x.classList.remove('active'));
    b.classList.add('active'); weather = b.dataset.wx; chime(420, 0.12);
  }));
  $('#btnCruise').addEventListener('click', () => {
    autoCruise = !autoCruise;
    $('#btnCruise').textContent = autoCruise ? '⏸ Pause' : '▶ Cruise';
  });
  $('#btnSound').addEventListener('click', () => {
    soundOn = !soundOn;
    $('#btnSound').textContent = soundOn ? '🔊 SFX' : '🔇 SFX';
    if (soundOn) chime(580, 0.2);
  });

  // Mobile nav & misc
  const mobileBtn = $('#mobileMenuBtn');
  const mobileMenu = $('#mobileMenu');
  mobileBtn.addEventListener('click', () => {
    const isHidden = mobileMenu.classList.toggle('hidden');
    mobileBtn.setAttribute('aria-expanded', String(!isHidden));
    mobileBtn.setAttribute('aria-label', isHidden ? 'Open menu' : 'Close menu');
    mobileBtn.textContent = isHidden ? '☰' : '✕';
  });
  mobileMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    mobileMenu.classList.add('hidden');
    mobileBtn.setAttribute('aria-expanded', 'false');
    mobileBtn.setAttribute('aria-label', 'Open menu');
    mobileBtn.textContent = '☰';
  }));
  $('#copyHandleBtn').addEventListener('click', async () => {
    try { await navigator.clipboard.writeText('@pankaj26-cmd'); showToast('Copied @pankaj26-cmd!'); }
    catch { showToast('github.com/pankaj26-cmd'); }
  });
  $('#btnPomoToggle').addEventListener('click', () => $('#pomoWidget').classList.toggle('hidden'));
  $('#pomoClose').addEventListener('click', () => $('#pomoWidget').classList.add('hidden'));
  $('#pomoStart').addEventListener('click', () => {
    pomoRunning = !pomoRunning;
    $('#pomoStart').textContent = pomoRunning ? 'Pause' : 'Start';
    if (pomoRunning) {
      pomoInterval = setInterval(() => {
        if (pomoSec > 0) { pomoSec--; updatePomoUI(); }
        else { clearInterval(pomoInterval); pomoRunning = false; chime(880, 0.4); showToast('🎉 Focus session complete!'); }
      }, 1000);
    } else clearInterval(pomoInterval);
  });
  $('#pomoReset').addEventListener('click', () => {
    clearInterval(pomoInterval); pomoRunning = false; pomoSec = 25*60; $('#pomoStart').textContent = 'Start'; updatePomoUI();
  });

  // Filters & search & modal
  document.querySelectorAll('.filter-chip').forEach(chip => chip.addEventListener('click', () => {
    document.querySelectorAll('.filter-chip').forEach(c => c.classList.remove('active'));
    chip.classList.add('active'); activeFilter = chip.dataset.filter; renderProjects();
  }));
  $('#projectSearch').addEventListener('input', e => { searchQuery = e.target.value.trim().toLowerCase(); renderProjects(); });
  $('#modalClose').addEventListener('click', () => $('#projectModal').classList.add('hidden'));
  $('#projectModal').addEventListener('click', e => { if (e.target === $('#projectModal')) $('#projectModal').classList.add('hidden'); });
  window.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      $('#projectModal').classList.add('hidden');
      if (!mobileMenu.classList.contains('hidden')) {
        mobileMenu.classList.add('hidden');
        mobileBtn.setAttribute('aria-expanded', 'false');
        mobileBtn.setAttribute('aria-label', 'Open menu');
        mobileBtn.textContent = '☰';
      }
    }
    if (e.target.tagName === 'INPUT') return;
    keys[e.key.toLowerCase()] = true;
    if (e.key.toLowerCase() === 'm') $('#btnSound').click();
  });
  window.addEventListener('keyup', e => { keys[e.key.toLowerCase()] = false; });

  // Boot
  selectMonument(0, false);
  $('#sunSlider').value = String(minutes);
  renderProjects();
  renderLicenseTable();
  syncGitHub();

  // Main animation loop
  const loop = () => {
    time += 0.016;
    if (useAutoClock) {
      const n = new Date();
      minutes = n.getHours() * 60 + n.getMinutes();
    }
    if (keys['arrowright'] || keys['d']) { autoCruise = false; targetScroll = Math.min(1, targetScroll + 0.008); }
    if (keys['arrowleft'] || keys['a']) { autoCruise = false; targetScroll = Math.max(0, targetScroll - 0.008); }
    if (autoCruise) {
      targetScroll += 0.0018;
      if (targetScroll >= 1) targetScroll = 0;
      const near = MONUMENTS.reduce((b,m,i) => Math.abs((m.peakX-0.14)/0.72 - targetScroll) < Math.abs((MONUMENTS[b].peakX-0.14)/0.72 - targetScroll) ? i : b, 0);
      if (near !== activeIdx) selectMonument(near, false);
    }
    worldScroll += (targetScroll - worldScroll) * 0.08;
    if (beamPulse > 0) beamPulse = Math.max(0, beamPulse - 0.022);
    if (scanPulse > 0) scanPulse = Math.max(0, scanPulse - 0.022);
    if (vaultPulse > 0) vaultPulse = Math.max(0, vaultPulse - 0.022);
    renderWorld();
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
});
