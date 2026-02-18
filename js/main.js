/* Cloud College - JavaScript */

// --- Hamburger menu ---
(function() {
  var hamburger = document.getElementById('hamburger');
  var mobileMenu = document.getElementById('mobileMenu');
  if (!hamburger || !mobileMenu) return;

  hamburger.addEventListener('click', function() {
    hamburger.classList.toggle('open');
    mobileMenu.classList.toggle('open');
  });

  mobileMenu.querySelectorAll('a').forEach(function(link) {
    link.addEventListener('click', function() {
      hamburger.classList.remove('open');
      mobileMenu.classList.remove('open');
    });
  });
})();

// --- FAQ Accordion ---
(function() {
  document.querySelectorAll('.faq-question').forEach(function(btn) {
    btn.addEventListener('click', function() {
      var item = this.closest('.faq-item');
      if (!item) return;
      // Close others
      document.querySelectorAll('.faq-item.open').forEach(function(other) {
        if (other !== item) other.classList.remove('open');
      });
      item.classList.toggle('open');
      this.setAttribute('aria-expanded', item.classList.contains('open'));
    });
  });
})();

// --- Pricing Toggle ---
(function() {
  var toggle = document.getElementById('pricingToggle');
  var monthly = document.getElementById('toggleMonthly');
  var yearly = document.getElementById('toggleYearly');
  if (!toggle) return;

  var isYearly = false;

  toggle.addEventListener('click', function() {
    isYearly = !isYearly;
    toggle.classList.toggle('active', isYearly);
    if (monthly) monthly.classList.toggle('active', !isYearly);
    if (yearly) yearly.classList.toggle('active', isYearly);

    document.querySelectorAll('.price-amount').forEach(function(el) {
      var m = el.getAttribute('data-monthly');
      var y = el.getAttribute('data-yearly');
      if (m && y) {
        el.textContent = '\u20AC' + (isYearly ? y : m);
      }
    });
  });
})();

// --- Rotating word ---
(function() {
  var el = document.querySelector('.rotating-word');
  if (!el) return;

  var words = (el.getAttribute('data-words') || 'STUDY,BUILD,CREATE,EXPLORE,GROW,THRIVE').split(',');
  var afterEl = document.querySelector('.rotating-word-after');
  var afterWords = ['ANYTHING', 'ANYTHING', 'ANYTHING', 'ANYTHING', 'ANYTHING', 'ANYTHING'];
  var index = 0;

  setInterval(function() {
    index = (index + 1) % words.length;
    el.style.opacity = '0';
    if (afterEl) afterEl.style.opacity = '0';
    setTimeout(function() {
      el.textContent = words[index];
      el.style.opacity = '1';
      if (afterEl) {
        afterEl.textContent = afterWords[index] || 'ANYTHING';
        afterEl.style.opacity = '1';
      }
    }, 250);
  }, 2200);
})();
