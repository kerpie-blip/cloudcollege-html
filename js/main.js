/* ============================================================
   Cloud College - Shared JavaScript
   Handles: Nav scroll, FAQ accordion, Ticker, Pricing toggle, Rotating word
   ============================================================ */

// --- Navigation scroll detection ---
(function() {
  const nav = document.querySelector('.sticky-nav');
  const navInner = document.querySelector('.nav-inner');
  if (!nav || !navInner) return;

  function handleScroll() {
    if (window.scrollY > 50) {
      nav.classList.add('scrolled');
      navInner.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
      navInner.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll(); // run on load
})();

// --- Mobile menu toggle ---
(function() {
  const hamburger = document.querySelector('.hamburger');
  const mobileMenu = document.querySelector('.mobile-menu');
  if (!hamburger || !mobileMenu) return;

  hamburger.addEventListener('click', function() {
    mobileMenu.classList.toggle('open');
    // Update hamburger icon
    const isOpen = mobileMenu.classList.contains('open');
    hamburger.innerHTML = isOpen
      ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6L6 18M6 6l12 12"/></svg>'
      : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 12h18M3 6h18M3 18h18"/></svg>';
  });

  // Close on link click
  mobileMenu.querySelectorAll('a').forEach(function(link) {
    link.addEventListener('click', function() {
      mobileMenu.classList.remove('open');
      hamburger.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 12h18M3 6h18M3 18h18"/></svg>';
    });
  });
})();

// --- FAQ Accordion ---
(function() {
  document.querySelectorAll('.faq-question').forEach(function(btn) {
    btn.addEventListener('click', function() {
      var item = this.closest('.faq-item');
      if (!item) return;
      item.classList.toggle('open');
    });
  });
})();

// --- Pricing toggle ---
(function() {
  var toggle = document.querySelector('.pricing-toggle');
  if (!toggle) return;

  var monthlyLabel = document.querySelector('.pricing-label-monthly');
  var yearlyLabel = document.querySelector('.pricing-label-yearly');
  var saveBadge = document.querySelector('.pricing-save-badge');
  var monthlyPrices = document.querySelectorAll('[data-price-monthly]');
  var yearlyPrices = document.querySelectorAll('[data-price-yearly]');

  var isYearly = false;

  toggle.addEventListener('click', function() {
    isYearly = !isYearly;
    toggle.classList.toggle('active', isYearly);

    if (monthlyLabel) monthlyLabel.classList.toggle('active', !isYearly);
    if (yearlyLabel) yearlyLabel.classList.toggle('active', isYearly);
    if (saveBadge) saveBadge.style.display = isYearly ? 'inline-block' : 'none';

    // Update prices
    document.querySelectorAll('.pricing-price-value').forEach(function(el) {
      var monthly = el.getAttribute('data-price-monthly');
      var yearly = el.getAttribute('data-price-yearly');
      if (monthly && yearly) {
        el.textContent = isYearly ? yearly : monthly;
      }
    });
  });
})();

// --- Rotating word animation ---
(function() {
  var el = document.querySelector('.rotating-word');
  if (!el) return;

  var words = (el.getAttribute('data-words') || 'STUDY,BUILD,CREATE,EXPLORE,GROW,THRIVE').split(',');
  var index = 0;

  setInterval(function() {
    index = (index + 1) % words.length;
    el.style.opacity = '0';
    setTimeout(function() {
      el.textContent = words[index];
      el.style.opacity = '1';
    }, 200);
  }, 2000);
})();
