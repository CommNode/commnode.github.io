/* ==========================================
   CommNode Landing Page - Main Script
   ================================---------- */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Mobile Menu Functionality
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileMenu = document.getElementById('mobileMenu');

  // Crea dinamicamente un overlay se non esiste già
  let mobileOverlay = document.getElementById('mobileOverlay');
  if (!mobileOverlay && mobileMenu) {
    mobileOverlay = document.createElement('div');
    mobileOverlay.id = 'mobileOverlay';
    mobileOverlay.className = 'fixed inset-0 bg-black/60 z-40 md:hidden';
    document.body.appendChild(mobileOverlay);
  }

  function openMenu() {
    mobileMenu.classList.remove('hidden');
    mobileMenu.classList.add('flex', 'flex-col');
    if (mobileOverlay) mobileOverlay.classList.add('visible');
    document.body.style.overflow = 'hidden';
    if (mobileMenuBtn) mobileMenuBtn.setAttribute('aria-expanded', 'true');
  }

  function closeMenu() {
    mobileMenu.classList.add('hidden');
    mobileMenu.classList.remove('flex', 'flex-col');
    if (mobileOverlay) mobileOverlay.classList.remove('visible');
    document.body.style.overflow = '';
    if (mobileMenuBtn) mobileMenuBtn.setAttribute('aria-expanded', 'false');
  }

  if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', () => {
      const isExpanded = mobileMenuBtn.getAttribute('aria-expanded') === 'true';
      if (isExpanded) {
        closeMenu();
      } else {
        openMenu();
      }
    });
  }

  if (mobileOverlay) {
    mobileOverlay.addEventListener('click', closeMenu);
  }

  // Chiudi menu al click sui link interni
  if (mobileMenu) {
    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', closeMenu);
    });
  }

  // 2. Copy to Clipboard Functionality
  async function copyToClipboard(text, buttonElement, notificationMessage = 'Copiato!') {
    try {
      await navigator.clipboard.writeText(text);

      const originalText = buttonElement.textContent;
      buttonElement.textContent = notificationMessage;
      buttonElement.classList.add('bg-accent', 'text-bg');
      buttonElement.disabled = true;

      setTimeout(() => {
        buttonElement.textContent = originalText;
        buttonElement.classList.remove('bg-accent', 'text-bg');
        buttonElement.disabled = false;
      }, 2000);
    } catch (err) {
      console.error('Errore durante la copia negli appunti:', err);
    }
  }

  const copyConfig = [
    { btnId: 'copyRepo', text: 'https://github.com/CommNode/CommNode.git' },
    { btnId: 'copyServer', text: 'python server.py' },
    { btnId: 'copyClient', text: 'python client.py' }
  ];

  copyConfig.forEach(item => {
    const btn = document.getElementById(item.btnId);
    if (btn) {
      btn.addEventListener('click', () => {
        copyToClipboard(item.text, btn, 'Copiato!');
      });
    }
  });

  // 3. Smooth Scrolling per i link di ancoraggio
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;

      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // 4. Intersection Observer per Scroll Reveal Animations
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries, observerInstance) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observerInstance.unobserve(entry.target); // Smette di osservare una volta animato
      }
    });
  }, observerOptions);

  // Seleziona tutti gli elementi con classe reveal o figli da animare
  document.querySelectorAll('.reveal').forEach(el => {
    observer.observe(el);
  });

  // 5. Chiusura menu con tasto ESC
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (mobileMenu && !mobileMenu.classList.contains('hidden')) {
        closeMenu();
      }
    }
  });
});