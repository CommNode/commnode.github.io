// CommNode Landing Page - Vanilla JavaScript
// All functionality is vanilla JS, no dependencies

document.addEventListener('DOMContentLoaded', () => {
  // Mobile menu functionality
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  const mobileOverlay = document.getElementById('mobileOverlay');

  function openMenu() {
    mobileMenu.classList.remove('hidden');
    mobileMenu.classList.add('flex');
    mobileOverlay.classList.remove('hidden');
    mobileOverlay.classList.add('visible');
    document.body.style.overflow = 'hidden';
  }

  function closeMenu() {
    mobileMenu.classList.add('hidden');
    mobileMenu.classList.remove('flex');
    mobileOverlay.classList.add('hidden');
    mobileOverlay.classList.remove('visible');
    document.body.style.overflow = '';
  }

  mobileMenuBtn.addEventListener('click', openMenu);
  mobileOverlay.addEventListener('click', closeMenu);

  // Close menu on link click
  mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', closeMenu);
  });

  // Copy to clipboard functionality
  async function copyToClipboard(text, buttonElement, notificationMessage = 'Copied!') {
    try {
      await navigator.clipboard.writeText(text);
      showNotification(notificationMessage);
      
      // Visual feedback on button
      const originalText = buttonElement.textContent;
      buttonElement.textContent = notificationMessage;
      buttonElement.disabled = true;
      
      setTimeout(() => {
        buttonElement.textContent = originalText;
        buttonElement.disabled = false;
      }, 2000);
    } catch (err) {
      // Fallback for older browsers
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand('copy');
        showNotification('Copied!');
      } catch (e) {
        showNotification('Copy failed');
      }
      document.body.removeChild(textarea);
    }
  }

  function showNotification(message) {
    const notify = document.getElementById('copyNotification');
    notify.querySelector('span').textContent = message;
    notify.classList.remove('opacity-0');
    notify.classList.add('opacity-100');
    
    setTimeout(() => {
      notify.classList.add('opacity-0');
      notify.classList.remove('opacity-100');
    }, 2000);
  }

  // Event listeners for copy buttons
  document.getElementById('copyRepo').addEventListener('click', () => {
    copyToClipboard(
      'https://github.com/CommNode/CommNode.git', 
      document.getElementById('copyRepo'),
      'Copied!'
    );
  });

  document.getElementById('copyServer').addEventListener('click', () => {
    copyToClipboard(
      'python server.py', 
      document.getElementById('copyServer'),
      'Copied!'
    );
  });

  document.getElementById('copyClient').addEventListener('click', () => {
    copyToClipboard(
      'python client.py', 
      document.getElementById('copyClient'),
      'Copied!'
    );
  });

  // Smooth scrolling for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // Intersection Observer for scroll animations
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, observerOptions);

  // Observe all animated elements
  document.querySelectorAll('.animate-up, .card, .feature-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
  });

  // Custom cursor effect for hero section (subtle)
  const hero = document.querySelector('header, .hero');
  if (hero) {
    hero.addEventListener('mousemove', (e) => {
      const rect = hero.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width * 100;
      const y = (e.clientY - rect.top) / rect.height * 100;
      hero.style.backgroundPosition = `${x}% ${y}%`;
    });
  }

  // Parallax effect on network SVG in hero
  const heroSection = document.querySelector('.hero-section, .min-h-screen');
  if (heroSection) {
    heroSection.addEventListener('mousemove', (e) => {
      const rect = heroSection.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width * 0.2;
      const y = (e.clientY - rect.top) / rect.height * 0.2;
      document.querySelectorAll('.absolute')[0].style.transform = `translate(${x}px, ${y}px)`;
    });
  }

  // Add aria-label to skip link if present
  const skipLinks = document.querySelectorAll('a[href="#"]');
  skipLinks.forEach(link => {
    if (link.getAttribute('aria-label') === null) {
      link.setAttribute('aria-label', 'Skip to main content');
    }
  });
});