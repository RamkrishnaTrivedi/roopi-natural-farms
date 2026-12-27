/* =====================================================================
   ROOPI NATURAL FARMS - SHARED SITE SCRIPT (used on every page)
   Sections in this file:
     1. Helpers
     2. Header and footer (written once here, shown on every page)
     3. Page behaviour: scroll, menu, reveal animations, parallax
     4. Pop-up windows (modal helper)
     5. Form sender (Formspree)
     6. Products (cards are built from assets/js/products.js)
     7. Gallery filter and picture viewer (lightbox)
     8. Farm Life tabs
     9. Contact page (contact details and enquiry form)
    10. Search-engine links (canonical)
   The site is static. Only the two forms talk to Formspree (formEndpoint in config.js).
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

  /* ---------- 5. Form sender (Formspree) ---------- */
  // The endpoint comes from config.js. Messages go to the farm's inbox through Formspree.
  function hasForm() { return C.formsOn !== false && /^https:\/\/formspree\.io\/f\/[A-Za-z0-9]+$/.test(String(C.formEndpoint || '')); }

  var lastSent = 0;
  /* Sends fields to Formspree. Calls back with (ok, text). Nothing is stored on this website. */
  function submitForm(fields, cb) {
    if (!hasForm()) { cb(false, 'not-configured'); return; }
    var now = Date.now();
    if (now - lastSent < 20000) { cb(false, 'wait'); return; }   // simple brake against double clicks
    lastSent = now;
    var body = new FormData();
    Object.keys(fields).forEach(function (k) { if (fields[k] !== '' && fields[k] != null) body.append(k, fields[k]); });
    body.append('_gotcha', '');
    var done = false;
    function finish(ok, t) { if (done) return; done = true; if (!ok) lastSent = 0; cb(ok, t); }
    var ctl = window.AbortController ? new AbortController() : null;
    var timer = setTimeout(function () { if (ctl) ctl.abort(); finish(false, 'timeout'); }, 15000);
    fetch(C.formEndpoint, {
      method: 'POST',
      headers: { 'Accept': 'application/json' },
      body: body,
      credentials: 'omit',
      signal: ctl ? ctl.signal : undefined
    }).then(function (r) {
      clearTimeout(timer);
      if (r.ok) { finish(true, 'sent'); return; }
      return r.json().catch(function () { return {}; }).then(function (j) {
        var m = (j && j.errors && j.errors[0] && (j.errors[0].message || j.errors[0].code)) || j.error || '';
        finish(false, 'http ' + r.status + (m ? ': ' + m : ''));
      });
    }).catch(function () { clearTimeout(timer); finish(false, 'network'); });
  }
  function failText(why) {
    return why === 'wait' ? 'Your message was just sent. Please wait a few seconds before sending another.'
      : 'Sorry, we could not send your message. Please try again in a moment.' + (why && why !== 'network' && why !== 'timeout' ? ' (Reason: ' + why + ')' : '');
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
    html += '<button type="button" class="btn btn-green btn-block" data-enquire="' + esc(p.id) + '">' + 'Enquire' + '</button>' +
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
    window.location.href = 'contact.html?product=' + encodeURIComponent(p.id) + '#enquiry';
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
    if (key === 'email') { v = C.email; href = v ? 'mailto:' + v : ''; text = v; }
    if (key === 'website') { v = C.websiteUrl; href = v; text = v ? v.replace(/^https?:\/\//, '') : ''; }
    if (key === 'location') { text = C.location; }
    if (key === 'name') { text = C.farmName; }
    if (!text) {
      // Cards marked data-hide-empty (Email) disappear until a value is set in config.js.
      var card = el.closest('.info-card');
      if (card && card.hasAttribute('data-hide-empty')) { card.remove(); return; }
      el.innerHTML = '<span class="muted">Coming soon</span>';
      return;
    }
    if (href) {
      var a = document.createElement('a');
      a.href = href; a.textContent = text;
      if (key === 'website') { a.target = '_blank'; a.rel = 'noopener'; }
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

  // Until a Formspree endpoint is set in config.js, the form is replaced by a short notice.
  var cfWrap = $('#cfWrap'), cfOff = $('#cfOff');
  if (cfWrap && cfOff && !hasForm()) {
    cfWrap.hidden = true;
    cfOff.hidden = false;
    var cfLead = $('#cfLead');
    if (cfLead) cfLead.textContent = 'Our online enquiry form is coming soon.';
  }

  // Enquiry form: sent to the farm's inbox through Formspree
  var cf = $('#contactForm');
  if (cf) {
    var cfStatus = $('#cfStatus'), cfBtn = $('button[type=submit]', cf);
    // Arriving from a product's "Enquire" button: prefill the subject.
    try {
      var pid = new URLSearchParams(location.search).get('product');
      var pr = pid && PRODUCTS.filter(function (x) { return x.id === pid; })[0];
      if (pr) {
        cf.elements.csubject.value = 'Enquiry about ' + pr.name;
        cf.elements.cmessage.value = 'Hello, I am interested in your ' + pr.name + '. Could you please share its availability and pricing?';
      }
    } catch (e) { /* ignore */ }
    cf.addEventListener('submit', function (e) {
      e.preventDefault();
      var f = cf.elements, first = null;
      if (f._gotcha && f._gotcha.value) return;   // hidden trap field: only spam bots fill it in
      var checks = [
        [f.cname, f.cname.value.trim().length > 1],
        [f.cemail, isEmail(f.cemail.value.trim())],
        [f.cmobile, f.cmobile.value.trim() === '' || isPhone(f.cmobile.value.trim())],
        [f.csubject, f.csubject.value.trim().length > 1],
        [f.cmessage, f.cmessage.value.trim().length > 2]
      ];
      checks.forEach(function (c) { var bad = !c[1]; setBad(c[0], bad); if (bad && !first) first = c[0]; });
      if (first) { cfStatus.textContent = 'Please correct the highlighted fields.'; first.focus(); return; }
      cfStatus.textContent = 'Sending...';
      cfBtn.disabled = true;
      submitForm({
        _subject: 'Website enquiry: ' + f.csubject.value.trim(),
        _replyto: f.cemail.value.trim(),
        form: 'Contact enquiry',
        name: f.cname.value.trim(),
        email: f.cemail.value.trim(),
        mobile: f.cmobile.value.trim(),
        subject: f.csubject.value.trim(),
        message: f.cmessage.value.trim()
      }, function (ok, why) {
        cfBtn.disabled = false;
        if (ok) { cf.reset(); cfStatus.textContent = 'Thank you. Your message has been sent to the farm. We will reply by email.'; }
        else cfStatus.textContent = failText(why);
      });
    });
  }


  /* ---------- Floating leaves (decorative; skipped when reduced motion is on) ---------- */
  (function () {
    if (reduce) return;
    function addLeaves(host, count) {
      if (!host) return;
      var box = document.createElement('div');
      box.className = 'leaves'; box.setAttribute('aria-hidden', 'true');
      var cols = ['#52B788', '#40916C', '#D4A373', '#95d5b2', '#A47148'];
      for (var i = 0; i < count; i++) {
        var l = document.createElement('span');
        l.className = 'fleaf';
        l.style.cssText = '--x:' + (Math.random() * 96).toFixed(1) + '%;--s:' + (12 + Math.random() * 14).toFixed(0) + 'px;--t:' +
          (16 + Math.random() * 14).toFixed(1) + 's;--dl:-' + (Math.random() * 28).toFixed(1) + 's;--sp:' + (2.5 + Math.random() * 3).toFixed(1) +
          's;--c:' + cols[i % cols.length];
        l.innerHTML = '<svg viewBox="0 0 24 24"><path d="M21 3C9 3 3 9 3 17c0 1.5.3 2.8.8 4 .6-4 3-8 7.2-11-3.2 3.4-5.2 7-5.6 11.3C16 20.3 21 14 21 3z"/></svg>';
        box.appendChild(l);
      }
      host.insertBefore(box, host.firstChild);
    }
    addLeaves(document.querySelector('.hero'), 10);
    addLeaves(document.querySelector('.scene'), 6);
  })();


  /* ---------- Hero layers drift, and the bullock cart travels with the scroll ---------- */
  (function () {
    var layers = [].slice.call(document.querySelectorAll('.hs-layer'));
    var lane = $('#cartLane'), cart = $('#cart'), wheel = $('#cartWheel');
    if (!layers.length && !lane) return;
    var ticking = false;
    function frame() {
      ticking = false;
      var y = window.pageYOffset || 0;
      if (!reduce && y < window.innerHeight * 1.2) {
        layers.forEach(function (l) { l.style.transform = 'translate3d(0,' + (-y * parseFloat(l.getAttribute('data-depth'))).toFixed(1) + 'px,0)'; });
      }
      if (lane && cart) {
        var r = lane.getBoundingClientRect(), vh = window.innerHeight, w = lane.clientWidth, cw = cart.getBoundingClientRect().width || 240;
        var p = reduce ? 0.5 : Math.min(Math.max((vh - r.top) / (vh + r.height), 0), 1);
        var x = p * (w + cw) - cw;
        cart.style.transform = 'translate3d(' + x.toFixed(1) + 'px,0,0)';
        if (wheel && !reduce) wheel.setAttribute('transform', 'translate(240 96) rotate(' + (x * 1.1).toFixed(1) + ')');
      }
    }
    function req() { if (!ticking) { ticking = true; requestAnimationFrame(frame); } }
    window.addEventListener('scroll', req, { passive: true });
    window.addEventListener('resize', req);
    frame();
  })();

  /* ---------- Back to top button ---------- */
  (function () {
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'to-top'; b.setAttribute('aria-label', 'Back to top');
    b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 15l6-6 6 6"/></svg>';
    b.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });
    document.body.appendChild(b);
    window.addEventListener('scroll', function () { b.classList.toggle('show', window.scrollY > 900); }, { passive: true });
  })();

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
    submitForm: submitForm, hasForm: hasForm, failText: failText, digits: digits
  };
})();
