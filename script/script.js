/* ==========================================
   CommNode - Interactive Experience Script
   ================================---------- */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Gestione Menu Mobile
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileMenu = document.getElementById('mobileMenu');

    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            const isExpanded = mobileMenuBtn.getAttribute('aria-expanded') === 'true';
            mobileMenuBtn.setAttribute('aria-expanded', String(!isExpanded));
            mobileMenu.classList.toggle('hidden');
        });

        mobileMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.add('hidden');
                mobileMenuBtn.setAttribute('aria-expanded', 'false');
            });
        });

        // Chiusura menu mobile con tasto ESC
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && !mobileMenu.classList.contains('hidden')) {
                mobileMenu.classList.add('hidden');
                mobileMenuBtn.setAttribute('aria-expanded', 'false');
            }
        });
    }

    // 2. Animazione Comparsa allo Scroll (Intersection Observer)
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, {threshold: 0.12, rootMargin: '0px 0px -40px 0px'});

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

    // 3. Simulatore Interattivo nella Hero (Invio messaggio istantaneo)
    const demoSendBtn = document.getElementById('demoSendBtn');
    const demoInput = document.getElementById('demoInput');
    const demoHub = document.getElementById('demoHub');
    const demoNodes = document.querySelectorAll('.demo-node');
    const demoFeed = document.getElementById('demoFeed');

    function triggerNetworkDemo(customText) {
        const message = customText || (demoInput && demoInput.value.trim()) || "Ciao a tutti! La cena è pronta 🍕";

        // Illumina il nodo centrale (Hub)
        if (demoHub) demoHub.classList.add('packet-active');
        if (demoFeed) {
            demoFeed.innerHTML = `<span class="text-accent font-medium">Trasmissione in corso...</span>`;
        }

        // Dopo 350ms illumina tutti i dispositivi collegati
        setTimeout(() => {
            demoNodes.forEach(node => {
                node.classList.add('packet-active');
                const msgSlot = node.querySelector('.node-msg');
                if (msgSlot) {
                    msgSlot.textContent = `"${message}"`;
                    msgSlot.classList.remove('text-[var(--muted)]');
                    msgSlot.classList.add('text-white', 'font-medium');
                }
            });

            if (demoFeed) {
                demoFeed.innerHTML = `<span class="text-emerald-400">✓ Consegnato istantaneamente a ${demoNodes.length} dispositivi nella rete</span>`;
            }
        }, 350);

        // Ripristina lo stato visivo dopo 2.5 secondi
        setTimeout(() => {
            if (demoHub) demoHub.classList.remove('packet-active');
            demoNodes.forEach(node => node.classList.remove('packet-active'));
        }, 2500);
    }

    if (demoSendBtn) {
        demoSendBtn.addEventListener('click', () => {
            triggerNetworkDemo();
            if (demoInput) demoInput.value = '';
        });
    }

    if (demoInput) {
        demoInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                triggerNetworkDemo();
                demoInput.value = '';
            }
        });
    }
});