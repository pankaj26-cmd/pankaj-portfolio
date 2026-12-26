// Pankaj Yadav (@pankaj26-cmd) Personal Portfolio
// Copyright © 2026 Pankaj Yadav (pankaj26-cmd) · MIT License

const GITHUB_USER = 'pankaj26-cmd';
const COPYRIGHT_HOLDER = '© 2026 Pankaj Yadav (pankaj26-cmd)';

// Rich curated metadata for Pankaj's public repositories (instant first paint + offline safe).
// Auto-synced with live GitHub API so new public repos appear automatically!
const CURATED_PROJECTS = [
  {
    name: 'UniversalCast',
    displayName: 'UniversalCast',
    version: 'v2.3.4',
    icon: '📡',
    language: 'C# / Kotlin',
    categories: ['android', 'windows', 'web', 'live'],
    license: 'MIT License',
    description: 'Free, open-source, offline-first and any-network screen mirroring for Windows 10/11, Android, and browsers with WebRTC HD P2P, encrypted relay, live chat, voice notes, and lossless SHA-256 file transfers.',
    highlights: [
      'Direct LAN + Cloudflare Durable Objects E2EE relay (₹0 forever)',
      'Zero-install browser streaming via shareable link',
      'Two-way live voice mic talkback, chat, emojis & voice notes',
      'Direct MediaSession ±10s remote controls & PC keyboard shortcuts',
      'In-app self-updating Windows EXE & signed Android APK'
    ],
    tags: ['WebRTC', 'AES-256-GCM', 'Avalonia', 'Jetpack Compose', 'Cloudflare DO'],
    url: 'https://github.com/pankaj26-cmd/UniversalCast',
    homepage: 'https://universalcast-p2p.vercel.app',
    releaseUrl: 'https://github.com/pankaj26-cmd/UniversalCast/releases/latest',
    pushedAt: '2026-12-26T15:21:49Z'
  },
  {
    name: 'MonoClock',
    displayName: 'MonoClock',
    version: 'v3.3.1',
    icon: '🕰️',
    language: 'Kotlin',
    categories: ['android'],
    license: 'MIT License',
    description: 'Pure-AMOLED (#000000) Android live clock gallery, Always-On Lock Screensaver (AOD), System DreamService, and Home/Lock Live Wallpaper with 370 real-time animated clock faces across 20 categories.',
    highlights: [
      '370 real-time animated pure-black AMOLED clock faces',
      '20 distinct curated categories with live preview',
      'Works as AOD screensaver, DreamService & live wallpaper',
      '2.5s animated orbital launch splash & minimal battery drain'
    ],
    tags: ['Android', 'Kotlin', 'AMOLED', 'Live Wallpaper', 'DreamService'],
    url: 'https://github.com/pankaj26-cmd/MonoClock',
    homepage: '',
    releaseUrl: '',
    pushedAt: '2026-12-15T10:37:26Z'
  },
  {
    name: 'limit-crosses',
    displayName: 'Limit Crosses',
    version: 'v2.3.1',
    icon: '⏳',
    language: 'Kotlin',
    categories: ['android', 'live'],
    license: 'MIT License',
    description: 'Native Android digital wellbeing app that enforces a single shared daily time budget across multiple social media platforms instead of easily-bypassed per-app timers.',
    highlights: [
      'One shared daily budget across multiple distracting apps',
      'Built with Kotlin, Jetpack Compose & Material 3 (Android 8+)',
      'Designed to resist easy bypasses with strong lock rules',
      'Includes privacy/data-flow docs and automated unit tests'
    ],
    tags: ['Digital Wellbeing', 'Kotlin', 'Jetpack Compose', 'Material 3'],
    url: 'https://github.com/pankaj26-cmd/limit-crosses',
    homepage: '',
    releaseUrl: 'https://github.com/pankaj26-cmd/limit-crosses/releases/latest',
    pushedAt: '2026-12-09T05:20:40Z'
  },
  {
    name: 'ai-purge-studio',
    displayName: 'AI Purge & Anti-SynthID Studio',
    version: 'v2.0.0',
    icon: '🛡️',
    language: 'HTML / Python',
    categories: ['android', 'windows', 'web'],
    license: 'MIT License',
    description: 'Local-first privacy studio to strip C2PA manifests, IPTC generative AI tags, and disrupt invisible SynthID watermarks from photos & videos on Windows PC (Web + CLI) and Android.',
    highlights: [
      '100% local & private — zero media files ever leave your device',
      'Available as Windows Web + CLI, signed Android APK & offline HTML',
      'Supports photo & video metadata stripping + watermark disruption'
    ],
    tags: ['Privacy', 'Python', 'Offline HTML', 'Android APK', 'Metadata'],
    url: 'https://github.com/pankaj26-cmd/ai-purge-studio',
    homepage: '',
    releaseUrl: '',
    pushedAt: '2026-12-07T11:59:09Z'
  },
  {
    name: 'dot-clock',
    displayName: 'Dot Clock for Nothing Phone (4a)',
    version: 'v1.0',
    icon: '🔴',
    language: 'Kotlin',
    categories: ['android'],
    license: 'MIT License',
    description: 'Minimalist Android live-wallpaper companion with a bold full-screen landscape black clock, crisp white typography, and signature Nothing-inspired red dot accent.',
    highlights: [
      'Immersive full-screen black & white landscape clock display',
      'Signature dot-pattern live wallpaper with red accent',
      'Ultra-lightweight native Kotlin companion app'
    ],
    tags: ['Android', 'Kotlin', 'Nothing OS', 'Live Wallpaper'],
    url: 'https://github.com/pankaj26-cmd/dot-clock',
    homepage: '',
    releaseUrl: '',
    pushedAt: '2026-11-18T13:47:44Z'
  }
];

