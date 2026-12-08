(function () {
    const REPO = 'cipriano-salvatore/CommNode';
    const API = 'https://api.github.com/repos/' + REPO + '/releases?per_page=10';
    const RELEASES_URL = 'https://github.com/' + REPO + '/releases';

    // I pacchetti vengono riconosciuti dall'estensione, quindi il nome esatto del file non conta.
    const PLATFORMS = {
        windows: { label: 'Windows', test: /\.(exe|msi)$/i },
        macos:   { label: 'macOS',   test: /\.(dmg|pkg)$/i },
        linux:   { label: 'Linux',   test: /\.(appimage|deb|rpm)$/i }
    };

    const $ = (id) => document.getElementById(id);

    function detectOS() {
        const ua = navigator.userAgent || '';
        const platform = navigator.platform || '';

        if (/Android|iPhone|iPad|iPod/i.test(ua)) return 'mobile';
        if (/Windows|Win32|Win64/i.test(ua) || /Win/i.test(platform)) return 'windows';
        if (/Macintosh|MacIntel|MacPPC|Mac68K/i.test(ua) || /Mac/i.test(platform)) return 'macos';
        if (/Linux|X11/i.test(ua) || /Linux/i.test(platform)) return 'linux';

        return 'unknown';
    }

    function formatSize(bytes) {
        if (typeof bytes !== 'number' || !Number.isFinite(bytes) || bytes <= 0) return '';
        const mb = bytes / (1024 * 1024);
        return mb.toFixed(mb > 10 ? 0 : 1) + ' MB';
    }

    function setBadge(kind, text) {
        const badge = $('statusBadge');
        const dot = $('statusDot');
        const statusText = $('statusText');
        if (!badge || !dot || !statusText) return;

        const styles = {
            warn: ['bg-amber-500/10', 'border-amber-500/30', 'text-amber-300', 'bg-amber-400'],
            ok:   ['bg-emerald-500/10', 'border-emerald-500/30', 'text-emerald-300', 'bg-emerald-400']
        };

        Object.values(styles).flat().forEach((c) => {
            badge.classList.remove(c);
            dot.classList.remove(c);
        });

        const s = styles[kind] || styles.warn;
        badge.classList.add(s[0], s[1], s[2]);
        dot.classList.add(s[3]);
        statusText.textContent = text;
    }

    function showComingSoon() {
        setBadge('warn', 'Download non ancora disponibile');

        const title = $('dlTitle');
        const subtitle = $('dlSubtitle');
        if (title) title.textContent = 'Stiamo preparando il lancio ufficiale';
        if (subtitle) {
            subtitle.textContent = 'A breve potrai scaricare CommNode direttamente da questa pagina.';
        }
    }

    function showError() {
        setBadge('warn', 'Download temporaneamente non disponibile');

        const subtitle = $('dlSubtitle');
        if (!subtitle) return;

        subtitle.textContent = 'Stiamo sistemando alcuni dettagli: il download tornerà disponibile a breve.';

        if (!$('errorHomeLink')) {
            const br = document.createElement('br');
            const a = document.createElement('a');
            a.id = 'errorHomeLink';
            a.href = '../index.html';
            a.textContent = 'Scopri CommNode';
            a.className = 'btn-glass inline-block px-5 py-2 rounded-xl text-sm mt-2';

            subtitle.appendChild(br);
            subtitle.appendChild(a);
        }
    }

    function enableCard(key, asset) {
        const card = $('plat-' + key);
        if (!card || !asset) return;

        card.href = asset.browser_download_url;
        card.target = '_blank';
        card.rel = 'noopener noreferrer';
        card.removeAttribute('aria-disabled');
        card.classList.remove('opacity-60', 'pointer-events-none');
        card.classList.add('hover:border-[var(--accent)]/50', 'hover:bg-white/[0.07]');

        const note = card.querySelector('.plat-note');
        if (note) {
            const size = formatSize(asset.size);
            note.textContent = size ? 'Scarica · ' + size : 'Scarica';
            note.classList.remove('text-[var(--muted)]');
            note.classList.add('text-[var(--accent)]');
        }
    }

    function render(release) {
        const assets = Array.isArray(release.assets) ? release.assets : [];
        const found = {};

        for (const key in PLATFORMS) {
            found[key] = assets.find((a) => a && typeof a.name === 'string' && PLATFORMS[key].test.test(a.name));
        }

        const available = Object.keys(found).filter((k) => Boolean(found[k]));
        if (available.length === 0) {
            showComingSoon();
            return;
        }

        const version = release.name || release.tag_name || '';
        setBadge('ok', release.prerelease ? 'Versione beta ' + release.tag_name : 'Versione ' + release.tag_name);

        const title = $('dlTitle');
        const subtitle = $('dlSubtitle');
        if (title) title.textContent = 'Scarica CommNode';

        let subtitleText = release.prerelease
            ? 'Questa è una versione beta: stiamo ancora migliorando CommNode e potresti trovare qualche imperfezione. Scegli il download per il tuo computer.'
            : 'Scegli il download per il tuo computer e inizia a comunicare sulla tua rete locale.';

        available.forEach((k) => enableCard(k, found[k]));

        // Pulsante principale in base al sistema rilevato
        const os = detectOS();
        const mainBtn = $('mainBtn');
        const mainBtnLabel = $('mainBtnLabel');
        const mainMeta = $('mainMeta');
        const mainCta = $('mainCta');

        if (os !== 'mobile' && os !== 'unknown' && found[os]) {
            if (mainBtn) {
                mainBtn.href = found[os].browser_download_url;
                mainBtn.target = '_blank';
                mainBtn.rel = 'noopener noreferrer';
            }
            if (mainBtnLabel) {
                mainBtnLabel.textContent = 'Scarica per ' + PLATFORMS[os].label;
            }
            if (mainMeta) {
                const size = formatSize(found[os].size);
                mainMeta.textContent = version + (size ? ' · ' + size : '');
            }
            if (mainCta) {
                mainCta.classList.remove('hidden');
            }
        } else if (os === 'mobile') {
            subtitleText = 'CommNode è disponibile solo per computer desktop. Apri questa pagina da Windows, macOS o Linux.';
        } else if (PLATFORMS[os]) {
            subtitleText += ' Per il tuo sistema (' + PLATFORMS[os].label + ') il download non è ancora disponibile.';
        }

        if (subtitle) {
            subtitle.textContent = subtitleText;
        }

        // Istruzioni solo per i sistemi disponibili
        available.forEach((k) => {
            const helpEl = $('help-' + k);
            if (helpEl) helpEl.classList.remove('hidden');
        });

        if (found.linux) {
            const linuxCmd = $('linuxCmd');
            if (linuxCmd) {
                const f = found.linux.name;
                linuxCmd.textContent = /\.appimage$/i.test(f)
                    ? 'chmod +x ' + f + ' && ./' + f
                    : f;
            }
        }

        const installHelp = $('installHelp');
        if (installHelp) installHelp.classList.remove('hidden');

        // Link secondari
        const notesLink = $('notesLink');
        if (notesLink) {
            notesLink.href = release.html_url || RELEASES_URL;
            notesLink.target = '_blank';
            notesLink.rel = 'noopener noreferrer';
        }

        const sums = assets.find((a) => a && typeof a.name === 'string' && /^sha256sums/i.test(a.name));
        const sumsLink = $('sumsLink');
        if (sums && sumsLink) {
            sumsLink.href = sums.browser_download_url;
            sumsLink.target = '_blank';
            sumsLink.rel = 'noopener noreferrer';
            sumsLink.classList.remove('hidden');
        }

        const extraLinks = $('extraLinks');
        if (extraLinks) extraLinks.classList.remove('hidden');
    }

    fetch(API, { headers: { 'Accept': 'application/vnd.github+json' } })
        .then((r) => {
            if (!r.ok) throw new Error('HTTP ' + r.status);
            return r.json();
        })
        .then((releases) => {
            if (!Array.isArray(releases)) {
                showComingSoon();
                return;
            }

            const published = releases.filter((r) => r && !r.draft);
            const withPackages = published.find((r) =>
                Array.isArray(r.assets) &&
                r.assets.some((a) =>
                    a && typeof a.name === 'string' &&
                    Object.values(PLATFORMS).some((p) => p.test.test(a.name))
                )
            );

            if (withPackages) {
                render(withPackages);
            } else {
                showComingSoon();
            }
        })
        .catch(showError);
})();