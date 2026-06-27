/* ═══════════════════════════════════════════════════════════════
   LWK LOADING SCREEN — APP
═══════════════════════════════════════════════════════════════ */
(function () {
    'use strict';

    const CFG = window.LWK_CONFIG || {};
    const $   = (id) => document.getElementById(id);

    /* ═══════════════ BRANDING ═══════════════ */
    function initBranding() {
        const s = CFG.server || {};
        $('brand-name').textContent    = s.name || 'SERVER';
        $('brand-tagline').textContent = s.tagline || '';
        if (s.showLogo && s.logo) {
            const logo = $('brand-logo');
            logo.src = s.logo;
            logo.classList.remove('hidden');
        }
        $('progress-version').textContent = (CFG.footer && CFG.footer.version) || '';
        if (CFG.footer && CFG.footer.status) {
            $('progress-status').textContent = CFG.footer.status;
        }
    }

    /* ═══════════════ SOCIAL LINKS ═══════════════ */
    const SOCIAL_ICONS = {
        discord: '<svg viewBox="0 0 24 24"><path d="M20.317 4.37a19.79 19.79 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.74 19.74 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.11 13.11 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.3 12.3 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.84 19.84 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/></svg>',
        website: '<svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm6.93 6h-2.95a15.6 15.6 0 0 0-1.38-3.56A8.03 8.03 0 0 1 18.93 8zM12 4.04c.83 1.2 1.48 2.53 1.91 3.96h-3.82c.43-1.43 1.08-2.76 1.91-3.96zM4.26 14a7.96 7.96 0 0 1 0-4h3.38a16.5 16.5 0 0 0 0 4H4.26zm.81 2h2.95c.32 1.25.78 2.45 1.38 3.56A8 8 0 0 1 5.07 16zm2.95-8H5.07a8 8 0 0 1 4.33-3.56A15.6 15.6 0 0 0 8.02 8zM12 19.96c-.83-1.2-1.48-2.53-1.91-3.96h3.82A14.8 14.8 0 0 1 12 19.96zM14.34 14H9.66a14.7 14.7 0 0 1 0-4h4.68a14.7 14.7 0 0 1 0 4zm.25 5.56c.6-1.11 1.06-2.31 1.38-3.56h2.95a8 8 0 0 1-4.33 3.56zM16.36 14a16.5 16.5 0 0 0 0-4h3.38a7.96 7.96 0 0 1 0 4h-3.38z"/></svg>',
        store:   '<svg viewBox="0 0 24 24"><path d="M7 18a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm10 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM7.17 14h9.66c.75 0 1.41-.41 1.75-1.03l3.24-5.88A1 1 0 0 0 21 5.62H5.21l-.94-2H1v2h2l3.6 7.59-1.35 2.44C4.52 16.37 5.48 18 7 18h12v-2H7.17l.83-1.51L7.17 14z"/></svg>',
    };
    function initSocials() {
        const wrap = $('socials');
        (CFG.socials || []).forEach((s) => {
            // NOTE: a loading-screen NUI cannot open an external browser, so
            // instead of navigating we copy the link for the player to paste.
            const b = document.createElement('button');
            b.className = 'social-btn';
            b.type = 'button';
            b.title = s.label || '';
            b.innerHTML = SOCIAL_ICONS[s.type] || SOCIAL_ICONS.website;
            b.addEventListener('click', () => {
                copyText(s.url);
                showToast((s.label || 'Link') + ' copied — ' + s.url);
            });
            wrap.appendChild(b);
        });
    }

    /* ═══════════════ CLIPBOARD + TOAST ═══════════════ */
    function copyText(text) {
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(text).catch(() => fallbackCopy(text));
        } else {
            fallbackCopy(text);
        }
    }
    function fallbackCopy(text) {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.focus(); ta.select();
        try { document.execCommand('copy'); } catch (e) {}
        document.body.removeChild(ta);
    }

    let toastTimer = null;
    function showToast(msg) {
        let el = $('toast');
        if (!el) {
            el = document.createElement('div');
            el.id = 'toast';
            el.className = 'toast';
            document.body.appendChild(el);
        }
        el.textContent = msg;
        // Re-trigger the entrance animation if it's already on screen.
        el.classList.remove('show');
        void el.offsetWidth;
        el.classList.add('show');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
    }

    /* ═══════════════ INFO CARDS ═══════════════ */
    function initCards() {
        const col = $('cards-column');
        (CFG.cards || []).forEach((card) => {
            const el = document.createElement('div');
            el.className = 'info-card';

            const title = document.createElement('div');
            title.className = 'card-title';
            title.textContent = card.title || '';
            el.appendChild(title);

            (card.rows || []).forEach((row) => {
                const r = document.createElement('div');
                if (card.type === 'keys') {
                    r.className = 'card-row key';
                    r.innerHTML = `<span class="key-cap"></span><span class="key-desc"></span>`;
                    r.querySelector('.key-cap').textContent  = row.key  || '';
                    r.querySelector('.key-desc').textContent = row.desc || '';
                } else {
                    r.className = 'card-row';
                    r.textContent = typeof row === 'string' ? row : (row.desc || '');
                }
                el.appendChild(r);
            });
            col.appendChild(el);
        });
    }

    /* ═══════════════ BACKGROUND SLIDESHOW ═══════════════ */
    function initBackground() {
        const bg = CFG.background || {};
        const imgs = bg.images || [];
        if (!imgs.length) return;

        const layers = $('bg-layers');
        const els = imgs.map((src) => {
            const d = document.createElement('div');
            d.className = 'bg-img' + (bg.ken_burns ? ' kb' : '');
            d.style.backgroundImage = `url("${src}")`;
            layers.appendChild(d);
            return d;
        });

        let idx = 0;
        els[0].classList.add('show');
        if (imgs.length < 2) return;

        setInterval(() => {
            els[idx].classList.remove('show');
            idx = (idx + 1) % els.length;
            els[idx].classList.add('show');
        }, bg.interval || 9000);
    }

    /* ═══════════════ TIPS ═══════════════ */
    function initTips() {
        const tips = (CFG.tips && CFG.tips.list) || [];
        const el = $('tip-text');
        if (!tips.length) { el.parentElement.classList.add('hidden'); return; }

        let order = shuffle(tips.map((_, i) => i));
        let pos = 0;
        el.textContent = tips[order[0]];

        if (tips.length < 2) return;
        setInterval(() => {
            el.classList.add('swap');
            setTimeout(() => {
                pos = (pos + 1) % order.length;
                if (pos === 0) order = shuffle(order);
                el.textContent = tips[order[pos]];
                el.classList.remove('swap');
            }, 500);
        }, (CFG.tips && CFG.tips.interval) || 6000);
    }

    function shuffle(arr) {
        const a = arr.slice();
        for (let i = a.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [a[i], a[j]] = [a[j], a[i]];
        }
        return a;
    }

    /* ═══════════════ MUSIC PLAYER ═══════════════ */
    function initMusic() {
        const m = CFG.music || {};
        const player = $('music-player');
        let tracks = (m.tracks || []).slice();
        if (!m.enabled || !tracks.length) return;

        if (m.shuffle) tracks = shuffle(tracks);
        player.classList.remove('hidden');

        const audio = $('audio');
        let cur = 0;
        let muted = false;
        let lastVol = typeof m.defaultVolume === 'number' ? m.defaultVolume : 0.4;

        audio.volume = lastVol;
        $('mp-vol-slider').value = Math.round(lastVol * 100);

        function load(i, play) {
            cur = (i + tracks.length) % tracks.length;
            const t = tracks[cur];
            audio.src = t.src;
            $('mp-title').textContent  = t.title || 'Unknown';
            $('mp-artist').textContent = t.artist ? '— ' + t.artist : '';
            if (play) audio.play().catch(() => {});
        }

        function setPlayIcon(playing) {
            $('mp-icon-play').classList.toggle('hidden', playing);
            $('mp-icon-pause').classList.toggle('hidden', !playing);
        }

        audio.addEventListener('play',  () => setPlayIcon(true));
        audio.addEventListener('pause', () => setPlayIcon(false));
        audio.addEventListener('ended', () => load(cur + 1, true));
        audio.addEventListener('timeupdate', () => {
            const pct = audio.duration ? (audio.currentTime / audio.duration) * 100 : 0;
            $('mp-track-fill').style.width = pct + '%';
        });

        $('mp-playpause').addEventListener('click', () => {
            if (audio.paused) audio.play().catch(() => {}); else audio.pause();
        });
        $('mp-next').addEventListener('click', () => load(cur + 1, true));
        $('mp-prev').addEventListener('click', () => load(cur - 1, true));

        $('mp-vol-slider').addEventListener('input', (e) => {
            const v = e.target.value / 100;
            audio.volume = v;
            muted = v === 0;
            if (!muted) lastVol = v;
            updateMuteIcon();
        });

        $('mp-mute').addEventListener('click', () => {
            muted = !muted;
            audio.volume = muted ? 0 : lastVol;
            $('mp-vol-slider').value = Math.round(audio.volume * 100);
            updateMuteIcon();
        });

        function updateMuteIcon() {
            const off = audio.volume === 0;
            $('mp-icon-vol').classList.toggle('hidden', off);
            $('mp-icon-muted').classList.toggle('hidden', !off);
        }

        load(0, false);

        if (m.autoplay) {
            const tryPlay = () => audio.play().catch(() => {});
            tryPlay();
            // Browsers may block autoplay until a gesture — retry on first input.
            const once = () => { tryPlay(); window.removeEventListener('keydown', once); window.removeEventListener('click', once); };
            window.addEventListener('keydown', once);
            window.addEventListener('click', once);
        }
    }

    /* ═══════════════ CUSTOM CURSOR ═══════════════ */
    function initCursor() {
        const cur = $('cursor');
        let shown = false;

        // ── Laser-line trail ──────────────────────────────
        const canvas = $('cursor-trail');
        const ctx = canvas.getContext('2d');
        const points = [];           // recent cursor positions {x, y, t}
        const TRAIL_MS = 320;        // how long a point lingers
        const MAX_POINTS = 60;

        function resize() {
            canvas.width  = window.innerWidth;
            canvas.height = window.innerHeight;
        }
        resize();
        window.addEventListener('resize', resize);

        function drawTrail() {
            const now = performance.now();
            // Drop expired points.
            while (points.length && now - points[0].t > TRAIL_MS) points.shift();

            ctx.clearRect(0, 0, canvas.width, canvas.height);

            if (points.length > 1) {
                ctx.lineCap = 'round';
                ctx.lineJoin = 'round';
                // Draw segment-by-segment so we can fade older parts.
                for (let i = 1; i < points.length; i++) {
                    const p0 = points[i - 1], p1 = points[i];
                    const age = now - p1.t;
                    const life = 1 - age / TRAIL_MS;   // 1 = fresh, 0 = gone
                    if (life <= 0) continue;
                    ctx.strokeStyle = `rgba(255,255,255,${(life * 0.85).toFixed(3)})`;
                    ctx.lineWidth = 0.5 + life * 3;    // tapers as it fades
                    ctx.shadowColor = 'rgba(255,255,255,0.8)';
                    ctx.shadowBlur = life * 8;
                    ctx.beginPath();
                    ctx.moveTo(p0.x, p0.y);
                    ctx.lineTo(p1.x, p1.y);
                    ctx.stroke();
                }
                ctx.shadowBlur = 0;
            }
            requestAnimationFrame(drawTrail);
        }
        requestAnimationFrame(drawTrail);

        window.addEventListener('mousemove', (e) => {
            if (!shown) { cur.classList.remove('hidden'); shown = true; }
            cur.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;

            points.push({ x: e.clientX, y: e.clientY, t: performance.now() });
            if (points.length > MAX_POINTS) points.shift();

            // Grow into a ring over anything interactive.
            const t = e.target;
            const hot = t && (t.closest('a, button, input, .social-btn, .mp-btn'));
            cur.classList.toggle('hot', !!hot);
        });
    }

    /* ═══════════════ FIVEM LOADING EVENTS ═══════════════ */
    function initLoadingEvents() {
        const fill   = $('progress-fill');
        const pctEl  = $('progress-pct');
        const logEl  = $('progress-log');
        let shown = 0;

        function setProgress(frac) {
            const target = Math.max(0, Math.min(100, frac * 100));
            // Never let the bar jump backwards.
            shown = Math.max(shown, target);
            fill.style.width = shown + '%';
            pctEl.textContent = Math.round(shown) + '%';
            if (shown >= 99.5) onComplete();
        }

        let done = false;
        function onComplete() {
            if (done) return;
            done = true;
            $('progress-status').textContent = 'READY';
            logEl.textContent = 'Entering the city…';
        }

        window.addEventListener('message', (e) => {
            const d = e.data || {};
            switch (d.eventName) {
                case 'loadProgress':
                    setProgress(typeof d.loadFraction === 'number' ? d.loadFraction : 0);
                    break;
                case 'startInitFunction':
                    logEl.textContent = 'Starting ' + (d.type || 'init') + '…';
                    break;
                case 'initFunctionInvoking':
                    logEl.textContent = label(d.type) + ' ' + (d.idx || '') + '/' + (d.count || '');
                    break;
                case 'startDataFileEntries':
                    logEl.textContent = 'Loading data files…';
                    break;
                case 'onDataFileEntry':
                    if (d.name) logEl.textContent = 'Data: ' + trim(d.name);
                    break;
                case 'performMapLoadFunction':
                    logEl.textContent = 'Loading map…';
                    break;
                case 'onLogLine':
                    if (d.message) logEl.textContent = trim(d.message);
                    break;
                case 'endInitFunction':
                    logEl.textContent = 'Finishing up…';
                    break;
            }
        });
    }

    function label(t) {
        const map = {
            BEFORE_MAP_LOADED: 'Pre-map init',
            AFTER_MAP_LOADED:  'Post-map init',
            INIT_CORE:         'Core init',
            INIT_BEFORE_MAP_LOADED: 'Pre-map init',
            INIT_AFTER_MAP_LOADED:  'Post-map init',
            INIT_SESSION:      'Session init',
        };
        return map[t] || 'Initializing';
    }
    function trim(s) { s = String(s); return s.length > 70 ? s.slice(0, 67) + '…' : s; }

    /* ═══════════════ BOOT ═══════════════ */
    document.addEventListener('DOMContentLoaded', () => {
        initBranding();
        initSocials();
        initCards();
        initBackground();
        initTips();
        initMusic();
        initCursor();
        initLoadingEvents();
    });
})();