let allProjects = [...CURATED_PROJECTS];
let activeFilter = 'all';
let searchQuery = '';

const $ = (sel) => document.querySelector(sel);

function escapeHtml(str) {
  return String(str || '').replace(/[&<>"']/g, (m) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[m]));
}

function showToast(msg) {
  const el = $('#toast');
  el.textContent = msg;
  el.classList.remove('hidden');
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => el.classList.add('hidden'), 2400);
}

function formatDate(iso) {
  if (!iso) return '—';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '—';
  return d.toLocaleDateString('en-IN', { year: 'numeric', month: 'short' });
}

function matchesFilter(proj) {
  if (activeFilter !== 'all' && !proj.categories.includes(activeFilter)) return false;
  if (!searchQuery) return true;
  const hay = [
    proj.displayName, proj.name, proj.description, proj.language,
    ...(proj.tags || []), ...(proj.highlights || [])
  ].join(' ').toLowerCase();
  return hay.includes(searchQuery);
}

function renderProjects() {
  const grid = $('#projectsGrid');
  const filtered = allProjects.filter(matchesFilter);

  if (filtered.length === 0) {
    grid.innerHTML = `<div class="card" style="grid-column: 1 / -1; text-align:center;">
      <p class="muted" style="margin:0;">No matching projects found. Try clearing your filter or search.</p>
    </div>`;
    return;
  }

  grid.innerHTML = filtered.map((p) => {
    const idx = allProjects.indexOf(p);
    return `
      <article class="project-card reveal visible" tabindex="0" data-idx="${idx}" aria-label="${escapeHtml(p.displayName)}">
        <div class="project-top">
          <div class="project-icon" aria-hidden="true">${escapeHtml(p.icon)}</div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end;">
            ${p.version ? `<span class="lang-tag">${escapeHtml(p.version)}</span>` : ''}
            <span class="lang-tag">${escapeHtml(p.language)}</span>
          </div>
        </div>
        <h3>${escapeHtml(p.displayName)}</h3>
        <p>${escapeHtml(p.description)}</p>
        <div class="tag-cloud">
          ${(p.tags || []).slice(0, 4).map(t => `<span>${escapeHtml(t)}</span>`).join('')}
        </div>
        <div class="project-foot">
          <span class="mono" style="font-size:10.5px;">${escapeHtml(p.license)} · © 2026</span>
          <div class="project-links">
            ${p.homepage ? `<a href="${escapeHtml(p.homepage)}" target="_blank" rel="noopener noreferrer" data-stop>Live ↗</a>` : ''}
            ${p.releaseUrl ? `<a href="${escapeHtml(p.releaseUrl)}" target="_blank" rel="noopener noreferrer" data-stop>Release ↗</a>` : ''}
            <a href="${escapeHtml(p.url)}" target="_blank" rel="noopener noreferrer" data-stop>GitHub ↗</a>
          </div>
        </div>
      </article>
    `;
  }).join('');

  grid.querySelectorAll('.project-card').forEach((card) => {
    const open = () => openProjectModal(allProjects[Number(card.dataset.idx)]);
    card.addEventListener('click', (e) => {
      if (e.target.closest('[data-stop]')) return;
      open();
    });
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); }
    });
  });

  // Update count chip
  const allChip = document.querySelector('.filter-chip[data-filter="all"]');
  if (allChip) allChip.textContent = `All (${allProjects.length})`;
  const statRepos = $('#statRepos');
  if (statRepos) statRepos.textContent = String(allProjects.length);
}

