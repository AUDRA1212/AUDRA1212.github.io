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

  function goTo(id) {
    var target = document.querySelector(id);
    if (!target) return;
    if (!modal.hidden) close();
    var top = target.getBoundingClientRect().top + window.scrollY - 54;
    window.scrollTo({ top: Math.max(0, top), behavior: reduced ? 'auto' : 'smooth' });
    if (history.replaceState) history.replaceState(null, '', id);
  }

  /* ───────── loncat antar lembar ───────── */
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[href^="#"]');
    if (!a) return;

    var id = a.getAttribute('href');
    if (id === '#' || id.length < 2) return;
    if (!document.querySelector(id)) return;

    e.preventDefault();
    goTo(id);
  });

  /* ───────── salin ke clipboard ───────── */
  function copyText(text, btn) {
    var done = function () {
      if (!btn) return;
      var orig = btn.dataset.orig || btn.textContent;
      btn.dataset.orig = orig;
      btn.textContent = 'tersalin!';
      btn.classList.add('ok');
      clearTimeout(btn._t);
      btn._t = setTimeout(function () {
        btn.textContent = orig;
        btn.classList.remove('ok');
      }, 1800);
    };

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, fallback);
    } else {
      fallback();
    }

    function fallback() {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); } catch (err) {}
      document.body.removeChild(ta);
      done();
    }
  }

  var copyEmailBtn = $('#copyEmail');
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', function () {
      copyText(copyEmailBtn.dataset.copy || 'audravaullens@gmail.com', copyEmailBtn);
    });
  }

  /* ───────── command palette (Ctrl+K) ───────── */
  (function commandPalette() {
    var cmd = $('#cmdModal');
    var cmdOpen = $('#cmdOpen');
    var cmdClose = $('#cmdClose');
    var cmdInput = $('#cmdInput');
    var cmdList = $('#cmdList');
    if (!cmd || !cmdInput || !cmdList) return;

    var cmdLastFocus = null;
    var activeIdx = 0;

    var items = [
      { label: 'Profil & Data Diri', tag: '01 · PROFIL', run: function () { goTo('#s01'); } },
      { label: 'Keahlian & Tech Stack', tag: '02 · KEAHLIAN', run: function () { goTo('#s02'); } },
      { label: 'Qursiku (Proyek Unggulan)', tag: '03 · PROYEK', run: function () { goTo('#s03'); } },
      { label: 'Project Lainnya', tag: '04 · PROYEK', run: function () { goTo('#s04'); } },
      { label: 'Riwayat & 8 Sertifikat', tag: '05 · RIWAYAT', run: function () { goTo('#s05'); } },
      { label: 'Kontak & Dokumen CV', tag: '06 · KONTAK', run: function () { goTo('#s06'); } },

      { label: 'Detail Project: Qursiku', tag: 'DETAIL', run: function () { open('qursiku'); } },
      { label: 'Detail Project: Profil SMK Telkom Purwokerto', tag: 'DETAIL', run: function () { open('telkom'); } },
      { label: 'Detail Project: Kedai Djayakarta (Sistem Pager QR)', tag: 'DETAIL', run: function () { open('djayakarta'); } },
      { label: 'Detail Project: School Task Manager (UKK RPL)', tag: 'DETAIL', run: function () { open('ukk'); } },
      { label: 'Detail Project: Ubi Mozza', tag: 'DETAIL', run: function () { open('ubimozza'); } },
      { label: 'Detail Project: TokoKu (E-Commerce PHP)', tag: 'DETAIL', run: function () { open('tokoku'); } },
      { label: 'Detail Project: PKL Web Demo & DevSecOps', tag: 'DETAIL', run: function () { open('pkl'); } },
      { label: 'Detail Project: Portal Prediksi Kesehatan & CNN', tag: 'DETAIL', run: function () { open('mlweb'); } },
      { label: 'Detail Project: Furnex', tag: 'DETAIL', run: function () { open('furnex'); } },
      { label: 'Detail Project: Cloud Bank', tag: 'DETAIL', run: function () { open('cloudbank'); } },
      { label: 'Detail Project: Flappy Bird 2D', tag: 'DETAIL', run: function () { open('flappy'); } },
      { label: 'Detail Project: Aplikasi Kasir', tag: 'DETAIL', run: function () { open('kasir'); } },

      { label: 'Salin Email · audravaullens@gmail.com', tag: 'KONTAK', run: function () { copyText('audravaullens@gmail.com', copyEmailBtn); } },
      { label: 'Buka CV (PDF)', tag: 'DOKUMEN', href: 'assets/docs/CV-Vaulens-Audra-Pulyara.pdf' },
      { label: 'Buka Portofolio (PDF)', tag: 'DOKUMEN', href: 'assets/docs/Portofolio-Vaulens-Audra-Pulyara.pdf' },
      { label: 'Buka GitHub (@AUDRA1212)', tag: 'TAUTAN', href: 'https://github.com/AUDRA1212' },
      { label: 'Buka LinkedIn · Vaulens Audra Pulyara', tag: 'TAUTAN', href: 'https://www.linkedin.com/in/vaulens-audra-pulyara-a97299346/' },

      { label: 'Sertifikat: Estha Webinar AI (2025)', tag: 'SERTIFIKAT', href: 'assets/docs/Sertifikat-Estha-Webinar-AI-2025.jpg' },
      { label: 'Sertifikat: Azure AI-900 Prep (2025)', tag: 'SERTIFIKAT', href: 'assets/docs/Sertifikat-Azure-AI-900.pdf' },
      { label: 'Sertifikat: Telkom DigiUp 2025', tag: 'SERTIFIKAT', href: 'assets/docs/Sertifikat-Telkom-DigiUp-2025.pdf' },
      { label: 'Sertifikat: STEMATEL Insight (2026)', tag: 'SERTIFIKAT', href: 'assets/docs/Sertifikat-STEMATEL-Insight-2026.pdf' },
      { label: 'Sertifikat: JHIC 2026 Web Development', tag: 'SERTIFIKAT', href: 'assets/docs/Sertifikat-JHIC-2026.pdf' },
      { label: 'Sertifikat: AI Ready ASEAN (2026)', tag: 'SERTIFIKAT', href: 'assets/docs/Sertifikat-AI-Ready-ASEAN-2026.pdf' },
      { label: 'Sertifikat: Gemini Certified Student K12 (2026)', tag: 'SERTIFIKAT', href: 'assets/docs/Sertifikat-Gemini-Certified-Student-2026.jpg' },
      { label: 'Sertifikat: Action AI Essentials Stage 1 (2026)', tag: 'SERTIFIKAT', href: 'assets/docs/Sertifikat-Action-AI-Essentials-2026.pdf' }
    ];

    var filtered = items.slice();

    function exec(item) {
      closeCmd();
      if (item.run) item.run();
      else if (item.href) window.open(item.href, '_blank', 'noopener');
    }

    function render() {
      var q = cmdInput.value.trim().toLowerCase();
      filtered = !q ? items.slice() : items.filter(function (it) {
        return it.label.toLowerCase().indexOf(q) !== -1 || it.tag.toLowerCase().indexOf(q) !== -1;
      });
      if (activeIdx >= filtered.length) activeIdx = 0;

      cmdList.innerHTML = '';
      if (!filtered.length) {
        var empty = document.createElement('li');
        empty.className = 'cmd__empty';
        empty.textContent = 'Tidak ditemukan: "' + cmdInput.value.trim() + '"';
        cmdList.appendChild(empty);
        return;
      }

      filtered.forEach(function (it, i) {
        var li = document.createElement('li');
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'cmd__item' + (i === activeIdx ? ' on' : '');
        btn.setAttribute('role', 'option');
        btn.setAttribute('aria-selected', String(i === activeIdx));

        var b = document.createElement('b');
        b.textContent = it.label;
        var sp = document.createElement('span');
        sp.textContent = it.tag;

        btn.appendChild(b);
        btn.appendChild(sp);
        btn.addEventListener('click', function () { exec(it); });
        btn.addEventListener('mouseenter', function () {
          activeIdx = i;
          syncHighlight();
        });
        li.appendChild(btn);
        cmdList.appendChild(li);
      });
    }

    function syncHighlight() {
      var btns = $$('.cmd__item', cmdList);
      btns.forEach(function (b, i) {
        var on = i === activeIdx;
        b.classList.toggle('on', on);
        b.setAttribute('aria-selected', String(on));
        if (on) b.scrollIntoView({ block: 'nearest' });
      });
    }

    function openCmd() {
      if (!modal.hidden) close();
      if (idx.classList.contains('open')) closeMenu();
      cmdLastFocus = document.activeElement;
      cmd.hidden = false;
      document.body.classList.add('lock');
      cmdInput.value = '';
      activeIdx = 0;
      render();
      requestAnimationFrame(function () { cmdInput.focus(); });
    }

    function closeCmd() {
      if (cmd.hidden) return;
      cmd.hidden = true;
      document.body.classList.remove('lock');
      if (cmdLastFocus && cmdLastFocus.focus) cmdLastFocus.focus();
    }

    if (cmdOpen) cmdOpen.addEventListener('click', openCmd);
    if (cmdClose) cmdClose.addEventListener('click', closeCmd);
    $$('[data-cmd-close]', cmd).forEach(function (el) { el.addEventListener('click', closeCmd); });

    cmdInput.addEventListener('input', function () {
      activeIdx = 0;
      render();
    });

    document.addEventListener('keydown', function (e) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (cmd.hidden) openCmd();
        else closeCmd();
        return;
      }
      if (cmd.hidden) return;

      if (e.key === 'Escape') { e.preventDefault(); closeCmd(); return; }
      if (e.key === 'ArrowDown' && filtered.length) {
        e.preventDefault();
        activeIdx = (activeIdx + 1) % filtered.length;
        syncHighlight();
      } else if (e.key === 'ArrowUp' && filtered.length) {
        e.preventDefault();
        activeIdx = (activeIdx - 1 + filtered.length) % filtered.length;
        syncHighlight();
      } else if (e.key === 'Enter' && filtered.length) {
        e.preventDefault();
        exec(filtered[activeIdx] || filtered[0]);
      }
    });
  })();

})();
