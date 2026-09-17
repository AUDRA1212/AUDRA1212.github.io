/* ═══════════════════════════════════════════════════════════
   Satu engkol penggerak: seluruh gerakan diikat ke satu
   timeline scroll — bukan tumpukan efek yang berdiri sendiri.
   ═══════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $  = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  var yearEl = $('#year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ───────── penggambaran bertahap ─────────
     Tidak memakai observer sendiri. Blok teks ikut engkol yang sama dengan
     baris tabel: satu penangan scroll di bawah yang menyalakan keduanya. */
  var draws = $$('[data-draw]');

  // jeda berurutan per lembar, supaya satu lembar terbaca sebagai satu
  // gerakan dan bukan sebagai elemen-elemen yang berdiri sendiri
  $$('.sheet').forEach(function (sheet) {
    $$('[data-draw]', sheet).forEach(function (el, i) {
      el.style.setProperty('--dly', (i * 0.075).toFixed(3) + 's');
    });
  });

  // Baru sekarang halaman boleh menyembunyikan apa pun: skrip ini terbukti
  // jalan. Tanpa baris ini CSS membiarkan semuanya tampil penuh.
  if (!reduced) document.documentElement.classList.add('rig');
  else draws.forEach(function (el) { el.classList.add('on'); });

  /* ───────── angka ukur berhitung naik ───────── */
  (function counters() {
    var nums = $$('[data-count]');
    if (!nums.length) return;

    var run = function (el) {
      var target = parseInt(el.dataset.count, 10) || 0;
      if (reduced) { el.textContent = String(target); return; }

      var dur = 900, t0 = null;
      var step = function (ts) {
        if (t0 === null) t0 = ts;
        var p = Math.min(1, (ts - t0) / dur);
        var eased = 1 - Math.pow(1 - p, 3);           // ease-out kubik
        el.textContent = String(Math.round(target * eased));
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };

    if (!('IntersectionObserver' in window)) {
      nums.forEach(function (el) { el.textContent = el.dataset.count; });
      return;
    }

    var seen = false;
    var io = new IntersectionObserver(function (entries) {
      seen = true;
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        run(e.target);
        io.unobserve(e.target);
      });
    }, { threshold: 0.4 });

    nums.forEach(function (el) { io.observe(el); });
    setTimeout(function () {
      if (seen) return;
      io.disconnect();
      nums.forEach(function (el) { el.textContent = el.dataset.count; });
    }, 1600);
  })();

  /* ───────── indeks lembar: garis progres, lembar aktif, menu ───────── */
  var idx = $('#idx');
  var rule = $('#idxRule');
  var nowEl = $('#idxNow');
  var burger = $('#idxBurger');
  var sheetsNav = $('#idxSheets');
  var links = $$('#idxSheets a');

  function closeMenu() {
    idx.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
    burger.setAttribute('aria-label', 'Buka indeks lembar');
    document.body.classList.remove('lock');
  }

  burger.addEventListener('click', function () {
    var open = idx.classList.toggle('open');
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Tutup indeks lembar' : 'Buka indeks lembar');
    document.body.classList.toggle('lock', open);
  });

  sheetsNav.addEventListener('click', function (e) {
    if (e.target.closest('a')) closeMenu();
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && idx.classList.contains('open')) closeMenu();
  });

  /* Satu engkol: baris tabel dan daftar bagian tidak memakai transisi
     sendiri-sendiri. Garisnya digambar langsung oleh posisi scroll, jadi
     gerakan halaman benar-benar berasal dari satu penggerak. */
  var rigged = $$('[data-rig]');
  var ticking = false;

  function rig() {
    var vh = window.innerHeight;

    // Baris tabel: garisnya mengikuti scroll secara terus-menerus.
    // Yang sudah terlewat dikunci ke 1 dan yang belum datang ke 0 — bukan
    // dilewati — supaya lompatan (tautan lembar, tombol End) tidak
    // meninggalkan baris tersangkut setengah gambar.
    for (var i = 0; i < rigged.length; i++) {
      var r = rigged[i].getBoundingClientRect();
      // 0 saat baris masuk dari bawah, 1 saat sudah naik seperempat layar
      var p = (vh - r.top) / (vh * 0.42);
      rigged[i].style.setProperty('--rp', Math.min(1, Math.max(0, p)).toFixed(3));
    }

    // blok teks: sekali lewati garis, tetap menyala — engkol yang sama
    for (var j = draws.length - 1; j >= 0; j--) {
      if (draws[j].getBoundingClientRect().top < vh * 0.92) {
        draws[j].classList.add('on');
        draws.splice(j, 1);
      }
    }

    ticking = false;
  }

  function onScroll() {
    var max = document.documentElement.scrollHeight - window.innerHeight;
    var p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    if (rule) rule.style.transform = 'scaleX(' + p.toFixed(4) + ')';

    if (!reduced && rigged.length && !ticking) {
      ticking = true;
      requestAnimationFrame(rig);
    }
  }

  // CSS memberi --rp nilai 1 supaya konten tetap tampil bila skrip ini
  // tidak pernah jalan. Karena kita di sini, skripnya jalan: turunkan ke 0
  // sesaat, lalu rig() langsung mengisi nilai sebenarnya di frame yang sama.
  if (!reduced) {
    rigged.forEach(function (el) { el.style.setProperty('--rp', '0'); });
  }
  onScroll();
  rig();
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', function () { onScroll(); rig(); }, { passive: true });

  // lembar aktif — dihitung dari posisi, bukan dari rasio perpotongan.
  // Rasio memilih lembar terbesar yang terlihat, bukan lembar yang sedang
  // dibaca, sehingga di puncak halaman ia sempat menunjuk lembar 02.
  (function active() {
    var sheets = $$('.sheet');
    if (!sheets.length) return;

    var current = null;

    function sync() {
      var line = 90;                       // tepat di bawah indeks lembar
      var pick = sheets[0];

      for (var i = 0; i < sheets.length; i++) {
        if (sheets[i].getBoundingClientRect().top <= line) pick = sheets[i];
      }
      // di dasar halaman, lembar terakhir yang sedang dibaca
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
        pick = sheets[sheets.length - 1];
      }
      if (pick === current) return;
      current = pick;

      links.forEach(function (a) {
        a.classList.toggle('on', a.getAttribute('href') === '#' + pick.id);
      });
      if (nowEl) nowEl.textContent = pick.dataset.sheet;
    }

    sync();
    window.addEventListener('scroll', sync, { passive: true });
    window.addEventListener('resize', sync, { passive: true });
  })();

  /* ───────── lembar detail (modal) ───────── */
  var modal = $('#modal');
  var panel = $('.det__panel', modal);
  var scroll = $('#modalScroll');
  var closeBtn = $('#modalClose');
  var lastFocus = null;
  var isOpen = false;
  var closeTimer = null;

  function t(s) { return String(s == null ? '' : s); } // konten statis, ditulis sendiri

  function build(c) {
    var h = '';

    h += '<h2 class="cs__t" id="modalTitle">' + t(c.title) + '</h2>';
    if (c.sub) h += '<p class="cs__s">' + t(c.sub) + '</p>';

    if (c.meta && c.meta.length) {
      h += '<ul class="cs__meta">';
      c.meta.forEach(function (tag) { h += '<li>' + t(tag) + '</li>'; });
      h += '</ul>';
    }

    if (c.links && c.links.length) {
      h += '<div class="cs__links">';
      c.links.forEach(function (l) {
        h += '<a class="btn btn--sm' + (l.solid ? ' btn--ink' : '') + '" href="' + t(l.href) +
             '" target="_blank" rel="noopener">' + t(l.label) + '</a>';
      });
      h += '</div>';
    }

    if (c.blocks && c.blocks.length) {
      h += '<div class="cs__grid">';
      c.blocks.forEach(function (b) {
        if (!b || (!b.p && !b.list)) return;
        h += '<section class="cs__b' + (b.wide ? ' cs__w' : '') + '"><h4>' + t(b.h) + '</h4>';
        if (b.p) b.p.forEach(function (par) { h += '<p>' + t(par) + '</p>'; });
        if (b.list && b.list.length) {
          h += '<ul>';
          b.list.forEach(function (item) { h += '<li>' + t(item) + '</li>'; });
          h += '</ul>';
        }
        h += '</section>';
      });
      h += '</div>';
    }

    (c.galleries || []).forEach(function (g) {
      if (!g.shots || !g.shots.length) return;
      h += '<div class="cs__g"><h4>' + t(g.title) + '</h4>';
      h += '<div class="cs__shots cs__shots--' + (g.layout || 'wide') + '">';
      g.shots.forEach(function (s) {
        h += '<figure><img src="' + t(s.src) + '" alt="' + t(s.alt) + '" loading="lazy">' +
             (s.cap ? '<figcaption>' + t(s.cap) + '</figcaption>' : '') + '</figure>';
      });
      h += '</div></div>';
    });

    return h;
  }

  function open(key) {
    var c = (window.CASES || {})[key];
    if (!c) return;

    clearTimeout(closeTimer);
    closeTimer = null;

    if (!isOpen) lastFocus = document.activeElement;
    isOpen = true;

    scroll.innerHTML = build(c);
    scroll.scrollTop = 0;

    modal.hidden = false;
    document.body.classList.add('lock');
    requestAnimationFrame(function () { modal.classList.add('on'); });
    closeBtn.focus();
  }

  function close() {
    if (!isOpen) return;
    isOpen = false;

    modal.classList.remove('on');
    document.body.classList.remove('lock');

    var done = function () {
      closeTimer = null;
      if (isOpen) return;                 // sudah dibuka lagi sementara menunggu
      modal.hidden = true;
      scroll.innerHTML = '';
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    };

    clearTimeout(closeTimer);
    if (reduced) done();
    else closeTimer = setTimeout(done, 340);
  }

  $$('[data-open]').forEach(function (btn) {
    btn.addEventListener('click', function () { open(btn.dataset.open); });
  });

  closeBtn.addEventListener('click', close);
  $$('[data-close]', modal).forEach(function (el) { el.addEventListener('click', close); });

  document.addEventListener('keydown', function (e) {
    if (modal.hidden) return;
    if (e.key === 'Escape') { close(); return; }
    if (e.key !== 'Tab') return;

    var f = $$('a[href], button, [tabindex]:not([tabindex="-1"])', panel)
      .filter(function (el) { return el.offsetParent !== null; });
    if (!f.length) return;

    var first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });

  /* ───────── loncat antar lembar ───────── */
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[href^="#"]');
    if (!a) return;

    var id = a.getAttribute('href');
    if (id === '#' || id.length < 2) return;

    var target = document.querySelector(id);
    if (!target) return;

    e.preventDefault();
    if (!modal.hidden) close();

    var top = target.getBoundingClientRect().top + window.scrollY - 54;
    window.scrollTo({ top: Math.max(0, top), behavior: reduced ? 'auto' : 'smooth' });
    if (history.replaceState) history.replaceState(null, '', id);
  });

})();