function renderLicenseTable() {
  const tbody = $('#licenseTableBody');
  tbody.innerHTML = allProjects.map((p) => `
    <tr>
      <td><a href="${escapeHtml(p.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(p.displayName)}</a></td>
      <td class="mono">${escapeHtml(p.language)}</td>
      <td>${escapeHtml(COPYRIGHT_HOLDER)}</td>
      <td><a href="${escapeHtml(p.url)}/blob/main/LICENSE" target="_blank" rel="noopener noreferrer">${escapeHtml(p.license || 'MIT License')}</a></td>
    </tr>
  `).join('');
}

function openProjectModal(p) {
  if (!p) return;
  $('#modalTitle').textContent = `${p.icon} ${p.displayName}`;
  $('#modalDesc').textContent = p.description;
  $('#modalBadges').innerHTML = `
    ${p.version ? `<span class="badge mono">${escapeHtml(p.version)}</span>` : ''}
    <span class="badge">${escapeHtml(p.language)}</span>
    <span class="badge badge-license">${escapeHtml(p.license)}</span>
    <span class="badge">Updated ${escapeHtml(formatDate(p.pushedAt))}</span>
  `;
  $('#modalHighlights').innerHTML = p.highlights && p.highlights.length
    ? `<ul>${p.highlights.map(h => `<li>${escapeHtml(h)}</li>`).join('')}</ul>`
    : `<p class="muted" style="margin:0;">Open-source repository maintained by Pankaj Yadav (@pankaj26-cmd).</p>`;
  $('#modalCopyright').textContent = `Copyright ${COPYRIGHT_HOLDER} · ${p.license}`;
  $('#modalActions').innerHTML = `
    <a class="btn btn-primary" href="${escapeHtml(p.url)}" target="_blank" rel="noopener noreferrer">View Repository ↗</a>
    ${p.homepage ? `<a class="btn btn-secondary" href="${escapeHtml(p.homepage)}" target="_blank" rel="noopener noreferrer">Open Live App ↗</a>` : ''}
    ${p.releaseUrl ? `<a class="btn btn-secondary" href="${escapeHtml(p.releaseUrl)}" target="_blank" rel="noopener noreferrer">Latest Release ↗</a>` : ''}
  `;
  $('#projectModal').classList.remove('hidden');
}

function closeModal() {
  $('#projectModal').classList.add('hidden');
}

