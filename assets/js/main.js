/* =====================================================================
   ROOPI NATURAL FARMS - SHARED SITE SCRIPT (used on every page)
   Sections in this file:
     1. Helpers
     2. Header and footer (written once here, shown on every page)
     3. Page behaviour: scroll, menu, reveal animations, parallax
     4. Pop-up windows (modal helper)
     5. WhatsApp helper (+ fallback when WhatsApp cannot open)
     6. Products (cards are built from assets/js/products.js)
     7. Gallery filter and picture viewer (lightbox)
     8. Farm Life tabs
     9. Contact page (contact details and enquiry form)
    10. Search-engine links (canonical)
   Nothing here talks to a server. The site is fully static.
   ===================================================================== */
(function () {
  'use strict';

  var C = window.ROOPI_CONFIG || {};
  var PRODUCTS = window.ROOPI_PRODUCTS || [];
  var PAGE = document.body.getAttribute('data-page') || 'home';

  /* ---------- 0. Background picture (set in config.js) ---------- */
  (function () {
    function url(p) { return 'url("' + new URL(p, document.baseURI).href + '")'; }
    function apply() {
      var phone = window.matchMedia && window.matchMedia('(max-width: 700px)').matches;
      var img = (phone && C.heroImageMobile) ? C.heroImageMobile : C.heroImage;
      if (img) document.documentElement.style.setProperty('--hero-bg', url(img));
    }
    apply();
    if (C.heroImageMobile && window.matchMedia) window.matchMedia('(max-width: 700px)').addListener(apply);
  })();

  /* ---------- 1. Helpers ---------- */
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return [].slice.call((root || document).querySelectorAll(sel)); }
  function esc(t) {
    return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function digits(v) { return String(v || '').replace(/\D/g, ''); }
  function isEmail(v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v); }
  function isPhone(v) {
    var d = digits(v);
    return /^[+()\-\s\d]{8,20}$/.test(v) && d.length >= 8 && d.length <= 15;
  }
  function setBad(el, bad) {
    var f = el.closest('.field');
    if (f) f.classList.toggle('bad', bad);
    el.setAttribute('aria-invalid', bad ? 'true' : 'false');
  }

  /* ---------- 2. Header and footer ---------- */
  var NAV = [
    { key: 'home', label: 'Home', href: 'index.html' },
    { key: 'products', label: 'Our Products', href: 'products.html' },
    { key: 'about', label: 'About Us', href: 'about.html' },
    { key: 'contact', label: 'Contact Us', href: 'contact.html' }
  ];

  function buildHeader() {
    var host = $('#site-header');
    if (!host) return;
    var links = NAV.map(function (n) {
      return '<li><a href="' + n.href + '"' + (n.key === PAGE ? ' aria-current="page"' : '') + '>' + n.label + '</a></li>';
    }).join('');
    host.outerHTML =
      '<header class="nav' + (PAGE === 'home' ? '' : ' solid') + '" id="nav">' +
        '<div class="wrap nav-in">' +
          '<a class="brand" href="index.html" aria-label="' + esc(C.farmName) + ', home">' +
            '<img class="logo" src="assets/images/logo.png" width="52" height="52" alt="' + esc(C.farmName) + ' logo">' +
            '<span>ROOPI NATURAL FARMS</span>' +
          '</a>' +
          '<nav aria-label="Main">' +
            '<button class="menu-btn" id="menuBtn" type="button" aria-expanded="false" aria-controls="menu">Menu</button>' +
            '<ul id="menu">' + links +
              '<li><button type="button" class="btn btn-gold nav-cta" data-open-booking>Book Farm Visit</button></li>' +
            '</ul>' +
          '</nav>' +
        '</div>' +
      '</header>';
  }

  function buildFooter() {
    var host = $('#site-footer');
    if (!host) return;
    var contactBits = [esc(C.location)];
    if (C.phone) contactBits.push('<a href="tel:' + esc(C.phone.replace(/[^\d+]/g, '')) + '">' + esc(C.phone) + '</a>');
    else if (C.phoneMask) contactBits.push(esc(C.phoneMask));
    if (C.email) contactBits.push('<a href="mailto:' + esc(C.email) + '">' + esc(C.email) + '</a>');
    host.outerHTML =
      '<footer>' +
        '<div class="wrap">' +
          '<img class="f-logo" src="assets/images/logo.png" width="84" height="84" loading="lazy" alt="' + esc(C.farmName) + ' official logo">' +
          '<p class="f-name">ROOPI NATURAL FARMS</p>' +
          '<p class="f-tag">' + esc(C.tagline) + '</p>' +
          '<ul class="f-links">' +
            NAV.map(function (n) { return '<li><a href="' + n.href + '">' + n.label + '</a></li>'; }).join('') +
            '<li><button type="button" class="f-link-btn" data-open-booking>Book Farm Visit</button></li>' +
          '</ul>' +
          '<p class="f-contact">' + contactBits.join(' &nbsp;|&nbsp; ') + '</p>' +
          '<p class="f-note">Some images on this site are illustrative and will be replaced with photographs of the farm.</p>' +
          '<small>&copy; <span id="year">' + new Date().getFullYear() + '</span> ' + esc(C.farmName) + '. All rights reserved.</small>' +
        '</div>' +
      '</footer>';
  }

  buildHeader();
  buildFooter();

  /* ---------- 3. Page behaviour ---------- */
  var nav = $('#nav');
  var heroBg = $('#heroBg');
  var tl = $('#timeline'), tlFill = $('#tlFill');
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function onScroll() {
    var y = window.pageYOffset || 0;
    if (nav && PAGE === 'home') nav.classList.toggle('solid', y > 40);
    if (heroBg && !reduce && y < window.innerHeight * 1.2) heroBg.style.transform = 'translate3d(0,' + (y * 0.25) + 'px,0)';
    if (tl && tlFill) {
      var r = tl.getBoundingClientRect();
      var p = Math.min(Math.max((window.innerHeight * 0.6 - r.top) / r.height, 0), 1);
      tlFill.style.height = (p * 100) + '%';
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  var menuBtn = $('#menuBtn'), menu = $('#menu');
  if (menuBtn && menu) {
    menuBtn.addEventListener('click', function () {
      var open = menu.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', open);
    });
    menu.addEventListener('click', function (e) {
      if (e.target.closest('a,button')) { menu.classList.remove('open'); menuBtn.setAttribute('aria-expanded', 'false'); }
    });
  }

  var io = null;
  function observeReveals() {
    var els = $$('.reveal:not(.in)');
    if (!('IntersectionObserver' in window)) { els.forEach(function (el) { el.classList.add('in'); }); return; }
    if (!io) {
      io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
      }, { threshold: 0.12 });
    }
    els.forEach(function (el) { io.observe(el); });
  }

  /* ---------- 4. Pop-up windows (modal helper) ---------- */
  var stack = [];
  function focusables(m) {
    return $$('a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])', m)
      .filter(function (e) { return e.offsetParent !== null; });
  }
  function openModal(m, trigger) {
    if (m.classList.contains('open')) return;
    m._returnTo = trigger || document.activeElement;
    m.classList.add('open');
    stack.push(m);
    document.body.classList.add('modal-open');
    var first = $('[data-autofocus]', m) || focusables(m)[0];
    if (first) first.focus();
  }
  function closeModal(m) {
    if (!m.classList.contains('open')) return;
    m.classList.remove('open');
    stack = stack.filter(function (x) { return x !== m; });
    if (!stack.length) document.body.classList.remove('modal-open');
    if (m._returnTo && m._returnTo.focus) m._returnTo.focus();
  }
  function wireModal(m) {
    m.addEventListener('mousedown', function (e) { if (e.target === m) closeModal(m); });
    $$('[data-close]', m).forEach(function (b) { b.addEventListener('click', function () { closeModal(m); }); });
  }
  document.addEventListener('keydown', function (e) {
    var m = stack[stack.length - 1];
    if (!m) return;
    if (e.key === 'Escape') { e.preventDefault(); closeModal(m); return; }
    if (e.key === 'Tab') {
      var f = focusables(m);
      if (!f.length) return;
      var i = f.indexOf(document.activeElement);
      if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && (i === f.length - 1 || i === -1)) { e.preventDefault(); f[0].focus(); }
      return;
    }
    if (m._onKey) m._onKey(e);
  });

  /* ---------- 5. WhatsApp helper ---------- */
  function waUrl(message) {
    var n = digits(C.whatsappNumber);
    return n ? 'https://wa.me/' + n + '?text=' + encodeURIComponent(message) : '';
  }

  function hasWhatsApp() { return digits(C.whatsappNumber).length > 0; }

  var fallbackModal = null;
  function showFallback(message, reason, url) {
    if (!fallbackModal) {
      fallbackModal = document.createElement('div');
      fallbackModal.className = 'modal';
      fallbackModal.setAttribute('role', 'dialog');
      fallbackModal.setAttribute('aria-modal', 'true');
      fallbackModal.setAttribute('aria-labelledby', 'fbTitle');
      fallbackModal.innerHTML =
        '<div class="modal-card small">' +
          '<button class="modal-x" type="button" data-close aria-label="Close">&times;</button>' +
          '<h2 id="fbTitle">Send this message on WhatsApp</h2>' +
          '<p id="fbReason"></p>' +
          '<label for="fbText">Your message</label>' +
          '<textarea id="fbText" readonly rows="8"></textarea>' +
          '<div class="modal-actions">' +
            '<button type="button" class="btn btn-green" id="fbCopy">Copy message</button>' +
            '<a class="btn btn-gold" id="fbOpen" target="_blank" rel="noopener" href="#">Open WhatsApp</a>' +
            '<button type="button" class="btn btn-ghost" data-close>Close</button>' +
          '</div>' +
          '<p class="status" id="fbStatus" role="status" aria-live="polite"></p>' +
        '</div>';
      document.body.appendChild(fallbackModal);
      wireModal(fallbackModal);
      $('#fbCopy', fallbackModal).addEventListener('click', function () {
        var ta = $('#fbText', fallbackModal), st = $('#fbStatus', fallbackModal);
        function done(ok) { st.textContent = ok ? 'Message copied. You can paste it into WhatsApp.' : 'Please select the text above and copy it manually.'; }
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(ta.value).then(function () { done(true); }, function () { ta.select(); done(false); });
        } else { ta.select(); try { done(document.execCommand('copy')); } catch (e) { done(false); } }
      });
    }
    var text = reason === 'blocked'
      ? 'Your browser did not allow WhatsApp to open automatically. Use the button below, or copy the message and send it on WhatsApp yourself.'
      : 'The farm\u2019s WhatsApp number has not been added to this website yet, so WhatsApp cannot open. Please copy your message below and send it to us by another route, or try again later.';
    $('#fbReason', fallbackModal).textContent = text;
    $('#fbText', fallbackModal).value = message;
    $('#fbStatus', fallbackModal).textContent = '';
    var a = $('#fbOpen', fallbackModal);
    if (url) { a.href = url; a.style.display = ''; } else { a.style.display = 'none'; }
    openModal(fallbackModal);
  }

  /* Opens WhatsApp with a prefilled message. Returns true if a window was opened. */
  function sendWhatsApp(message) {
    var url = waUrl(message);
    if (!url) { showFallback(message, 'notConfigured', ''); return false; }
    var w = window.open(url, '_blank');
    if (!w) { showFallback(message, 'blocked', url); return false; }
    try { w.opener = null; } catch (e) { /* ignore */ }
    return true;
  }

  /* ---------- 6. Products ---------- */
  var STATUS = {
    available:   ['Available Now', 'available'],
    growing:     ['Growing This Season', 'growing'],
    soon:        ['Coming Soon', 'soon'],
    unavailable: ['Currently Unavailable', 'unavailable'],
    enquire:     ['Availability on request', 'enquire']
  };

  function productCard(p, full, delay) {
    var st = STATUS[p.status] || STATUS.enquire;
    var html =
      '<article class="product-card reveal" style="--d:' + delay + 's">' +
        '<div class="product-img">' +
          '<img src="' + esc(p.image) + '" width="800" height="800" loading="lazy" alt="' + esc(p.alt) + '">' +
          '<span class="status status-' + st[1] + '"><i aria-hidden="true"></i>' + st[0] + '</span>' +
        '</div>' +
        '<div class="product-body">' +
          '<h3>' + esc(p.name) + '</h3>' +
          '<p class="product-short">' + esc(p.short) + '</p>';
    if (full) {
      if (p.features && p.features.length) {
        html += '<h4>Key characteristics</h4><ul>' + p.features.map(function (f) { return '<li>' + esc(f) + '</li>'; }).join('') + '</ul>';
      }
      if (p.uses && p.uses.length) {
        html += '<h4>Typical culinary uses</h4><ul>' + p.uses.map(function (u) { return '<li>' + esc(u) + '</li>'; }).join('') + '</ul>';
      }
    }
    if (p.season) html += '<p class="product-season"><strong>Season:</strong> ' + esc(p.season) + '</p>';
    html += '<button type="button" class="btn btn-green btn-block" data-enquire="' + esc(p.id) + '">' + (hasWhatsApp() ? 'Enquire on WhatsApp' : 'Enquire') + '</button>' +
        '</div></article>';
    return html;
  }

  function renderProducts() {
    var grid = $('#productGrid'), feat = $('#featuredProducts');
    if (grid) grid.innerHTML = PRODUCTS.map(function (p, i) { return productCard(p, true, (i % 4) * 0.08); }).join('');
    if (feat) {
      feat.innerHTML = PRODUCTS.filter(function (p) { return p.featured; }).slice(0, 4)
        .map(function (p, i) { return productCard(p, false, i * 0.08); }).join('');
    }
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-enquire]');
    if (!b) return;
    var p = PRODUCTS.filter(function (x) { return x.id === b.getAttribute('data-enquire'); })[0];
    if (!p) return;
    // WhatsApp is switched off until a number is added in config.js: go to the contact details instead.
    if (!hasWhatsApp()) { window.location.href = 'contact.html#details'; return; }
    sendWhatsApp('Hello ' + C.farmName + ', I am interested in your ' + p.name + '. Could you please share its availability and pricing?');
  });
  renderProducts();
  observeReveals();

  /* ---------- 7. Gallery filter and picture viewer ---------- */
  $$('.filters button').forEach(function (b) {
    b.addEventListener('click', function () {
      $$('.filters button').forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      var f = b.getAttribute('data-f');
      $$('.g-item').forEach(function (it) { it.classList.toggle('hide', f !== 'all' && it.getAttribute('data-cat') !== f); });
    });
  });

  var lb = null, lbItems = [], lbIndex = 0;
  function buildLightbox() {
    lb = document.createElement('div');
    lb.className = 'lightbox modal';
    lb.setAttribute('role', 'dialog');
    lb.setAttribute('aria-modal', 'true');
    lb.setAttribute('aria-label', 'Picture viewer');
    lb.innerHTML =
      '<button class="lb-btn lb-close" type="button" data-close aria-label="Close picture viewer">&times;</button>' +
      '<button class="lb-btn lb-prev" type="button" id="lbPrev" aria-label="Previous picture">&#8249;</button>' +
      '<img class="lb-photo" id="lbPhoto" alt="">' +
      '<div class="lb-img crop" id="lbCrop" role="img" aria-label=""></div>' +
      '<button class="lb-btn lb-next" type="button" id="lbNext" aria-label="Next picture">&#8250;</button>' +
      '<div class="lb-cap" id="lbCap" aria-live="polite"></div>';
    document.body.appendChild(lb);
    wireModal(lb);
    $('#lbPrev', lb).addEventListener('click', function () { showLb(lbIndex - 1); });
    $('#lbNext', lb).addEventListener('click', function () { showLb(lbIndex + 1); });
    lb._onKey = function (e) {
      if (e.key === 'ArrowLeft') showLb(lbIndex - 1);
      if (e.key === 'ArrowRight') showLb(lbIndex + 1);
    };
  }
  function showLb(i) {
    lbIndex = (i + lbItems.length) % lbItems.length;
    var it = lbItems[lbIndex], photo = $('#lbPhoto', lb), crop = $('#lbCrop', lb);
    if (it.src) {
      photo.src = it.src; photo.alt = it.alt; photo.style.display = 'block'; crop.style.display = 'none';
    } else {
      photo.style.display = 'none'; crop.style.display = 'block';
      crop.style.cssText = 'display:block;aspect-ratio:' + it.ratio + ';background-size:' + it.size + ';background-position:' + it.pos;
      crop.setAttribute('aria-label', it.alt);
    }
    $('#lbCap', lb).textContent = it.label;
    var multi = lbItems.length > 1;
    $('#lbPrev', lb).style.display = $('#lbNext', lb).style.display = multi ? '' : 'none';
  }
  document.addEventListener('click', function (e) {
    var t = e.target.closest('.lb-item');
    if (!t) return;
    if (!lb) buildLightbox();
    var group = t.getAttribute('data-group');
    var els = $$('.lb-item[data-group="' + group + '"]').filter(function (x) { return !x.classList.contains('hide'); });
    lbItems = els.map(function (x) {
      var img = $('img', x), c = $('.crop', x);
      if (img) return { src: img.currentSrc || img.src, alt: img.alt, label: x.getAttribute('data-label') || img.alt };
      return { alt: c.getAttribute('aria-label') || '', label: x.getAttribute('data-label') || '',
               ratio: c.style.aspectRatio, size: c.style.backgroundSize, pos: c.style.backgroundPosition };
    });
    showLb(els.indexOf(t));
    openModal(lb, t);
  });

  /* ---------- 8. Farm Life tabs ---------- */
  var tabs = $$('#tabs [role=tab]');
  function pickTab(n, focus) {
    tabs.forEach(function (t, i) {
      var on = i === n;
      t.setAttribute('aria-selected', on ? 'true' : 'false');
      t.tabIndex = on ? 0 : -1;
      var p = document.getElementById('p' + i);
      if (p) p.classList.toggle('active', on);
    });
    if (focus) tabs[n].focus();
  }
  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { pickTab(i); });
    t.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { e.preventDefault(); pickTab((i + 1) % tabs.length, true); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); pickTab((i - 1 + tabs.length) % tabs.length, true); }
    });
  });

  /* ---------- 9. Contact page ---------- */
  // Fills the contact cards from config.js. Empty values show "Coming soon".
  $$('[data-contact]').forEach(function (el) {
    var key = el.getAttribute('data-contact'), v, href = '', text = '';
    if (key === 'phone') { v = C.phone; href = v ? 'tel:' + v.replace(/[^\d+]/g, '') : ''; text = v || C.phoneMask || ''; }
    if (key === 'whatsapp') { v = digits(C.whatsappNumber); href = v ? waUrl('Hello ' + C.farmName + ',') : ''; text = v ? '+' + v : ''; }
    if (key === 'email') { v = C.email; href = v ? 'mailto:' + v : ''; text = v; }
    if (key === 'website') { v = C.websiteUrl; href = v; text = v ? v.replace(/^https?:\/\//, '') : ''; }
    if (key === 'location') { text = C.location; }
    if (key === 'name') { text = C.farmName; }
    if (!text) {
      // Cards marked data-hide-empty (WhatsApp, Email) disappear until a value is set in config.js.
      var card = el.closest('.info-card');
      if (card && card.hasAttribute('data-hide-empty')) { card.remove(); return; }
      el.innerHTML = '<span class="muted">Coming soon</span>';
      return;
    }
    if (href) {
      var a = document.createElement('a');
      a.href = href; a.textContent = text;
      if (key === 'whatsapp' || key === 'website') { a.target = '_blank'; a.rel = 'noopener'; }
      el.textContent = ''; el.appendChild(a);
    } else { el.textContent = text; }
  });

  // "Get Directions" button
  var dir = $('#getDirections'), mapNote = $('#mapNote');
  if (dir) {
    if (C.googleMapsUrl) {
      dir.href = C.googleMapsUrl; dir.target = '_blank'; dir.rel = 'noopener';
      if (mapNote) mapNote.textContent = 'Opens Google Maps in a new tab. The pin is a temporary location and may be updated.';
    } else {
      dir.setAttribute('aria-disabled', 'true'); dir.classList.add('disabled');
      dir.addEventListener('click', function (e) { e.preventDefault(); });
      if (mapNote) mapNote.textContent = 'The map link will be added soon.';
    }
  }

  // Embedded map (config.js: googleMapsEmbedUrl). Without it the placeholder stays.
  var mapBox = $('#mapBox');
  if (mapBox && C.googleMapsEmbedUrl) {
    mapBox.className = 'map-embed reveal in';
    mapBox.removeAttribute('role');
    mapBox.removeAttribute('aria-label');
    mapBox.innerHTML = '<iframe title="Map showing the location of ' + esc(C.farmName) + '" src="' + esc(C.googleMapsEmbedUrl) +
      '" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>';
  }

  // While WhatsApp is switched off, the enquiry form is replaced by a short notice.
  var cfWrap = $('#cfWrap'), cfOff = $('#cfOff');
  if (cfWrap && cfOff && !hasWhatsApp()) {
    cfWrap.hidden = true;
    cfOff.hidden = false;
    var cfLead = $('#cfLead'), cfCall = $('#cfCall');
    if (cfLead) cfLead.textContent = 'Our online enquiry form is coming soon.';
    if (cfCall) {
      if (C.phone) { cfCall.href = 'tel:' + C.phone.replace(/[^\d+]/g, ''); cfCall.textContent = 'Call ' + C.phone; }
      else {
        var cp = cfCall.parentNode; if (cp) cp.style.display = 'none';
        var cs = cfOff.querySelector('strong');
        if (cs && cs.nextSibling) cs.nextSibling.textContent = ' Please check back soon.';
      }
    }
  }

  // Enquiry form (sends through WhatsApp, nothing is stored or emailed)
  var cf = $('#contactForm');
  if (cf) {
    var cfStatus = $('#cfStatus');
    cf.addEventListener('submit', function (e) {
      e.preventDefault();
      var f = cf.elements, first = null;
      if (f.cfax && f.cfax.value) return;   // hidden trap field: only spam bots fill it in
      var checks = [
        [f.cname, f.cname.value.trim().length > 1],
        [f.cemail, f.cemail.value.trim() === '' || isEmail(f.cemail.value.trim())],
        [f.cmobile, isPhone(f.cmobile.value.trim())],
        [f.csubject, f.csubject.value.trim().length > 1],
        [f.cmessage, f.cmessage.value.trim().length > 2]
      ];
      checks.forEach(function (c) { var bad = !c[1]; setBad(c[0], bad); if (bad && !first) first = c[0]; });
      if (first) { cfStatus.textContent = 'Please correct the highlighted fields.'; first.focus(); return; }
      var lines = ['Hello ' + C.farmName + ',', '',
        'Name: ' + f.cname.value.trim(),
        'Mobile: ' + f.cmobile.value.trim()];
      if (f.cemail.value.trim()) lines.push('Email: ' + f.cemail.value.trim());
      lines.push('Subject: ' + f.csubject.value.trim(), '', f.cmessage.value.trim());
      var opened = sendWhatsApp(lines.join('\n'));
      cfStatus.textContent = opened
        ? 'WhatsApp should now be open with your message ready. Please press Send in WhatsApp. We only receive your message once you send it there.'
        : '';
    });
  }

  /* ---------- 10. Canonical link (only when websiteUrl is set in config.js) ---------- */
  if (C.websiteUrl) {
    var file = (location.pathname.split('/').pop() || 'index.html');
    var full = C.websiteUrl.replace(/\/$/, '') + '/' + (file === 'index.html' ? '' : file);
    var link = document.querySelector('link[rel=canonical]') || document.createElement('link');
    link.rel = 'canonical'; link.href = full;
    if (!link.parentNode) document.head.appendChild(link);
    // Social-sharing tags need full web addresses, so they are completed here.
    var base = C.websiteUrl.replace(/\/$/, '') + '/';
    function setMeta(prop, val) {
      var m = document.querySelector('meta[property="' + prop + '"]');
      if (!m) { m = document.createElement('meta'); m.setAttribute('property', prop); document.head.appendChild(m); }
      m.setAttribute('content', val);
    }
    setMeta('og:url', full);
    setMeta('og:image', base + 'assets/images/hero.jpg');
  }

  /* ---------- Share with booking.js ---------- */
  window.Roopi = {
    config: C, esc: esc, $: $, $$: $$, isEmail: isEmail, isPhone: isPhone, setBad: setBad,
    openModal: openModal, closeModal: closeModal, wireModal: wireModal,
    sendWhatsApp: sendWhatsApp, hasWhatsApp: hasWhatsApp, digits: digits
  };
})();
