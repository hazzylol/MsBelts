/* MS Belts — shared site behavior */

(function () {
  // ===== Reveal on scroll =====
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && reveals.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('is-in');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.06, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach((el) => io.observe(el));
    // Failsafe: if anything is still hidden after 2s, reveal it
    setTimeout(() => {
      document.querySelectorAll('.reveal:not(.is-in)').forEach(el => el.classList.add('is-in'));
    }, 2200);
  } else {
    reveals.forEach(el => el.classList.add('is-in'));
  }

  // ===== Cart drawer (mock) =====
  const cartBtn = document.querySelector('[data-cart-toggle]');
  const drawer  = document.querySelector('[data-cart-drawer]');
  const closeBtn = document.querySelector('[data-cart-close]');
  const overlay = document.querySelector('[data-cart-overlay]');

  function openCart() {
    if (!drawer) return;
    drawer.classList.add('is-open');
    overlay && overlay.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }
  function closeCart() {
    if (!drawer) return;
    drawer.classList.remove('is-open');
    overlay && overlay.classList.remove('is-open');
    document.body.style.overflow = '';
  }
  cartBtn && cartBtn.addEventListener('click', openCart);
  closeBtn && closeBtn.addEventListener('click', closeCart);
  overlay && overlay.addEventListener('click', closeCart);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeCart();
  });

  // ===== Cart counter mock =====
  let cartCount = parseInt(localStorage.getItem('ms_cart_count') || '0', 10);
  function setCartCount(n) {
    cartCount = n;
    localStorage.setItem('ms_cart_count', String(n));
    document.querySelectorAll('[data-cart-count]').forEach((el) => {
      el.textContent = n;
      el.style.display = n > 0 ? 'inline-flex' : 'none';
    });
  }
  setCartCount(cartCount);

  // Wire any add-to-cart-like button
  document.querySelectorAll('[data-add-cart]').forEach((b) => {
    b.addEventListener('click', (e) => {
      e.preventDefault();
      setCartCount(cartCount + 1);
      openCart();
    });
  });

  // ===== Apply persisted theme tweaks =====
  try {
    const t = JSON.parse(localStorage.getItem('ms_tweaks') || 'null');
    if (t && typeof t === 'object') {
      const r = document.documentElement;
      if (t.palette === 'blood') {
        r.style.setProperty('--gold-500', '#d4af37');
        r.style.setProperty('--ink-900', '#1a0505');
        r.style.setProperty('--ink-850', '#220707');
        r.style.setProperty('--ink-800', '#2a0909');
        r.style.setProperty('--ink-700', '#3a0c0c');
      } else if (t.palette === 'bone') {
        r.style.setProperty('--ink-900', '#f5efe2');
        r.style.setProperty('--ink-850', '#ede6d5');
        r.style.setProperty('--ink-800', '#e3dac6');
        r.style.setProperty('--bone-100', '#0a0807');
        r.style.setProperty('--bone-200', '#2a2218');
        r.style.setProperty('--bone-300', '#5a4d34');
        r.style.setProperty('--rule', 'rgba(10,8,7,0.12)');
      }
      if (t.headFont === 'bebas') {
        r.style.setProperty('--font-display', '"Bebas Neue", "Anton", sans-serif');
      } else if (t.headFont === 'condensed') {
        r.style.setProperty('--font-display', '"Big Shoulders Display", "Anton", sans-serif');
      }
    }
  } catch (_) {}
})();