// Live GitHub API sync (non-blocking — merges any newly created public repos automatically)
async function syncWithGitHub() {
  const syncEl = $('#syncStatus');
  try {
    const [userRes, reposRes] = await Promise.all([
      fetch(`https://api.github.com/users/${GITHUB_USER}`, { headers: { Accept: 'application/vnd.github+json' } }),
      fetch(`https://api.github.com/users/${GITHUB_USER}/repos?per_page=100&sort=pushed`, { headers: { Accept: 'application/vnd.github+json' } })
    ]);
    if (userRes.ok) {
      const user = await userRes.json();
      if (user.avatar_url) $('#profileAvatar').src = user.avatar_url;
      if (user.created_at) $('#statSince').textContent = String(new Date(user.created_at).getFullYear());
    }
    if (reposRes.ok) {
      const repos = await reposRes.json();
      const map = new Map(CURATED_PROJECTS.map(p => [p.name.toLowerCase(), { ...p }]));
      for (const r of repos) {
        if (r.fork || r.private) continue;
        // Skip this portfolio repo itself from the software projects grid to avoid clutter
        if (r.name.toLowerCase() === 'pankaj-portfolio') continue;
        const key = r.name.toLowerCase();
        if (map.has(key)) {
          const item = map.get(key);
          item.pushedAt = r.pushed_at || item.pushedAt;
          if (r.license && r.license.name && r.license.name !== 'Other') item.license = r.license.name;
          if (r.homepage && !item.homepage) item.homepage = r.homepage;
        } else {
          const lang = r.language || 'Code';
          const cats = [];
          if (/kotlin|java/i.test(lang)) cats.push('android');
          if (/c#|c\+\+/i.test(lang)) cats.push('windows');
          if (/html|css|javascript|typescript|python/i.test(lang)) cats.push('web');
          if (r.homepage) cats.push('live');
          map.set(key, {
            name: r.name,
            displayName: r.name,
            version: '',
            icon: '💻',
            language: lang,
            categories: cats.length ? cats : ['web'],
            license: (r.license && r.license.name) ? r.license.name : 'MIT License',
            description: r.description || 'Open-source project created and maintained by Pankaj Yadav (@pankaj26-cmd).',
            highlights: [],
            tags: [lang, 'Open Source'],
            url: r.html_url,
            homepage: r.homepage || '',
            releaseUrl: '',
            pushedAt: r.pushed_at
          });
        }
      }
      allProjects = [...map.values()].sort((a, b) => new Date(b.pushedAt || 0) - new Date(a.pushedAt || 0));
      renderProjects();
      renderLicenseTable();
      if (syncEl) syncEl.textContent = 'Synced Live';
    }
  } catch {
    if (syncEl) syncEl.textContent = 'Cached Snapshot';
  }
}

// Theme toggle
function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  $('#themeIcon').textContent = theme === 'dark' ? '☀️' : '🌙';
  localStorage.setItem('py_theme', theme);
}

// Init
document.addEventListener('DOMContentLoaded', () => {
  const saved = localStorage.getItem('py_theme') || 'dark';
  applyTheme(saved);

  $('#themeToggle').addEventListener('click', () => {
    const cur = document.documentElement.getAttribute('data-theme') || 'dark';
    applyTheme(cur === 'dark' ? 'light' : 'dark');
  });

  $('#mobileMenuBtn').addEventListener('click', () => {
    $('#mobileMenu').classList.toggle('hidden');
  });
  $('#mobileMenu').querySelectorAll('a').forEach(a => a.addEventListener('click', () => $('#mobileMenu').classList.add('hidden')));

  $('#copyHandleBtn').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText('@pankaj26-cmd');
      showToast('Copied @pankaj26-cmd to clipboard!');
    } catch {
      showToast('GitHub: github.com/pankaj26-cmd');
    }
  });

  document.querySelectorAll('.filter-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      document.querySelectorAll('.filter-chip').forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      activeFilter = chip.dataset.filter;
      renderProjects();
    });
  });

  $('#projectSearch').addEventListener('input', (e) => {
    searchQuery = e.target.value.trim().toLowerCase();
    renderProjects();
  });

  $('#modalClose').addEventListener('click', closeModal);
  $('#projectModal').addEventListener('click', (e) => { if (e.target === $('#projectModal')) closeModal(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });

  // Scroll reveal
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('visible'); io.unobserve(en.target); } });
  }, { threshold: 0.08 });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));

  renderProjects();
  renderLicenseTable();
  syncWithGitHub();
});
