/* Detektif Scam Jilid 1 — logika aplikasi.
   Layar mengikuti desain final (S01–S39 + pop-up). Isi ada di data.js, ilustrasi di art.js. */
(function () {
  'use strict';
  const D = window.DS, A = window.ART;
  const $app = document.getElementById('app');
  const KEY = 'detektif-scam-v2';

  /* ---------- Penyimpanan ---------- */
  const fresh = () => ({
    pid: 'DS-' + Date.now().toString(36).toUpperCase() + '-' + Math.random().toString(36).slice(2, 6).toUpperCase(), kirim: {},
    nama: '', lv: 'smp', gr: '8', setuju: true, mulai: null,
    pre: { ans: [], skor: null }, post: { ans: [], skor: null, urut: null },
    kasus: { 1: {}, 2: {}, 3: {}, 4: {} },
    set: { sfx: true, narasi: true, size: 1 }
  });
  let S;
  try { S = Object.assign(fresh(), JSON.parse(localStorage.getItem(KEY) || 'null') || {}); } catch (e) { S = fresh(); }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
  if (!S.pid) { S.pid = 'DS-' + Date.now().toString(36).toUpperCase() + '-' + Math.random().toString(36).slice(2, 6).toUpperCase(); save(); }
  S.kirim = S.kirim || {};

  /* Data penelitian: dikirim otomatis ke Google Sheet kelompok (lihat apps-script/Code.gs).
     Tidak ada tombol di layar siswa. Kalau gagal (offline), dicoba lagi saat aplikasi dibuka berikutnya. */
  function dataPenelitian(tahap) {
    const kas = {};
    [1, 2, 3, 4].forEach((i) => { const k = S.kasus[i] || {}; kas['kuis_k' + i] = k.kuisBenar ?? ''; kas['bukti_k' + i] = i === 4 ? (k.placed || '') : (k.bukti || []).length || ''; });
    const L4 = 'ABCD';
    return Object.assign({
      id: S.pid, tahap, waktu: new Date().toISOString(), nama: S.nama,
      jenjang: S.lv === 'umum' ? 'Umum' : S.lv === 'smp' ? 'SMP' : 'SMA/SMK', kelas: S.lv === 'umum' ? '' : S.gr,
      setuju: S.setuju ? 'ya' : 'tidak',
      tes_awal: S.pre.skor ?? '', tes_akhir: S.post.skor ?? '',
      kenaikan: S.pre.skor != null && S.post.skor != null ? S.post.skor - S.pre.skor : '',
      kasus_selesai: [1, 2, 3, 4].filter((i) => (S.kasus[i] || {}).selesai).length,
      telepon_k3: (S.kasus[3] || {}).telepon == null ? '' : (S.kasus[3].telepon ? 'benar' : 'salah'),
      salah_urut_k4: (S.kasus[4] || {}).salahUrut || 0,
      jawaban_awal: (S.pre.ans || []).map((x) => L4[x] || '-').join(''), jawaban_akhir: (S.post.ans || []).map((x) => L4[x] || '-').join(''),
      mulai: S.mulai || '', durasi_menit: S.mulai ? Math.round((Date.now() - Date.parse(S.mulai)) / 60000) : '',
      perangkat: /Mobi|Android|iPhone/i.test(navigator.userAgent) ? 'HP' : 'Laptop/PC'
    }, kas);
  }
  async function kirimData(tahap) {
    const url = (window.DS && DS.info.endpointData) || '';
    S.antre = S.antre || [];
    if (tahap) { S.antre = S.antre.filter((t) => t !== tahap).concat(tahap); save(); }
    if (!url || !S.setuju || !navigator.onLine) return;
    for (const t of S.antre.slice()) {
      try {
        await fetch(url, { method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(dataPenelitian(t)) });
        S.antre = S.antre.filter((x) => x !== t); S.kirim[t] = new Date().toISOString(); save();
      } catch (e) { break; }
    }
  }
  window.addEventListener('online', () => kirimData());

  const K = (id) => (S.kasus[id] = S.kasus[id] || {});
  const caseDone = (id) => !!K(id).selesai;
  const doneCount = () => [1, 2, 3, 4].filter(caseDone).length;
  const hasProgress = () => S.pre.skor !== null || !!S.nama;

  /* ---------- Ikon ---------- */
  const ic = (d, c = '#5C3D2E', s = 20, w = 1.9) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
  const P = {
    back: 'M15 5l-7 7 7 7', x: 'M6 6l12 12M18 6L6 18', arrow: 'M5 12h14M13 6l6 6-6 6', chev: 'M9 6l6 6-6 6', down: 'M6 9l6 6 6-6',
    sound: 'M4 9h3l5-4v14l-5-4H4z M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11', mute: 'M4 9h3l5-4v14l-5-4H4z M16 9l5 6M21 9l-5 6',
    menu: 'M5 7h14M5 12h14M5 17h9', lock: 'M5 11h14v10H5z M8 11V8a4 4 0 0 1 8 0v3', check: 'M5 12.5l4.5 4.5L19 7.5',
    play: 'M8 5v14l11-7z', pause: 'M8 5v14M16 5v14', info: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z M12 11v5 M12 7.5v.5',
    book: 'M4 5a2 2 0 0 1 2-2h12v16H6a2 2 0 0 0-2 2z M4 19V5 M8 7h6', help: 'M9 9a3 3 0 1 1 4 2.8c-.6.3-1 .9-1 1.6V14 M12 17.5v.5 M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z',
    user: 'M17 20a5 5 0 0 0-10 0 M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8z', gear: 'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z M19 12l2-1-1-3-2 .2-1.2-1.4.3-2-3-1-1 1.8h-1.7L10 3.8l-3 1 .3 2L6 8.2 4 8l-1 3 2 1v.7l-2 1 1 3 2-.2 1.2 1.4-.3 2 3 1 1-1.8h1.7l1 1.8 3-1-.3-2 1.2-1.4 2 .2 1-3-2-1z',
    shield: 'M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7z M9 12l2 2 4-4', alert: 'M12 3l9.5 17h-19z M12 10v4 M12 17v.5',
    phone: 'M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2', bank: 'M3 10l9-6 9 6 M5 10v9 M19 10v9 M9 10v9 M15 10v9 M3 21h18',
    globe: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z M3 12h18 M12 3a14 14 0 0 1 0 18 M12 3a14 14 0 0 0 0 18', ext: 'M14 4h6v6 M20 4l-9 9 M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5',
    share: 'M18 3.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z M6 9.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z M18 15.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z M8.2 10.8l7.6-4.4 M8.2 13.2l7.6 4.4',
    copy: 'M8 8h12v12H8z M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2', redo: 'M4 12a8 8 0 1 0 2.5-5.8 M4 4v4h4',
    mic: 'M12 3a3 3 0 0 1 3 3v6a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3z M5 11a7 7 0 0 0 14 0 M12 18v3', text: 'M4 20l5-14 5 14 M6 15h6 M15 20l3-8 3 8',
    list: 'M9 5h11 M9 12h11 M9 19h11 M4 5h.5 M4 12h.5 M4 19h.5', clock: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z M12 7v5l3 2', circleCheck: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z M8 12l3 3 5-6',
    chat: 'M4 20l1.5-4.5A8 8 0 1 1 8.5 19z', camera: 'M7 3h10a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z',
    dl: 'M12 4v11 M7 10l5 5 5-5 M5 20h14', link: 'M10 14a4 4 0 0 0 6 0l3-3a4 4 0 0 0-6-6l-1 1 M14 10a4 4 0 0 0-6 0l-3 3a4 4 0 0 0 6 6l1-1',
    store: 'M4 9l1.5-5h13L20 9 M4 9h16v11H4z M9 20v-6h6v6', box: 'M3 7l9-4 9 4v10l-9 4-9-4z M3 7l9 4 9-4 M12 11v10', search: 'M10.5 4.5a6 6 0 1 0 0 12 6 6 0 0 0 0-12z M15 15l5 5'
  };
  const hangup = `<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><g transform="rotate(135 12 12)"><path d="${P.phone}"/></g></svg>`;

  /* ---------- Suara ---------- */
  let ac = null;
  function tone(seq) {
    if (!S.set.sfx) return;
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)();
      let t = ac.currentTime;
      seq.forEach(([f, d, type = 'sine', v = 0.12]) => {
        const o = ac.createOscillator(), g = ac.createGain();
        o.type = type; o.frequency.value = f; g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
        o.connect(g).connect(ac.destination); o.start(t); o.stop(t + d); t += d * 0.85;
      });
    } catch (e) {}
  }
  /* Efek suara rekaman (assets/audio/sfx-*.mp3); kalau gagal dimuat, pakai nada Web Audio */
  const FX = {};
  ['notif', 'benar', 'salah', 'dering'].forEach((n) => { try { const el = new Audio(`assets/audio/sfx-${n}.mp3`); el.preload = 'auto'; el.onerror = () => { FX[n] = null; }; FX[n] = el; } catch (e) {} });
  const fx = (n, fallback, opts = {}) => {
    if (!S.set.sfx) return null;
    const el = FX[n];
    if (el) { try { const c = opts.loop ? el : el.cloneNode(); c.loop = !!opts.loop; c.volume = opts.vol || 0.8; c.currentTime = 0; const p = c.play(); if (p) p.catch(() => fallback && fallback()); return c; } catch (e) {} }
    if (fallback) fallback();
    return null;
  };
  const SFX = {
    klik: () => tone([[520, 0.05, 'triangle', 0.06]]),
    notif: () => fx('notif', () => tone([[880, 0.08], [1320, 0.12]]), { vol: 0.6 }),
    benar: () => fx('benar', () => tone([[784, 0.1], [1175, 0.22]])),
    salah: () => fx('salah', () => tone([[220, 0.16, 'square', 0.05], [180, 0.2, 'square', 0.05]])),
    ketemu: () => tone([[660, 0.07, 'triangle'], [990, 0.14, 'triangle']]),
    pop: () => tone([[400, 0.08, 'sine', 0.08]]),
    stempel: () => tone([[120, 0.12, 'square', 0.1], [90, 0.2, 'sine', 0.12]]),
    sukses: () => tone([[523, 0.12], [659, 0.12], [784, 0.12], [1047, 0.3]]),
    gembok: () => tone([[300, 0.06, 'square', 0.06], [600, 0.12, 'triangle']]),
    tok: () => tone([[160, 0.1, 'square', 0.08]])
  };
  let ringTimer = null;
  let ringEl = null;
  const ringStart = () => { ringStop(); ringEl = fx('dering', () => { const r = () => tone([[480, 0.35, 'sine', 0.09], [620, 0.35, 'sine', 0.09]]); r(); ringTimer = setInterval(r, 1500); }, { loop: true, vol: 0.55 }); if (navigator.vibrate) navigator.vibrate([400, 300, 400]); };
  const ringStop = () => { clearInterval(ringTimer); ringTimer = null; if (ringEl) { ringEl.pause(); ringEl.currentTime = 0; ringEl = null; } };

  /* Narasi: file assets/audio/<kunci>.mp3 (nama sesuai naskah VO). Kalau file tidak ada, teks tetap tampil tanpa suara. */
  let voice = null, speakId = 0;
  function stopVoice() { speakId++; if (voice) { voice.pause(); voice = null; } try { speechSynthesis.cancel(); } catch (e) {} }
  function speak(key, text, done, dir = 'narasi') {
    stopVoice();
    if (!S.set.narasi) { if (done) setTimeout(done, Math.max(1800, text.length * 45)); return; }
    const id = speakId, end = () => { if (id === speakId && done) done(); };
    const a = new Audio(`assets/audio/${key}.mp3`);
    voice = a;
    a.onended = end;
    let fell = false;
    a.onerror = () => {
      if (id !== speakId || fell) return;
      fell = true;
      voice = null;
      setTimeout(end, Math.max(1800, text.length * 45));
    };
    a.play().catch(() => a.onerror());
  }

  function speakSeq(list, done) {
    const run = (i) => { if (i >= list.length) { if (done) done(); return; } speak(list[i][0], list[i][1], () => { if (list[i][2]) list[i][2](); run(i + 1); }); };
    run(0);
  }

  /* ---------- Util ---------- */
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const L = 'ABCD';
  const sapa = () => { const h = new Date().getHours(); return h < 11 ? 'Selamat pagi' : h < 15 ? 'Selamat siang' : h < 18 ? 'Selamat sore' : 'Selamat malam'; };
  const pangkat = () => (S.post.skor !== null ? 'Detektif Anti-Scam' : 'Detektif Magang');
  const namaTampil = () => S.nama || 'Detektif';
  const shuffle = (n) => { const a = [...Array(n).keys()]; for (let i = n - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const btn = (label, act, cls = '', arrow = true) => `<button class="btn ${cls}" data-act="${act}">${label}${arrow ? ic(P.arrow, cls.includes('ghost') || cls.includes('light') ? '#34261E' : '#fff', 18, 2.2) : ''}</button>`;
  const hdr = (left, mid, right) => `<header class="hdr">${left}${mid}${right}</header>`;
  const ibtn = (act, d, label, cls = '') => `<button class="ib ${cls}" data-act="${act}" aria-label="${label}">${ic(d, $app.classList.contains('dark') ? '#F3E6D6' : '#5C3D2E')}</button>`;
  const soundBtn = () => ibtn('mute', S.set.sfx || S.set.narasi ? P.sound : P.mute, S.set.sfx || S.set.narasi ? 'Matikan suara' : 'Nyalakan suara', S.set.sfx || S.set.narasi ? '' : 'off');
  const face = (who, cls = '') => `<span class="av light ${cls}">${who === 'nara' ? A.naraFace : A.ditoFace}</span>`;
  const glow = '<div class="glow" aria-hidden="true"></div>';

  /* ---------- Router ---------- */
  let cur = { name: '', args: [] }, local = {}, timers = [];
  const later = (fn, ms) => { const t = setTimeout(fn, ms); timers.push(t); return t; };
  let backNav = false;
  function go(path, replace) {
    const h = '#/' + path;
    if (replace) history.replaceState(null, '', h); else history.pushState(null, '', h);
    route();
  }
  window.addEventListener('popstate', () => { backNav = true; route(); });
  function route() {
    closePop(true);
    timers.forEach(clearTimeout); timers = []; stopVoice(); ringStop();
    const parts = (location.hash.replace(/^#\/?/, '') || '').split('/').filter(Boolean);
    let name = parts[0] || '', args = parts.slice(1).map((x) => (isNaN(x) ? x : +x));
    // penjaga alur
    if (!name) name = hasProgress() && S.pre.skor !== null ? 'beranda' : 'sampul';
    if (!SCREENS[name]) name = 'sampul';
    if (name === 'tes' && args[0] === 'akhir' && S.post.skor !== null) { name = 'hasil'; args = []; history.replaceState(null, '', '#/hasil'); }
    if (name === 'tes' && args[0] === 'akhir' && doneCount() < 4) { name = 'beranda'; args = []; history.replaceState(null, '', '#/beranda'); }
    if (name === 'hasil' && S.post.skor === null) { name = 'beranda'; history.replaceState(null, '', '#/beranda'); }
    cur = { name, args }; local = {};
    $app.classList.toggle('dark', name === 'panggilan' || name === 'telepon');
    $app.innerHTML = '';
    SCREENS[name].init && SCREENS[name].init(...args);
    draw();
    if (!backNav) window.scrollTo(0, 0);
    const el = $app.firstElementChild; if (el && backNav) el.classList.add('back');
    backNav = false;
    document.title = 'Detektif Scam';
  }
  function draw() {
    const y = window.scrollY;
    const html = SCREENS[cur.name].view(...cur.args);
    const keepAnim = $app.firstElementChild;
    $app.innerHTML = html;
    if (keepAnim) { const f = $app.firstElementChild; if (f) f.style.animation = 'none'; }
    window.scrollTo(0, y);
    $app.style.zoom = S.set.size;
    SCREENS[cur.name].after && SCREENS[cur.name].after(...cur.args);
  }
  const redraw = () => { draw(); };

  /* Delegasi klik */
  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-act]');
    if (!t) return;
    const [act, ...rest] = t.dataset.act.split(':');
    const arg = rest.join(':');
    if (t.disabled) return;
    if (act !== 'none') SFX.klik();
    if (ACT[act]) ACT[act](arg, t, e);
    else if (SCREENS[cur.name].act && SCREENS[cur.name].act[act]) SCREENS[cur.name].act[act](arg, t, e);
  });

  /* Aksi global */
  const ACT = {
    go: (p) => go(p),
    home: () => go('beranda'),
    back: () => history.length > 1 ? history.back() : go('beranda'),
    mute: () => { const on = !(S.set.sfx || S.set.narasi); S.set.sfx = on; S.set.narasi = on; save(); if (!on) stopVoice(); redraw(); },
    menu: () => pop('menu'),
    keluar: () => pop('keluar'),
    pop: (n) => pop(n),
    close: () => closePop(),
    url: (u) => window.open(u, '_blank', 'noopener')
  };

  /* ---------- Pop-up ---------- */
  let popEl = null;
  function closePop(silent) { if (popEl) { popEl.remove(); popEl = null; } if (!silent) {} }
  function pop(name, arg) {
    closePop(true);
    const p = POPS[name];
    popEl = document.createElement('div');
    popEl.className = 'ov' + (p.mid ? ' mid' : '');
    popEl.innerHTML = p.view(arg);
    popEl.addEventListener('click', (e) => { if (e.target === popEl) closePop(); });
    popEl.querySelectorAll('[data-pop]').forEach((b) => b.addEventListener('click', (e) => { e.stopPropagation(); SFX.klik(); p.act[b.dataset.pop.split(':')[0]](b.dataset.pop.split(':').slice(1).join(':'), b); }));
    document.body.appendChild(popEl);
    p.open && p.open();
    const f = popEl.querySelector('button'); if (f) f.focus({ preventScroll: true });
  }
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && popEl) closePop(); });
  let toastT = null;
  function toast(title, sub, action) {
    document.querySelectorAll('.toast').forEach((x) => x.remove());
    const t = document.createElement('div');
    t.className = 'toast'; t.setAttribute('role', 'status');
    t.innerHTML = `<span class="bang g" style="width:30px;height:30px;border-radius:15px">${ic(P.check, '#fff', 16, 2.6)}</span><div style="flex:1"><b>${title}</b>${sub ? `<small>${sub}</small>` : ''}</div>${action ? `<button class="btn light" style="width:auto;height:40px;padding:0 14px;font-size:13px">${action.label}</button>` : ''}`;
    if (action) t.querySelector('button').onclick = action.fn;
    document.body.appendChild(t); SFX.benar();
    clearTimeout(toastT); toastT = setTimeout(() => t.remove(), 3200);
  }
  async function copy(text) {
    try { await navigator.clipboard.writeText(text); return true; }
    catch (e) { const ta = document.createElement('textarea'); ta.value = text; document.body.appendChild(ta); ta.select(); let ok = false; try { ok = document.execCommand('copy'); } catch (x) {} ta.remove(); return ok; }
  }

  const sheet = (title, body, grab = true) => `<div class="sheet" role="dialog" aria-modal="true" aria-label="${esc(title)}">${grab ? '<div class="grab"></div>' : ''}${body}</div>`;
  const xbtn = '<button class="x" data-pop="close" aria-label="Tutup">' + ic(P.x, '#34261E', 18) + '</button>';

  const POPS = {
    menu: {
      view: () => sheet('Menu', `<div class="sh"><b>Menu</b>${xbtn}</div>
        <div class="soft" style="padding:4px 16px">
          <div class="setrow"><span class="ic">${ic(P.sound, '#8B5E3C')}</span><div class="t"><b>Efek suara</b><small>Bunyi saat benar atau salah</small></div><button class="toggle ${S.set.sfx ? 'on' : ''}" role="switch" aria-checked="${S.set.sfx}" aria-label="Efek suara" data-pop="sfx"></button></div>
          <div class="setrow"><span class="ic">${ic(P.mic, '#8B5E3C')}</span><div class="t"><b>Narasi suara</b><small>Cerita dibacakan</small></div><button class="toggle ${S.set.narasi ? 'on' : ''}" role="switch" aria-checked="${S.set.narasi}" aria-label="Narasi suara" data-pop="nar"></button></div>
          <div class="setrow"><span class="ic">${ic(P.text, '#8B5E3C')}</span><div class="t"><b>Ukuran teks</b></div><div class="sizes" role="group" aria-label="Ukuran teks">
            ${[[0.92, 13, 'Kecil'], [1, 15, 'Sedang'], [1.1, 18, 'Besar']].map(([v, f, l]) => `<button class="${S.set.size === v ? 'on' : ''}" style="font-size:${f}px" aria-label="${l}" aria-pressed="${S.set.size === v}" data-pop="size:${v}">A</button>`).join('')}
          </div></div>
        </div>
        <div class="list" style="margin-top:10px">
          ${[['faq', P.book, 'Panduan & tanya jawab'], ['lapor', P.alert, 'Pusat lapor'], ['tentang', P.info, 'Tentang Detektif Scam']].map(([g, d, t]) => `<button class="li" data-pop="go:${g}"><span class="ic">${ic(d, '#8B5E3C')}</span><span class="t"><b>${t}</b></span>${ic(P.chev, '#A89A8F', 18)}</button>`).join('')}
          <button class="li" data-pop="ulang"><span class="ic" style="background:#FBEAE6">${ic(P.redo, '#B23A2A')}</span><span class="t"><b style="color:#8E2F22">Ulangi dari awal</b></span></button>
        </div>`),
      act: {
        close: () => closePop(),
        sfx: () => { S.set.sfx = !S.set.sfx; save(); pop('menu'); redraw(); },
        nar: () => { S.set.narasi = !S.set.narasi; save(); if (!S.set.narasi) stopVoice(); pop('menu'); redraw(); },
        size: (v) => { S.set.size = +v; save(); redraw(); pop('menu'); },
        go: (g) => { closePop(); go(g); },
        ulang: () => pop('ulangi')
      }
    },
    keluar: {
      mid: true,
      view: () => `<div class="dialog" role="alertdialog" aria-modal="true" aria-labelledby="dk">
        <span style="display:block;width:72px;height:72px;margin:0 auto;border-radius:36px;background:#FFD9BF;overflow:hidden">${A.ditoFace}</span>
        <h2 id="dk">Keluar dari kasus?</h2>
        <p>Tenang, progresmu tersimpan sampai bagian <b style="color:#2B1F18">${({ cerita: 'Cerita', panggilan: 'Cerita', telepon: 'Cerita', latihan: 'Latihan', kuis: 'Kuis' })[cur.name] || 'ini'}</b>. Kamu bisa lanjut kapan saja dari beranda.</p>
        <div style="display:flex;flex-direction:column;gap:8px">${'<button class="btn" data-pop="stay">Lanjut menyelidiki</button>'}<button class="btn ghost" data-pop="out">Keluar ke beranda</button></div></div>`,
      act: { stay: () => closePop(), out: () => { closePop(); go('beranda'); } }
    },
    terkunci: {
      view: () => {
        const left = 4 - doneCount();
        const nextId = [1, 2, 3, 4].find((i) => !caseDone(i)) || 1;
        return sheet('Tes akhir masih terkunci', `<div style="display:flex;gap:12px;align-items:center;margin-bottom:16px"><span style="flex:none;width:52px;height:52px;border-radius:16px;background:#F1EAE1;display:flex;align-items:center;justify-content:center;animation:wiggle .5s 1">${ic(P.lock, '#6B5D52', 24)}</span>
          <div style="flex:1"><b style="font-size:19px;font-weight:800">Tes akhir masih terkunci</b><div class="small" style="font-size:13px;color:#6B5D52;margin-top:2px">Selesaikan ${left} kasus lagi dulu, ya.</div></div>${xbtn}</div>
          <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:4px;margin-bottom:18px">${[1, 2, 3, 4].map((i) => `<i style="height:6px;border-radius:3px;background:${caseDone(i) ? '#3F7D4E' : stageOf(i) ? '#C8894D' : '#EEE5DA'}"></i>`).join('')}</div>
          ${D.kasus.map((k) => `<div style="display:flex;align-items:center;gap:20px;padding:11px 0;border-top:1px solid #EEE5DA"><span class="mono" style="font-size:11px">${k.no}</span><span style="flex:1;font-size:14px;font-weight:600">${k.judul}</span>${statusChip(k.id)}</div>`).join('')}
          <div class="soft" style="margin-top:14px;padding:13px 14px;border-radius:14px;font-size:12.5px;line-height:1.5;color:#6B5D52">Tes akhir dikunci supaya hasilnya benar-benar menunjukkan apa yang sudah kamu pelajari.</div>
          <button class="btn" style="margin-top:14px" data-pop="go:${nextId}">${stageOf(nextId) ? 'Lanjutkan' : 'Mulai'} Kasus ${D.kasus[nextId - 1].no}${ic(P.arrow, '#fff', 18, 2.2)}</button>`);
      },
      open: () => SFX.tok(),
      act: { close: () => closePop(), go: (id) => { closePop(); openCase(+id); } }
    },
    mulaiAkhir: {
      view: () => sheet('Siap untuk tes akhir', `<div class="sh"><span class="mono">PENUTUP</span>${xbtn}</div>
        <h1 style="font-size:24px">Siap untuk tes akhir?</h1>
        <p class="lead" style="font-size:14px">Setelah ini kamu dapat lencana Detektif Anti-Scam dan melihat kenaikan nilaimu.</p>
        ${[[P.list, '10 soal pilihan ganda, sekitar 5 menit'], [P.circleCheck, 'Jawab sendiri tanpa membuka materi'], [P.clock, 'Tes akhir hanya bisa dikerjakan sekali']].map(([d, t]) => `<div style="display:flex;align-items:center;gap:12px;margin-top:12px"><span style="flex:none;width:38px;height:38px;border-radius:12px;background:#F8F2EA;display:flex;align-items:center;justify-content:center">${ic(d, '#8B5E3C', 18)}</span><span style="font-size:14px;font-weight:600">${t}</span></div>`).join('')}
        <div style="display:flex;flex-direction:column;gap:8px;margin-top:22px"><button class="btn" data-pop="start">Mulai tes akhir${ic(P.arrow, '#fff', 18, 2.2)}</button><button class="btn ghost" data-pop="close">Nanti dulu</button></div>`),
      act: { close: () => closePop(), start: () => { closePop(); go('tes/akhir/0'); } }
    },
    bagikan: {
      view: () => sheet('Bagikan lencana', `<div class="sh"><b>Bagikan lencana</b>${xbtn}</div>
        <div style="padding:18px;border-radius:22px;background:#34261E;color:#fff;display:flex;gap:16px;align-items:center;animation:pop .4s">
          <span style="flex:none;width:84px;height:94px">${A.lencana}</span>
          <div><div class="mono" style="color:rgba(243,230,214,.7);font-size:10.5px">LENCANA DETEKTIF SCAM</div><div style="font-size:20px;font-weight:800;margin-top:4px">${esc(namaTampil())}</div>
          <div style="font-size:13px;color:rgba(255,255,255,.75);margin-top:4px">Detektif Anti-Scam</div><div style="font-size:12px;color:rgba(255,255,255,.6);margin-top:4px">4 kasus terpecahkan${naik() > 0 ? `, nilai naik ${naik()} poin` : ''}</div></div></div>
        <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-top:16px;text-align:center">
          <a href="https://wa.me/?text=${encodeURIComponent(shareText())}" target="_blank" rel="noopener" style="display:flex;flex-direction:column;align-items:center;gap:8px;font-size:12px;font-weight:600;color:#4A3A30"><span style="width:56px;height:56px;border-radius:18px;background:#F8F2EA;display:flex;align-items:center;justify-content:center">${ic(P.chat, '#8B5E3C', 22)}</span>WhatsApp</a>
          ${[['story', P.camera, 'Story'], ['img', P.dl, 'Simpan'], ['link', P.link, 'Salin tautan']].map(([a, d, t]) => `<button data-pop="${a}" style="border:0;background:none;display:flex;flex-direction:column;align-items:center;gap:8px;font-size:12px;font-weight:600;color:#4A3A30"><span style="width:56px;height:56px;border-radius:18px;background:#F8F2EA;display:flex;align-items:center;justify-content:center">${ic(d, '#8B5E3C', 22)}</span>${t}</button>`).join('')}
        </div>`),
      act: {
        close: () => closePop(),
        story: () => pop('story'),
        img: async () => { const f = await badgeFile(1080, 1350); if (!f) return; download(f); toast('Gambar lencana disimpan', 'Cek folder unduhan atau galeri HP-mu.'); },
        link: async () => { const ok = await copy(inviteText()); if (ok) toast('Ajakan & tautan disalin', 'Tempel di chat atau grup teman-temanmu.'); }
      }
    },
    story: {
      view: () => sheet('Bagikan ke Story', `<div class="sh"><b>Bagikan ke Story</b>${xbtn}</div>
        <p class="small" style="margin:-4px 0 14px;font-size:13px;line-height:1.5;color:#6B5D52">Gambar lencana ukuran story (9:16) dibuat otomatis. Pilih aplikasinya, lalu unggah sebagai story.</p>
        ${[['instagram', 'Instagram Story', '#C13584'], ['tiktok', 'TikTok Story', '#111111'], ['whatsapp', 'Status WhatsApp', '#25A244']].map(([k, t, c]) => `<button class="li" data-pop="go:${k}" style="display:flex;align-items:center;gap:12px;width:100%;padding:10px 0;border:0;border-bottom:1px solid #F1EAE1;background:none;text-align:left"><span style="flex:none;width:44px;height:44px;border-radius:14px;background:${c};display:flex;align-items:center;justify-content:center">${ic(P.camera, '#fff', 20)}</span><span style="flex:1"><b style="font-size:14.5px;display:block">${t}</b><small style="font-size:12px;color:#85776C">Bagikan gambar story lencanamu</small></span>${ic(P.chev, '#A89A8F', 18)}</button>`).join('')}
        <div id="storyHint" style="display:none;margin-top:14px;padding:13px 14px;border-radius:14px;background:#F8F2EA;font-size:12.5px;line-height:1.5;color:#4A3A30"></div>`),
      act: {
        close: () => closePop(),
        go: async (app) => {
          const name = { instagram: 'Instagram', tiktok: 'TikTok', whatsapp: 'WhatsApp' }[app];
          const f = await badgeFile(1080, 1920);
          if (!f) return;
          try {
            if (navigator.canShare && navigator.canShare({ files: [f] })) { await navigator.share({ files: [f], title: 'Lencana Detektif Scam', text: inviteText() }); return; }
          } catch (e) { if (e && e.name === 'AbortError') return; }
          download(f); await copy(inviteText());
          const h = document.getElementById('storyHint');
          if (h) { h.style.display = 'block'; h.innerHTML = `<b>Gambar story sudah tersimpan</b> dan teks ajakan sudah disalin. Buka ${name}, buat story baru, pilih gambar <i>lencana-detektif-scam-story.png</i> dari galeri, lalu tempel tautannya.`; }
        }
      }
    },
    ulangi: {
      mid: true,
      view: () => `<div class="dialog" role="alertdialog" aria-modal="true" aria-labelledby="du"><span style="display:flex;width:64px;height:64px;margin:0 auto;border-radius:32px;background:#FBEAE6;align-items:center;justify-content:center">${ic(P.redo, '#B23A2A', 28, 2)}</span>
        <h2 id="du">Ulangi dari awal?</h2><p>Semua progres, nilai tes, dan lencana akan dihapus. Ini tidak bisa dibatalkan.</p>
        <div style="display:flex;flex-direction:column;gap:8px"><button class="btn" data-pop="close">Batal</button><button class="btn redout" data-pop="reset">Ya, hapus dan mulai lagi</button></div></div>`,
      act: { close: () => closePop(), reset: () => { const set = S.set; S = fresh(); S.set = set; save(); closePop(); go('sampul', true); } }
    }
  };

  /* ---------- Status kasus ---------- */
  function stageOf(id) { const k = K(id); if (k.selesai) return 'selesai'; if (k.tahap) return k.tahap; return null; }
  const stageNo = { cerita: 1, latihan: 2, kuis: 3 };
  const stageMeta = (id) => ({ cerita: 'Lanjut baca cerita', latihan: id === 4 ? 'Latihan susun langkah' : 'Latihan cari bukti', kuis: 'Kuis 3 soal' })[stageOf(id)] || '';
  function statusChip(id) {
    const st = stageOf(id), k = D.kasus[id - 1];
    if (st === 'selesai') return `<span class="chip ok">${ic(P.check, '#2F6B3E', 12, 2.6)}Selesai</span>`;
    if (st) return `<span class="chip now">Langkah ${stageNo[st]}/3</span>`;
    return `<span class="chip wait">Belum dimulai</span>`;
  }
  function openCase(id) {
    const st = stageOf(id);
    if (st === 'selesai') return go('cerita/' + id);
    if (st === 'latihan') return go('latihan/' + id);
    if (st === 'kuis') return go('kuis/' + id + '/' + (K(id).soal || 0));
    go('cerita/' + id);
  }
  const setStage = (id, t) => { const k = K(id); if (!k.selesai && (stageNo[t] || 0) >= (stageNo[k.tahap] || 0)) k.tahap = t; save(); };
  const naik = () => (S.post.skor !== null && S.pre.skor !== null ? S.post.skor - S.pre.skor : 0);

  /* Teks dan gambar untuk dibagikan */
  const appLink = () => D.info.linkApp || (location.origin + location.pathname);
  const shareText = () => `Aku ${namaTampil()} resmi jadi Detektif Anti-Scam! 4 kasus penipuan online sudah kubongkar${naik() > 0 ? ` dan nilaiku naik ${naik()} poin` : ''}. Kamu berani coba jadi detektif juga? Main di Detektif Scam: ${appLink()}`;
  const inviteText = () => `Yuk ikut jadi Detektif Scam! Belajar mengenali penipuan online lewat 4 kasus seru bareng Dito dan Nara, gratis dan cuma sekitar 25 menit. Aku sudah dapat lencana Detektif Anti-Scam${naik() > 0 ? ` dan nilaiku naik ${naik()} poin` : ''}, sekarang giliranmu! ${appLink()}`;
  function download(f) { const u = URL.createObjectURL(f); const el = document.createElement('a'); el.href = u; el.download = f.name; document.body.appendChild(el); el.click(); el.remove(); setTimeout(() => URL.revokeObjectURL(u), 4000); }
  function badgeFile(W = 1080, H = 1350) {
    const story = H > 1500;
    return new Promise((res) => {
      const c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d');
      x.fillStyle = '#34261E'; x.fillRect(0, 0, W, H);
      const g = x.createRadialGradient(W * 0.85, H * 0.08, 0, W * 0.85, H * 0.08, 760); g.addColorStop(0, 'rgba(200,137,77,.45)'); g.addColorStop(1, 'rgba(200,137,77,0)'); x.fillStyle = g; x.fillRect(0, 0, W, H);
      const img = new Image();
      img.onload = () => {
        const top = story ? 300 : 100, bw0 = story ? 500 : 420, bh0 = story ? 560 : 470;
        x.textAlign = 'center';
        if (story) { x.fillStyle = 'rgba(243,230,214,.75)'; x.font = '44px "Special Elite", monospace'; x.fillText('DETEKTIF SCAM · JILID 1', W / 2, 190); }
        x.drawImage(img, W / 2 - bw0 / 2, top, bw0, bh0);
        let y = top + bh0 + 100;
        x.fillStyle = 'rgba(243,230,214,.75)'; x.font = '40px "Special Elite", monospace'; x.fillText('LENCANA BARU', W / 2, y);
        x.fillStyle = '#fff'; x.font = '800 100px "Plus Jakarta Sans", sans-serif'; x.fillText(namaTampil().slice(0, 16), W / 2, y += story ? 120 : 110);
        x.font = '700 56px "Plus Jakarta Sans", sans-serif'; x.fillStyle = '#F3E6D6'; x.fillText('Detektif Anti-Scam', W / 2, y += story ? 84 : 76);
        x.font = '44px "Plus Jakarta Sans", sans-serif'; x.fillStyle = 'rgba(255,255,255,.72)'; x.fillText('4 kasus penipuan online terpecahkan', W / 2, y += story ? 84 : 76);
        if (naik() > 0) x.fillText(`Nilai naik ${naik()} poin`, W / 2, y += 62);
        const by = story ? H - 330 : H - 130;
        x.fillStyle = '#C8894D'; const bw = 820, bh = story ? 190 : 110; x.beginPath(); x.roundRect(W / 2 - bw / 2, by - bh / 2, bw, bh, 40); x.fill();
        x.fillStyle = '#fff'; x.font = '800 52px "Plus Jakarta Sans", sans-serif'; x.fillText('Kamu berani jadi detektif?', W / 2, story ? by - 14 : by + 18);
        if (story) { x.font = '600 38px "Plus Jakarta Sans", sans-serif'; x.fillText('Main gratis di Detektif Scam', W / 2, by + 50); }
        if (story) { x.font = '34px "Plus Jakarta Sans", sans-serif'; x.fillStyle = 'rgba(255,255,255,.6)'; x.fillText(appLink().replace(/^https?:\/\//, '').slice(0, 48), W / 2, H - 150); }
        c.toBlob((b) => res(b ? new File([b], story ? 'lencana-detektif-scam-story.png' : 'lencana-detektif-scam.png', { type: 'image/png' }) : null), 'image/png');
      };
      img.onerror = () => res(null);
      img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(A.lencana.replace('<svg ', '<svg width="500" height="560" '));
    });
  }

  const SPK = { penjual: 'Penjual', kurir: 'Kurir palsu', rani: 'Kak Rani (palsu)', nara: 'Nara', dito: 'Dito' };
  const speakerOf = (k, n) => { const b = k.vo.baris[Math.max(0, n - 1)] || 'dito'; return SPK[b.split('-')[0]] || 'Dito'; };

  /* ---------- Bagian umum layar kasus ---------- */
  const caseHdr = (k, left = 'keluar', icon = P.back) => hdr(ibtn(left, icon, left === 'keluar' ? 'Keluar dari kasus' : 'Kembali'),
    `<div class="ttl"><span class="mono">KASUS ${k.no}</span><b>${k.judul}</b></div>`, soundBtn());
  const stepsBar = (now) => `<nav class="steps" aria-label="Tahap kasus">${['Cerita', 'Latihan', 'Kuis'].map((t, i) => `<div class="${i < now ? 'done' : i === now ? 'now' : ''}" ${i === now ? 'aria-current="step"' : ''}><i></i>${t}</div>`).join('')}</nav>`;
  const contactAv = (k) => {
    if (k.kontak.ikon === 'dito') return `<span class="av light">${A.ditoFace}</span>`;
    if (k.kontak.ikon === 'orang') return `<span class="av" style="background:#C8894D;color:#fff;font-weight:800;font-size:13px">KR</span>`;
    return `<span class="av">${ic(k.kontak.ikon === 'paket' ? P.box : P.store, '#F3E6D6', 18)}</span>`;
  };

  /* ---------- Layar ---------- */
  const SCREENS = {};

  /* S01 Sampul */
  SCREENS.sampul = {
    view: () => `<main class="scr">${glow}
      ${hdr('<span class="mono" style="flex:1;font-size:11px">JILID 1</span>', '', soundBtn())}
      <div class="cover-art" aria-hidden="true">
        <span class="sticky" style="left:22px;top:30px;transform:rotate(-6deg)">DISKON 85%?!</span>
        <span class="sticky" style="right:26px;top:46px;transform:rotate(5deg)">KIRIM OTP<br>SEKARANG</span>
        <span class="dito">${A.ditoFull}</span><span class="nara">${A.naraFull}</span>
      </div>
      <div class="pad" style="margin-top:24px">
        <h1 style="font-size:34px">Detektif Scam</h1>
        <p class="lead">Belajar membongkar modus penipuan online lewat 4 kasus seru bareng Dito dan Nara.</p>
        <div class="meta3"><span class="chip wait">4 kasus</span><span class="chip wait">Sekitar 25 menit</span><span class="chip wait">Usia 12–18 & umum</span></div>
      </div>
      <div class="foot">${btn('Mulai penyelidikan', 'mulai')}${hasProgress() && S.pre.skor !== null ? btn('Lanjutkan progres sebelumnya', 'go:beranda', 'ghost', false) : ''}
        <p class="small center" style="margin:4px 0 0;font-size:11.5px">${esc(D.info.kelompok)}, ${esc(D.info.prodi)} ${esc(D.info.kampus)}</p></div>
    </main>`,
    act: { mulai: () => { if (!ac) try { ac = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) {} go(S.pre.skor !== null ? 'beranda' : 'data'); } }
  };

  /* S02 Data diri */
  SCREENS.data = {
    init: () => { local.nama = S.nama; local.lv = S.lv; local.gr = S.gr; local.setuju = S.setuju; },
    view: () => {
      const grades = local.lv === 'smp' ? ['7', '8', '9'] : ['10', '11', '12'];
      const ok = local.nama.trim().length > 0 && local.setuju;
      return `<main class="scr">${glow}
      ${hdr(ibtn('back', P.back, 'Kembali'), '<div class="center">Sebelum mulai</div>', soundBtn())}
      <div class="pad" style="margin-top:22px;display:flex;gap:14px;align-items:center"><span class="av light" style="width:62px;height:62px;border-radius:31px">${A.ditoFace}</span>
        <div><h2 style="font-size:22px">Kenalan dulu, Detektif!</h2><p class="lead" style="font-size:13.5px;margin-top:4px">Datanya cuma dipakai untuk penelitian kelompok kami.</p></div></div>
      <div class="pad">
        <label class="lbl" for="nama">Nama panggilan</label>
        <input id="nama" class="field" maxlength="20" autocomplete="nickname" placeholder="Misalnya: Nara" value="${esc(local.nama)}">
        <div class="small" style="margin-top:8px;font-size:12px">Nama ini muncul di lencana kamu.</div>
        <span class="lbl">Aku sekarang...</span>
        <div class="seg" role="radiogroup" aria-label="Jenjang">${[['smp', 'SMP'], ['sma', 'SMA/SMK'], ['umum', 'Umum']].map(([v, t]) => `<button role="radio" aria-checked="${local.lv === v}" class="${local.lv === v ? 'on' : ''}" data-act="lv:${v}">${t}</button>`).join('')}</div>
        ${local.lv !== 'umum' ? `<span class="lbl">Kelas</span><div class="seg" role="radiogroup" aria-label="Kelas">${grades.map((g) => `<button role="radio" aria-checked="${local.gr === g}" class="${local.gr === g ? 'on' : ''}" data-act="gr:${g}">Kelas ${g}</button>`).join('')}</div>` : ''}
        <button class="agree" style="margin-top:20px" role="checkbox" aria-checked="${local.setuju}" data-act="agree"><span class="cbx ${local.setuju ? 'on' : ''}">${local.setuju ? ic(P.check, '#fff', 14, 3.2) : ''}</span><span>Aku setuju jawabanku dipakai untuk penelitian. Nama lengkap tidak dicatat.</span></button>
      </div>
      <div class="foot">${btn('Lanjut', 'next', ok ? '' : 'wait')}</div></main>`;
    },
    after: () => { const n = document.getElementById('nama'); n.oninput = () => { local.nama = n.value; const b = $app.querySelector('[data-act="next"]'); b.classList.toggle('wait', !(n.value.trim() && local.setuju)); }; },
    act: {
      lv: (v) => { local.lv = v; local.gr = v === 'smp' ? '8' : v === 'sma' ? '10' : ''; redraw(); },
      gr: (g) => { local.gr = g; redraw(); },
      agree: () => { local.setuju = !local.setuju; redraw(); },
      next: () => {
        if (!local.nama.trim()) { const n = document.getElementById('nama'); n.focus(); n.classList.add('shake'); setTimeout(() => n.classList.remove('shake'), 400); return; }
        if (!local.setuju) return;
        Object.assign(S, { nama: local.nama.trim(), lv: local.lv, gr: local.gr, setuju: true, mulai: S.mulai || new Date().toISOString() }); save(); go('panduan');
      }
    }
  };

  /* S03 Panduan awal (juga dipakai "Kenalan lagi" dari profil) */
  SCREENS.panduan = {
    init: (mode) => { local.i = 0; local.mode = mode; },
    view: () => {
      const line = D.intro[local.i], last = local.i === D.intro.length - 1;
      const on = 'opacity:1;transform:none', off = 'opacity:.45;transform:translateY(4px)';
      return `<main class="scr">${glow}
      ${hdr(ibtn('back', P.back, 'Kembali'), '<div class="center">Kenalan dulu, yuk</div>', soundBtn())}
      <div class="cover-art" style="height:250px" aria-hidden="true">
        <span class="dito" style="width:150px;height:176px;left:24px;transition:.25s;${line.s === 'dito' ? on : off}">${A.ditoFull}</span>
        <span class="nara" style="width:136px;height:160px;transition:.25s;${line.s === 'nara' ? on : off}">${A.naraFull}</span>
      </div>
      <div class="pad" style="margin-top:14px"><div class="soft" style="padding:16px;animation:rise .3s" aria-live="polite" key="${local.i}"><span class="mono" style="font-size:10.5px">${line.who}</span><p style="margin:6px 0 0;font-size:15px;line-height:1.55">${line.text}</p></div></div>
      ${last ? `<div class="pad" style="margin-top:18px;animation:rise .35s"><b style="font-size:15px">Cara pakai</b>
        ${D.caraPakai.map((t, i) => `<div style="display:flex;gap:12px;align-items:center;margin-top:10px"><span class="n" style="flex:none;width:26px;height:26px;border-radius:8px;background:#34261E;color:#fff;font-size:12px;font-weight:800;display:flex;align-items:center;justify-content:center">${i + 1}</span><span style="font-size:14px">${t}</span></div>`).join('')}
        <div class="card" style="margin-top:16px;padding:14px"><b style="font-size:13px">Tanda di beranda</b>
          <div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:10px"><span class="chip ok">${ic(P.check, '#2F6B3E', 12, 2.6)}Selesai</span><span class="chip now">Langkah 2/3</span><span class="chip wait">Belum dimulai</span><span class="chip lock">Terkunci</span></div>
          <p class="small" style="margin:10px 0 0">Kasus #01–#04 boleh dibuka dengan urutan bebas.</p></div></div>` : ''}
      <div style="display:flex;justify-content:center;gap:6px;margin-top:18px">${D.intro.map((_, k) => `<button aria-label="Ke bagian ${k + 1}" data-act="dot:${k}" style="height:8px;border:0;padding:0;border-radius:4px;${k === local.i ? 'width:24px;background:#34261E' : 'width:8px;background:#DCCFC0'}"></button>`).join('')}</div>
      <div class="foot">${last ? btn(local.mode ? 'Selesai' : S.pre.skor !== null ? 'Ke beranda' : 'Mulai tes awal', 'done') : btn('Lanjut', 'next')}</div></main>`;
    },
    after: () => { const l = D.intro[local.i]; speak(l.audio, l.text); },
    act: {
      next: () => { local.i++; SFX.pop(); redraw(); }, dot: (k) => { local.i = +k; redraw(); },
      done: () => { stopVoice(); if (local.mode) history.back(); else if (S.pre.skor !== null) go('beranda'); else go('tes/awal/0'); }
    }
  };

  /* S04 / S34 Tes awal dan tes akhir */
  SCREENS.tes = {
    init: (mode, i) => {
      const T = mode === 'akhir' ? S.post : S.pre;
      if (mode === 'akhir' && !S.post.urut) { S.post.urut = shuffle(10).map((q) => ({ q, o: shuffle(D.tes[q].o.length) })); save(); }
      local.pick = T.ans[i] != null ? T.ans[i] : null;
    },
    view: (mode, i) => {
      const akhir = mode === 'akhir', T = akhir ? S.post : S.pre;
      const map = akhir ? S.post.urut[i] : { q: i, o: [0, 1, 2, 3] };
      const q = D.tes[map.q];
      return `<main class="scr">${glow}
      ${hdr(ibtn(i > 0 ? 'prev' : akhir ? 'home' : 'back', i > 0 ? P.back : P.x, i > 0 ? 'Soal sebelumnya' : 'Tutup'),
        `<div class="ttl" style="gap:8px"><div style="display:flex;justify-content:space-between"><span class="mono" style="font-size:12px">${akhir ? 'TES AKHIR' : 'TES AWAL'}</span><span style="font-size:12px;font-weight:700;color:#6B5D52">${i + 1} / 10</span></div>
        <div class="bar10" role="progressbar" aria-valuemin="0" aria-valuemax="10" aria-valuenow="${i + 1}">${[...Array(10)].map((_, k) => `<i class="${k < i ? 'd' : k === i ? 'c' : ''}"></i>`).join('')}</div></div>`, '')}
      <div class="pad" style="margin-top:20px"><span class="chip wait">${ic(P.lock, '#6E4A2F', 13, 2.4)}${q.tag}</span></div>
      ${q.konteks ? `<div class="konteks"><small>${q.konteks.dari}</small><p>${q.konteks.isi}</p></div>` : ''}
      <div class="pad" style="margin-top:16px"><h2>${q.q}</h2></div>
      <div class="opts" role="radiogroup">${map.o.map((oi, k) => `<button class="opt ${local.pick === oi ? 'sel' : ''}" role="radio" aria-checked="${local.pick === oi}" data-act="pick:${oi}"><span class="k">${L[k]}</span><span>${q.o[oi]}</span></button>`).join('')}</div>
      <p class="small center" style="margin:22px 20px 0">${akhir ? 'Hasilnya dibandingkan dengan tes awal di akhir.' : 'Jawaban tes awal tidak dinilai benar/salah dulu.'}</p>
      <div class="foot">${btn(i === 9 ? (akhir ? 'Lihat hasil' : 'Selesai') : 'Soal berikutnya', 'next', local.pick === null ? 'wait' : '')}</div></main>`;
    },
    act: {
      pick: (v) => { local.pick = +v; const [m, i] = cur.args; const T = m === 'akhir' ? S.post : S.pre; T.ans[m === 'akhir' ? S.post.urut[i].q : i] = +v; save(); redraw(); },
      prev: () => { const [m, i] = cur.args; go(`tes/${m}/${i - 1}`, true); },
      next: () => {
        if (local.pick === null) return;
        const [m, i] = cur.args, T = m === 'akhir' ? S.post : S.pre;
        if (i < 9) return go(`tes/${m}/${i + 1}`, true);
        T.skor = D.tes.reduce((s, q, k) => s + (T.ans[k] === q.a ? 10 : 0), 0); T.waktu = new Date().toISOString(); save(); kirimData(m === 'akhir' ? 'tes-akhir' : 'tes-awal');
        go(m === 'akhir' ? 'hasil' : 'tesSelesai', true);
      }
    }
  };
  // pilihan tes awal disimpan per indeks soal, tes akhir per indeks soal asli
  const origPick = SCREENS.tes.init;
  SCREENS.tes.init = (mode, i) => { origPick(mode, i); if (mode === 'akhir' && S.post.urut) { const q = S.post.urut[i].q; local.pick = S.post.ans[q] != null ? S.post.ans[q] : null; } };

  /* S05 Tes awal selesai */
  SCREENS.tesSelesai = {
    view: () => `<main class="scr">${glow}
      ${hdr('<span style="flex:1"></span>', '', soundBtn())}
      <div class="cover-art" style="height:240px;display:flex;justify-content:center"><span class="chip ok" style="position:absolute;left:16px;top:16px">${ic(P.check, '#2F6B3E', 12, 2.6)}10 soal terjawab</span><span style="width:150px;height:176px;align-self:flex-end;animation:rise .5s">${A.ditoProud}</span></div>
      <div class="pad" style="margin-top:20px"><span class="mono">TES AWAL TERCATAT</span><h1 style="margin-top:8px">Makasih, ${esc(namaTampil())}!</h1>
        <p class="lead">Nilainya disimpan dulu. Nanti di akhir kamu bisa lihat seberapa jauh kemampuanmu naik.</p></div>
      <div class="soft" style="margin:20px 20px 0;padding:16px"><b style="font-size:13px">Kasus yang menunggumu</b>
        ${D.kasus.map((k) => `<div style="display:flex;gap:18px;align-items:center;padding:12px 0 2px;border-top:${k.id > 1 ? '1px solid #EADFD2' : '0'};margin-top:${k.id > 1 ? 10 : 6}px"><span class="mono" style="font-size:11px">${k.no}</span><span style="font-size:14px;font-weight:600">${k.judul}</span></div>`).join('')}</div>
      <div class="foot">${btn('Ke beranda kasus', 'go:beranda')}</div></main>`,
    after: () => SFX.sukses()
  };

  /* S06 / S33 Beranda */
  SCREENS.beranda = {
    view: () => {
      const done = doneCount(), allCase = done === 4, post = S.post.skor !== null;
      const total = 1 + done + (post ? 1 : 0);
      const next = [1, 2, 3, 4].find((i) => stageOf(i) && !caseDone(i)) || [1, 2, 3, 4].find((i) => !caseDone(i));
      const left = 4 - done;
      const head = post ? 'Semua kasus\nterpecahkan!' : allCase ? 'Tinggal satu\nlangkah lagi!' : done === 0 && !next ? '' : left === 4 ? 'Kasus pertama\nmenunggumu!' : left === 1 ? 'Satu kasus lagi\nmenunggumu!' : `${left} kasus lagi\nmenunggumu!`;
      const C = 2 * Math.PI * 31, pct = total / 6;
      const ring = `<svg class="ring" viewBox="0 0 76 76" role="img" aria-label="${total} dari 6 bagian selesai"><circle cx="38" cy="38" r="31" fill="none" stroke="#EEE5DA" stroke-width="6"/><circle cx="38" cy="38" r="31" fill="none" stroke="${post ? '#3F7D4E' : '#C8894D'}" stroke-width="6" stroke-linecap="round" stroke-dasharray="${(C * pct).toFixed(1)} ${C.toFixed(1)}" transform="rotate(-90 38 38)" style="transition:stroke-dasharray .8s"/><text x="38" y="40" text-anchor="middle" font-family="Plus Jakarta Sans,sans-serif" font-size="16" font-weight="800" fill="#2B1F18">${total}/6</text><text x="38" y="52" text-anchor="middle" font-family="Plus Jakarta Sans,sans-serif" font-size="8" font-weight="600" fill="#85776C">selesai</text></svg>`;
      const node = (dot, dotCls, lineGreen, last, card) => `<div class="node"><div class="rail"><span class="dot ${dotCls}">${dot}</span>${last ? '' : `<span class="ln ${lineGreen ? 'g' : ''}"></span>`}</div>${card}</div>`;
      const okDot = ic(P.check, '#fff', 18, 2.6);
      let html = node(okDot, 'done', true, false, `<button class="pcard" data-act="go:panduan/ulang"><span class="mono">PEMBUKA</span><b>Kenalan & tes awal</b><span class="meta"><span class="chip ok">${ic(P.check, '#2F6B3E', 12, 2.6)}Selesai</span>Tes awal tercatat</span><span class="cta">Lihat lagi${ic(P.arrow, '#6B5D52', 14, 2.2)}</span></button>`);
      D.kasus.forEach((k) => {
        const st = stageOf(k.id), isNow = !allCase && k.id === next, d = caseDone(k.id);
        const cls = isNow ? 'now' : '';
        const meta = d ? `Kuis ${K(k.id).kuisBenar ?? 3}/3 benar` : st ? stageMeta(k.id) : `Sekitar ${k.menit} menit`;
        const cta = d ? 'Lihat lagi' : st ? 'Lanjutkan' : 'Mulai kasus';
        const prog = isNow && st ? `<span class="progress"><i style="width:${((stageNo[st] - 1) / 3) * 100 + 10}%"></i></span>` : '';
        html += node(d ? okDot : k.no.slice(1), d ? 'done' : isNow ? 'now' : 'wait', d, false,
          `<button class="pcard ${cls}" data-act="case:${k.id}"><span class="mono">KASUS ${k.no}</span><b>${k.judul}</b><span class="meta">${statusChip(k.id)}${meta}</span>${prog}<span class="cta">${cta}${ic(P.arrow, isNow ? '#34261E' : '#6B5D52', 14, 2.2)}</span></button>`);
      });
      const pCls = post ? 'done' : allCase ? 'now' : 'lock';
      html += node(post ? okDot : allCase ? 'TA' : ic(P.lock, '#85776C', 15, 2.2), post ? 'done' : allCase ? 'now' : 'lock', false, true,
        post ? `<button class="pcard" data-act="go:hasil"><span class="mono">PENUTUP</span><b>Tes akhir & lencana detektif</b><span class="meta"><span class="chip ok">${ic(P.check, '#2F6B3E', 12, 2.6)}Selesai</span>Nilai ${S.post.skor}</span><span class="cta">Lihat hasil${ic(P.arrow, '#6B5D52', 14, 2.2)}</span></button>`
          : allCase ? `<button class="pcard now" data-act="pop:mulaiAkhir" style="animation:pulse 2s 2"><span class="mono">PENUTUP</span><b>Tes akhir & lencana detektif</b><span class="meta"><span class="chip now">Terbuka</span>10 soal, sekitar 5 menit</span><span class="cta">Mulai tes akhir${ic(P.arrow, '#34261E', 14, 2.2)}</span></button>`
            : `<button class="pcard lock" data-act="pop:terkunci"><span class="mono">PENUTUP</span><b>Tes akhir & lencana detektif</b><span class="meta"><span class="chip lock">${ic(P.lock, '#6B5D52', 12, 2.4)}Terkunci</span></span><span class="small" style="margin-top:4px">Selesaikan Kasus #01–#04 dulu</span></button>`);
      return `<main class="scr">${glow}
        <header class="hello"><button class="av light" style="border:0;padding:0" data-act="go:profil" aria-label="Profil">${A.ditoFace}</button><div class="t"><small>${sapa()}</small><b>${pangkat()}</b></div>${ibtn('menu', P.menu, 'Menu')}${soundBtn()}</header>
        <div class="hero"><div><span class="mono">JALUR PENYELIDIKAN</span><h1 style="margin-top:6px;white-space:pre-line">${head}</h1></div>${ring}</div>
        <div class="tipbox">${ic(P.info, '#A9784A', 16)}<span>Jalur ini <b style="color:#2B1F18">urutan yang disarankan</b>, tapi setiap kasus bisa kamu buka kapan saja.</span></div>
        <div class="path">${html}</div>
        <button class="link" style="align-self:center;margin:6px 0 24px" data-act="go:faq">${ic(P.book, '#6B5D52', 18)}Buka panduan cara bermain</button>
      </main>`;
    },
    after: () => { if (doneCount() === 4 && S.post.skor === null && !S.seenOpen) { S.seenOpen = 1; save(); SFX.gembok(); } },
    act: { case: (id) => openCase(+id) }
  };

  /* S07 / S13 / S19 / S27 Cerita */
  SCREENS.cerita = {
    init: (id) => { const k = D.kasus[id - 1]; local.n = caseDone(id) || K(id).dibaca || K(id).tahap !== undefined && K(id).tahap !== 'cerita' ? k.chat.length : 1; local.playing = local.n < k.chat.length; setStage(id, 'cerita'); },
    view: (id) => {
      const k = D.kasus[id - 1], n = local.n, all = n >= k.chat.length;
      if (all && !K(id).dibaca) { K(id).dibaca = true; save(); }
      const msgs = k.chat.slice(0, n).map((m) => m.k === 'note'
        ? `<div class="note"><span class="av light">${A.ditoFace}</span><div><span class="mono">CATATAN DITO</span><p>${m.text}</p></div></div>`
        : `<div class="msg ${m.k}">${m.text}</div>`).join('');
      const nextLbl = id === 3 ? 'Eh, ada telepon masuk!' : id === 4 ? 'Susun langkah darurat' : 'Mulai latihan';
      return `<main class="scr">${glow}${caseHdr(k)}${stepsBar(0)}
        <div class="narasi"><p>${k.narasi}</p></div>
        <section class="chat" aria-label="Percakapan"><div class="chat-h">${contactAv(k)}<div class="who"><b>${k.kontak.nama}</b><span>${k.kontak.sub}</span></div>${face('nara', '')}</div>
          <div class="chat-b" aria-live="polite">${msgs}${!all && local.playing ? '<div class="typing" aria-hidden="true"><i></i><i></i><i></i></div>' : ''}</div></section>
        <div class="player ${local.playing ? 'playing' : ''}"><button class="pp" data-act="pp" aria-label="${local.playing ? 'Jeda narasi' : 'Putar narasi'}">${ic(local.playing ? P.pause : P.play, '#fff', 16, 2.4)}</button>
          <div class="mid"><b id="spk">${local.speaker || speakerOf(k, n)}</b><div class="bars">${[...Array(14)].map((_, j) => `<i style="animation-delay:${(j % 7) * 0.08}s"></i>`).join('')}</div></div><span class="cnt">${n} / ${k.chat.length}</span></div>
        <div class="foot">${all ? btn(nextLbl, 'lanjut') : btn('Lanjut baca', 'more')}</div></main>`;
    },
    after: (id) => {
      const k = D.kasus[id - 1], m = k.chat[local.n - 1];
      const cb = $app.querySelector('.chat-b'); if (cb) cb.lastElementChild && cb.lastElementChild.scrollIntoView({ block: 'nearest' });
      if (!local.spoken || local.spoken !== local.n) {
        local.spoken = local.n;
        if (m.k !== 'me') SFX.notif();
        const at = local.n, v = k.vo, line = [`${v.cerita}-${v.baris[local.n - 1]}`, m.text];
        const seq = local.n === 1 && !local.opened ? [[`${v.cerita}-dito-00`, k.narasi], line] : [line];
        const setSpk = (t) => { local.speaker = t; const e = document.getElementById('spk'); if (e) e.textContent = t; };
        setSpk(seq.length > 1 ? 'Dito, narator' : speakerOf(k, local.n));
        local.opened = 1;
        speakSeq(seq.map((s, j) => j === 0 && seq.length > 1 ? [s[0], s[1], () => setSpk(speakerOf(k, local.n))] : s), () => { if (local.playing && local.n < k.chat.length) later(() => { if (local.n === at) { local.n++; local.speaker = null; redraw(); } }, 500); else if (local.n >= k.chat.length) { local.playing = false; redraw(); } });
      }
    },
    act: {
      more: () => { local.n = Math.min(local.n + 1, D.kasus[cur.args[0] - 1].chat.length); local.speaker = null; redraw(); },
      pp: () => { local.playing = !local.playing; if (!local.playing) stopVoice(); else { local.spoken = 0; } redraw(); },
      lanjut: (a) => { const id = cur.args[0]; stopVoice(); if (id === 3) go('panggilan'); else { setStage(id, 'latihan'); go('latihan/' + id); } }
    }
  };

  /* S20 Simulasi telepon: panggilan masuk */
  SCREENS.panggilan = {
    view: () => { const t = D.kasus[2].telp; return `<main class="call">
      <div class="callhdr">${ibtn('back', P.back, 'Kembali ke cerita')}<span class="tag">SIMULASI TELEPON, KASUS #03</span><span style="flex:1"></span>${soundBtn()}</div>
      <div class="callpic"><span class="r"></span><span class="r b"></span><span class="p">${t.inisial}</span></div>
      <div class="who"><small>Panggilan suara masuk...</small><h1>${t.nama}</h1><span>${t.nomor}</span></div>
      <div class="whisper" aria-live="polite"><span class="av">${A.ditoFace}</span><div><span class="mono" style="font-size:10.5px">DITO BERBISIK</span><p>${local.tolak ? t.bisikTolak : t.bisik}</p></div></div>
      <div class="callbtns"><button class="cb no" data-act="tolak"><i>${hangup}</i>Tolak</button><button class="cb yes" data-act="angkat"><i>${ic(P.phone, '#fff', 30, 2)}</i>Angkat</button></div>
    </main>`; },
    after: () => { if (!local.rung) { local.rung = 1; ringStart(); later(() => { if (ringEl) ringEl.volume = 0.2; speak('s20-dito-01', D.kasus[2].telp.bisik, () => { if (ringEl) ringEl.volume = 0.55; }); }, 1600); } },
    act: { tolak: () => { local.tolak = 1; ringStop(); SFX.tok(); redraw(); speak('s20-dito-02', D.kasus[2].telp.bisikTolak); later(ringStart, 4500); }, angkat: () => { ringStop(); go('telepon', true); } }
  };

  /* S21 Simulasi telepon: percakapan */
  SCREENS.telepon = {
    init: () => { local.step = 1; local.sec = 0; local.pick = null; },
    view: () => {
      const t = D.kasus[2].telp, st = local.step, ask = st > t.kalimat.length;
      const shown = t.kalimat.slice(0, Math.min(st, t.kalimat.length));
      return `<main class="call">
      <div class="callhdr">${ibtn('back', P.back, 'Kembali ke cerita')}<span class="tag">SIMULASI TELEPON, KASUS #03</span><span style="flex:1"></span>${soundBtn()}</div>
      <div class="talk"><div class="top"><span class="p">${t.inisial}</span><div><b>${t.nama}</b><small id="tmr">00:${String(local.sec).padStart(2, '0')}</small></div></div>
        <div class="wavebig ${ask ? '' : 'on'}" aria-hidden="true">${[34, 18, 42, 24, 34, 14, 38, 26, 44, 28, 18, 36, 24, 40, 16, 32, 22, 30].map((h, j) => `<i style="height:${h}px;animation-delay:${j * 0.05}s"></i>`).join('')}</div>
        <div aria-live="polite">${shown.map((l, j) => `<p class="sub ${j === shown.length - 1 && !ask ? 'now' : j === shown.length - 1 ? 'now' : ''}">${l.text}</p>`).join('')}</div></div>
      ${ask ? `<div class="reply"><b>Apa jawaban Nara?</b>${t.pilihan.map((o, j) => `<button class="o ${local.pick !== null ? (j === t.benar ? 'right' : j === local.pick ? 'wrong' : '') : ''}" data-act="jawab:${j}" ${local.pick !== null ? 'disabled' : ''}>${o}</button>`).join('')}
        ${local.pick !== null ? `<div class="fb ${local.pick === t.benar ? 'green' : 'red'}" style="margin:12px 0 0"><span class="ic">${local.pick === t.benar ? '✓' : '!'}</span><div><b>${local.pick === t.benar ? 'Tepat!' : 'Hati-hati!'}</b><p>${local.pick === t.benar ? t.ok.replace(/^Tepat! /, '') : t.no.replace(/^Hati-hati! /, '')}</p></div></div>` : ''}</div>` : ''}
      <button class="endcall" data-act="tutup" aria-label="Akhiri panggilan" ${ask && local.pick !== null ? 'style="animation:pulse 1.4s infinite"' : ''}>${hangup.replace('width="30" height="30"', 'width="26" height="26"')}</button>
      ${ask && local.pick !== null ? '<p class="center" style="margin:-18px 0 26px;font-size:12.5px;color:rgba(243,230,214,.7)">Akhiri telepon, lalu cari tanda bahayanya</p>' : ''}
    </main>`;
    },
    after: () => {
      const t = D.kasus[2].telp;
      if (!local.clock) local.clock = setInterval(() => { local.sec++; const e = document.getElementById('tmr'); if (e) e.textContent = '00:' + String(local.sec).padStart(2, '0'); else clearInterval(local.clock); }, 1000), timers.push(local.clock);
      if (local.step <= t.kalimat.length && local.spoken !== local.step) {
        local.spoken = local.step; const l = t.kalimat[local.step - 1];
        speak(l.audio, l.text, () => later(() => { local.step++; redraw(); }, 600));
      }
    },
    act: {
      jawab: (j) => { local.pick = +j; const ok = local.pick === D.kasus[2].telp.benar; K(3).telepon = ok; save(); ok ? SFX.benar() : SFX.salah(); redraw(); const t = D.kasus[2].telp; speak(ok ? 's21-dito-01' : 's21-dito-02', ok ? t.ok : t.no); },
      tutup: () => { stopVoice(); clearInterval(local.clock); SFX.tok(); setStage(3, 'latihan'); go('latihan/3', true); }
    }
  };

  /* S08 / S14 / S22 Latihan cari bukti, S28 Latihan susun langkah */
  SCREENS.latihan = {
    init: (id) => { local.got = (K(id).bukti || []).slice(); local.last = null; local.placed = K(id).placed || 0; local.wrong = null; if (caseDone(id)) { local.got = D.kasus[id - 1].bukti ? D.kasus[id - 1].bukti.urut.slice() : []; local.placed = 5; } setStage(id, 'latihan'); },
    view: (id) => id === 4 ? latihanUrut() : latihanBukti(id),
    after: (id) => { if (!local.misi) { local.misi = 1; speak(id === 4 ? 's28-misi' : 'latihan-misi', id === 4 ? 'Bantu Nara! Ketuk langkah di bawah sesuai urutan yang paling tepat, mulai dari yang harus dilakukan pertama.' : 'Ada 4 tanda bahaya di chat ini. Ketuk bagian yang menurutmu aneh untuk mengumpulkan bukti.'); } },
    act: {
      tap: (bid, el) => {
        const id = cur.args[0];
        if (bid === 'aman') { local.last = 'aman'; SFX.pop(); el.classList.remove('safe'); void el.offsetWidth; el.classList.add('safe'); redraw(); return; }
        if (!local.got.includes(bid)) { local.got.push(bid); K(id).bukti = local.got.slice(); save(); SFX.ketemu(); if (navigator.vibrate) navigator.vibrate(30); }
        local.last = bid; redraw();
        { const kk = D.kasus[id - 1]; speak(`${kk.vo.latihan}-bukti-${kk.bukti.urut.indexOf(bid) + 1}`, kk.bukti.jelas[bid]); }
        if (local.got.length === 4) later(SFX.sukses, 350);
      },
      step: (k) => {
        const id = 4; k = +k;
        if (k === local.placed) { local.placed++; local.wrong = null; local.miss = 0; local.lastOk = k; K(id).placed = local.placed; save(); SFX.benar(); speak(`s28-langkah-${k + 1}`, D.kasus[3].langkah[k].why); }
        else { local.wrong = k; local.miss = (local.miss || 0) + 1; K(id).salahUrut = (K(id).salahUrut || 0) + 1; save(); SFX.salah(); }
        redraw();
      },
      kuis: () => { const id = cur.args[0]; setStage(id, 'kuis'); go(`kuis/${id}/0`); }
    }
  };
  function latihanBukti(id) {
    const k = D.kasus[id - 1], B = k.bukti, got = local.got, done = got.length >= 4, last = local.last;
    // urutkan slot sesuai urutan ditemukan
    const order = [...got, ...B.urut.filter((b) => !got.includes(b))];
    const board = order.map((b, i) => { const on = got.includes(b); return `<div class="slot ${on ? 'on' : ''}" ${on && b === last ? '' : 'style="animation:none"'}><span class="pin">${on ? '!' : i + 1}</span>${on ? B.nama[b] : 'Belum ditemukan'}</div>`; }).join('');
    const tapCls = (bid) => `tap ${got.includes(bid) ? 'found' : ''}`;
    const fb = last === 'aman' ? `<div class="fb green"><span class="ic">${ic(P.check, '#fff', 16, 2.6)}</span><div><b>Itu pesan Nara sendiri</b><p>Pesan itu aman. Cari bagian lain yang mencurigakan, ya.</p></div></div>`
      : last ? `<div class="fb red"><span class="ic">!</span><div><b>Bukti ditemukan: ${B.nama[last]}</b><p>${B.jelas[last]}</p></div></div>` : '';
    return `<main class="scr">${glow}${caseHdr(k)}${stepsBar(1)}
      <div class="misi"><span class="av">${A.ditoFace}</span><div class="box"><span class="mono" style="font-size:10px">MISI KAMU</span><p>Ada <b>4 tanda bahaya</b> di chat ini. <b>Ketuk</b> bagian yang menurutmu aneh untuk mengumpulkan bukti.</p></div></div>
      <div class="sec"><b>Papan bukti</b><span class="count ${done ? 'ok' : ''}">${got.length} dari 4</span></div>
      <div class="board">${board}</div>
      <section class="chat" style="flex:none;min-height:0;margin-top:16px" aria-label="Chat yang diselidiki">
        <div class="chat-h">${contactAv(k)}<div class="who"><b>${k.kontak.nama}</b><button class="chip-tap ${tapCls('akun')}" data-act="tap:akun" aria-label="Periksa info akun: ${k.kontak.sub}">${ic(P.search, got.includes('akun') ? '#8E2F22' : '#85776C', 12, 2.4)}${k.kontak.sub}</button></div></div>
        <div class="chat-b">${B.pesan.map((m) => `<button class="msg ${m.me ? 'me' : 'them'} ${tapCls(m.id)}" data-act="tap:${m.id}" style="animation:${got.length ? 'none' : 'tapHint 1.6s ease-in-out 3'}">${m.text}</button>`).join('')}
          <span class="legend"><i></i>bagian bergaris putus-putus bisa diketuk</span></div></section>
      <div aria-live="polite">${fb}</div>
      <div class="foot">${done ? btn('Semua bukti terkumpul, lanjut ke kuis', 'kuis') : `<button class="btn wait" disabled>Cari ${4 - got.length} bukti lagi</button>`}</div></main>`;
  }
  function latihanUrut() {
    const k = D.kasus[3], placed = local.placed, done = placed >= 5, wrong = local.wrong;
    const slots = k.langkah.map((s, i) => { const on = i < placed; return `<div class="stepslot ${on ? 'on' : ''}" ${on && i === placed - 1 ? '' : 'style="animation:none"'}><span class="pin">${i + 1}</span>${on ? s.t : 'Langkah ' + (i + 1)}</div>`; }).join('');
    const pool = k.acak.filter((i) => i >= placed).map((i) => `<button class="pick ${wrong === i ? 'bad' : ''} ${(local.miss || 0) >= 2 && i === placed ? 'hint' : ''}" data-act="step:${i}">${k.langkah[i].t}${ic('M12 5v14M5 12h14', '#A9784A', 18, 2)}</button>`).join('');
    const fb = wrong !== null ? `<div class="fb red"><div><b>Belum tepat, langkah itu nanti dulu</b><p>Pikirkan: apa yang paling mendesak supaya kerugian tidak bertambah?${(local.miss || 0) >= 2 ? ' Petunjuk: langkah yang tepat sudah ditandai hijau.' : ''}</p></div></div>`
      : placed > 0 ? `<div class="fb green"><div><b>Tepat! Langkah ${placed}</b><p>${k.langkah[placed - 1].why}</p></div></div>` : '';
    return `<main class="scr">${glow}${caseHdr(k)}${stepsBar(1)}
      <div class="misi"><span class="av">${A.ditoFace}</span><div class="box"><span class="mono" style="font-size:10px">MISI KAMU</span><p><b>Bantu Nara!</b> Ketuk langkah di bawah <b>sesuai urutan</b> yang paling tepat, mulai dari yang harus dilakukan pertama.</p></div></div>
      <div class="sec"><b>Rencana darurat Nara</b><span class="count ${done ? 'ok' : ''}">${placed} dari 5</span></div>
      ${slots}
      ${done ? '' : `<div class="sec" style="margin-top:18px"><b>Pilih langkah berikutnya</b></div>${pool}`}
      <div aria-live="polite">${fb}</div>
      <div class="foot">${done ? btn('Rencana lengkap, lanjut ke kuis', 'kuis') : `<button class="btn wait" disabled>Susun ${5 - placed} langkah lagi</button>`}</div></main>`;
  }

  /* S09–S11 dst. Kuis 3 soal */
  SCREENS.kuis = {
    init: (id, i) => { local.pick = null; setStage(id, 'kuis'); K(id).soal = i; save(); },
    view: (id, i) => {
      const k = D.kasus[id - 1], q = k.kuis[i], sel = local.pick, ans = sel !== null, ok = sel === q.a;
      const opts = q.o.map((t, j) => {
        let cls = '', mark = L[j];
        if (ans && j === q.a && ok) { cls = 'right'; mark = '✓'; }
        else if (ans && j === sel && !ok) { cls = 'wrong'; mark = '✕'; }
        else if (ans) cls = 'dim';
        return `<button class="opt ${cls}" data-act="jawab:${j}" ${ans ? 'disabled' : ''}><span class="k">${mark}</span><span>${t}</span></button>`;
      }).join('');
      const last = i === 2;
      return `<main class="scr">${glow}${caseHdr(k)}${stepsBar(2)}
        <div class="pad" style="margin-top:22px"><span class="mono">SOAL ${i + 1} DARI 3</span><h2 style="margin-top:8px">${q.q}</h2></div>
        <div class="opts">${opts}</div>
        <div aria-live="polite">${ans ? `<div class="fb ${ok ? 'green' : 'red'}"><span class="avbig">${A.ditoFace}</span><div><b>${ok ? 'Tepat, Detektif!' : 'Belum tepat, tapi hampir!'}</b><p>${q.e}</p></div></div>` : ''}</div>
        <div class="foot">${ans && !ok ? btn('Coba lagi', 'ulang', 'ghost', false) : ''}${ans && ok ? btn(last ? 'Selesaikan kasus' : 'Soal berikutnya', 'next') : !ans ? `<button class="btn wait" disabled>${last ? 'Selesaikan kasus' : 'Soal berikutnya'}${ic(P.arrow, '#6B5D52', 18, 2.2)}</button>` : ''}</div></main>`;
    },
    act: {
      jawab: (j) => {
        const [id, i] = cur.args, q = D.kasus[id - 1].kuis[i], k = K(id);
        local.pick = +j; k.jawab = k.jawab || {};
        if (k.jawab[i] === undefined) { k.jawab[i] = +j === q.a; }
        if (+j !== q.a) k.hint = 1; else k.hint = 0;
        save(); +j === q.a ? SFX.benar() : SFX.salah(); redraw();
        speakSeq([[+j === q.a ? 'kuis-benar' : 'kuis-salah', +j === q.a ? 'Tepat, Detektif!' : 'Belum tepat, tapi hampir!'], [`${D.kasus[id - 1].vo.kuis[i]}-jelas`, q.e]]);
      },
      ulang: () => { local.pick = null; stopVoice(); redraw(); },
      next: () => {
        const [id, i] = cur.args;
        if (i < 2) return go(`kuis/${id}/${i + 1}`, true);
        const k = K(id); k.kuisBenar = [0, 1, 2].filter((x) => k.jawab && k.jawab[x]).length; k.selesai = new Date().toISOString(); k.tahap = 'selesai'; save(); kirimData('kasus-' + id);
        go('selesai/' + id, true);
      }
    }
  };

  /* S12 / S18 / S26 / S32 Kasus selesai */
  SCREENS.selesai = {
    view: (id) => {
      const k = D.kasus[id - 1], kk = K(id), four = id === 4;
      const rows = four ? k.langkah.map((s, i) => `<div class="row"><span class="bang g">${i + 1}</span>${s.pendek}</div>`).join('')
        : k.bukti.urut.map((b) => `<div class="row"><span class="bang">!</span>${k.bukti.nama[b]}</div>`).join('');
      const nextBtn = four ? btn(S.post.skor === null ? 'Tes akhir terbuka, ke beranda' : 'Kembali ke beranda', 'home')
        : btn(`Lanjut ke Kasus ${D.kasus[id].no}`, 'next');
      return `<main class="scr">${glow}
        ${hdr(ibtn('home', P.x, 'Tutup'), `<div class="center"><span class="mono">KASUS ${k.no}</span></div>`, '<span style="width:44px"></span>')}
        <div class="stampwrap"><span class="dito" style="width:150px;height:176px;display:block">${A.ditoProud}</span><span class="stamp">KASUS<br>TERPECAHKAN</span></div>
        <div class="pad" style="margin-top:22px"><h1>Mantap, Detektif!</h1><p class="lead">${k.selesai}</p></div>
        <div class="stats"><div class="stat"><small>${four ? 'Langkah tersusun' : 'Bukti ditemukan'}</small><b><em data-count="${four ? 5 : 4}" style="font-style:normal">0</em><span> / ${four ? 5 : 4}</span></b></div>
          <div class="stat"><small>Kuis benar</small><b><em data-count="${kk.kuisBenar ?? 3}" style="font-style:normal">0</em><span> / 3</span></b></div></div>
        <div class="recap"><b>${four ? '5 langkah darurat' : 'Ingat 4 tanda bahayanya'}</b>${rows}</div>
        <div class="foot">${nextBtn}${four ? '' : btn('Kembali ke beranda', 'home', 'ghost', false)}</div></main>`;
    },
    after: (id) => {
      later(SFX.stempel, 380); later(SFX.sukses, 800);
      $app.querySelectorAll('[data-count]').forEach((b) => { const n = +b.dataset.count; let c = 0; const step = () => { b.textContent = c; if (c++ < n) later(step, 160); }; later(step, 500); });
    },
    act: { next: () => { const id = cur.args[0] + 1; openCase(id); } }
  };

  /* S35 Hasil & lencana */
  SCREENS.hasil = {
    view: () => {
      const pre = S.pre.skor ?? 0, post = S.post.skor ?? 0, up = post - pre;
      const plan = [['Stop, jangan transfer lagi', 'Jangan kirim uang atau kode OTP tambahan.'], ['Simpan bukti', 'Screenshot chat, nomor rekening, dan bukti transfer.'], ['Cerita ke orang tua atau guru', 'Orang dewasa bisa bantu menghubungi bank dan melapor.'], ['Hubungi bank kamu', 'Minta rekening tujuan diblokir secepatnya.'], ['Lapor', 'iasc.ojk.go.id, telepon OJK 157, atau patrolisiber.id']];
      return `<main class="scr">${glow}
        ${hdr(ibtn('home', P.back, 'Ke beranda'), '<div class="center">Hasil penyelidikan</div>', '<span style="width:44px"></span>')}
        <span class="badge" role="img" aria-label="Lencana Detektif Anti-Scam">${A.lencana}</span>
        <div class="center pad"><span class="mono">LENCANA BARU</span><h1 style="margin-top:6px">Detektif Anti-Scam</h1><p class="lead" style="font-size:14.5px">${esc(namaTampil())}, kamu sudah memecahkan 4 kasus dan menyelesaikan tes akhir.</p></div>
        <div class="cmp"><div class="h"><b>${up > 0 ? 'Nilai kamu naik' : up === 0 ? 'Nilai kamu tetap' : 'Nilai kamu'}</b>${up > 0 ? `<span class="chip ok" style="height:28px;font-size:13px">+${up} poin</span>` : ''}</div>
          <div class="meter"><span style="font-weight:600;color:#6B5D52">Tes awal</span><b>${pre}</b></div><div class="track"><i data-w="${pre}" style="background:#C9B8A6"></i></div>
          <div class="meter" style="margin-top:14px"><b style="font-weight:700">Tes akhir</b><b>${post}</b></div><div class="track"><i data-w="${post}" style="background:#C8894D"></i></div></div>
        <div class="plan"><b style="font-size:15px;font-weight:800">Kalau sudah terlanjur kena</b>
          ${plan.map(([t, p], i) => `<div class="it"><span class="n">${i + 1}</span><div><b>${t}</b><p>${p}</p></div></div>`).join('')}
          <button class="link" style="margin-top:12px;color:#6E4A2F;font-size:14px" data-act="go:lapor">Buka pusat lapor${ic(P.arrow, '#6E4A2F', 16, 2.2)}</button></div>
        <div class="foot"><button class="btn" data-act="pop:bagikan">${ic(P.share, '#fff', 18, 2)}Bagikan lencana</button></div></main>`;
    },
    after: () => { requestAnimationFrame(() => $app.querySelectorAll('[data-w]').forEach((b) => (b.style.width = b.dataset.w + '%'))); if (!local.fan) { local.fan = 1; later(SFX.sukses, 300); } },
  };

  /* S36 Pusat lapor */
  SCREENS.lapor = {
    view: () => `<main class="scr">${glow}
      ${hdr(ibtn('back', P.back, 'Kembali'), '<div class="center">Pusat lapor</div>', soundBtn())}
      <div class="pad" style="margin-top:18px"><span class="mono">BUTUH BANTUAN?</span><h1 style="margin-top:6px">Lapor secepatnya,<br>jangan dipendam.</h1><p class="lead" style="font-size:14px">Ajak orang tua atau guru saat melapor. Siapkan screenshot chat dan bukti transfer.</p></div>
      <div style="margin-top:18px">${D.lapor.map((l) => `<div class="lcard"><span class="ic">${ic(P[{ tameng: 'shield', telepon: 'phone' }[l.ikon] || l.ikon], '#8B5E3C', 21, 1.8)}</span><div style="flex:1"><b>${l.judul}</b><p>${l.isi}</p>${l.catatan ? `<p style="color:#8B5E3C;font-weight:700;font-size:12px">${l.catatan}</p>` : ''}${l.tombol ? `<a class="go" href="${l.url}" target="_blank" rel="noopener">${l.tombol}${ic(P.ext, '#34261E', 14, 2.2)}</a>` : ''}</div></div>`).join('')}</div>
      <div class="plan" style="margin-top:16px"><b style="font-size:15px;font-weight:800">Template laporan</b>
        <div style="margin-top:12px;padding:14px;border-radius:14px;background:#fff;font-size:13px;line-height:1.6;color:#4A3A30">${D.template.replace(/\[(.+?)\]/g, '<b>[$1]</b>')}</div>
        <button class="btn" style="height:48px;margin-top:10px;font-size:14px" data-act="tpl">${ic(P.copy, '#fff', 16, 2)}<span id="tplt">Salin template</span></button></div>
      <div style="height:20px"></div></main>`,
    act: { tpl: async () => { await copy(D.template); const t = document.getElementById('tplt'); t.textContent = 'Tersalin!'; SFX.benar(); later(() => { const x = document.getElementById('tplt'); if (x) x.textContent = 'Salin template'; }, 2000); } }
  };

  /* S37 Profil */
  SCREENS.profil = {
    view: () => {
      const bukti = [1, 2, 3].reduce((s, i) => s + (K(i).bukti || []).length, 0) + (K(4).placed || 0);
      const got = S.post.skor !== null;
      const lv = S.lv === 'umum' ? 'Umum' : (S.lv === 'smp' ? 'SMP' : 'SMA/SMK') + ', kelas ' + S.gr;
      return `<main class="scr">${glow}
      ${hdr(ibtn('back', P.back, 'Kembali'), '<div class="center">Profil</div>', soundBtn())}
      <div class="center" style="margin-top:16px"><span class="av light" style="display:inline-flex;width:102px;height:102px;border-radius:51px">${A.ditoFace}</span>
        <h1 style="font-size:24px;margin-top:10px">${esc(namaTampil())}</h1>
        <div style="display:flex;gap:6px;justify-content:center;margin-top:8px"><span class="chip dark" style="height:28px">${pangkat()}</span><span class="chip wait" style="height:28px">${lv}</span></div></div>
      <div class="statgrid"><div><b>${doneCount()}<span>/4</span></b><small>Kasus selesai</small></div><div><b>${bukti}</b><small>Bukti ditemukan</small></div><div><b>${got ? 1 : 0}<span>/1</span></b><small>Lencana</small></div></div>
      ${got ? `<button class="card" data-act="go:hasil" style="margin:12px 20px 0;padding:15px;display:flex;gap:14px;align-items:center;text-align:left;width:calc(100% - 40px)"><span style="flex:none;width:54px;height:62px">${A.lencana}</span><span><b style="font-size:14.5px;display:block">Lencana Detektif Anti-Scam</b><small class="small">Lihat hasil dan bagikan lencanamu.</small></span></button>`
        : `<div style="margin:12px 20px 0;padding:15px;border-radius:18px;border:1px dashed #DCCFC0;background:#FAF7F3;display:flex;gap:14px;align-items:center"><span style="flex:none;width:54px;height:62px;filter:grayscale(1);opacity:.45">${A.lencana}</span><span><b style="font-size:14.5px;display:block;color:#4A3A30">Lencana Detektif Anti-Scam</b><small class="small">Terbuka setelah 4 kasus dan tes akhir selesai.</small></span></div>`}
      <button data-act="go:faq" style="margin:16px 20px 0;width:calc(100% - 40px);padding:21px 16px;border:0;border-radius:20px;background:#34261E;color:#fff;display:flex;align-items:center;gap:14px;text-align:left;box-shadow:0 12px 26px rgba(52,38,30,.18)"><span style="flex:none;width:46px;height:46px;border-radius:14px;background:rgba(243,230,214,.14);display:flex;align-items:center;justify-content:center">${ic(P.help, '#F3E6D6', 24)}</span><span style="flex:1"><b style="font-size:15.5px;display:block">Bingung cara mainnya?</b><small style="font-size:12.5px;color:rgba(255,255,255,.75)">Buka panduan lengkap dan tanya-jawab.</small></span>${ic(P.arrow, '#F3E6D6', 18, 2.2)}</button>
      <div class="list pad" style="margin-top:14px">
        ${[['go:panduan/ulang', P.user, 'Kenalan lagi dengan Dito & Nara', 'Ulangi perkenalan tokoh'], ['menu', P.gear, 'Pengaturan', 'Suara, narasi, ukuran teks'], ['go:lapor', P.alert, 'Pusat lapor', 'Kalau kamu atau temanmu kena'], ['go:tentang', P.info, 'Tentang aplikasi', '']].map(([a, d, t, s]) => `<button class="li" data-act="${a}"><span class="ic">${ic(d, '#8B5E3C')}</span><span class="t"><b>${t}</b>${s ? `<small>${s}</small>` : ''}</span>${ic(P.chev, '#A89A8F', 18)}</button>`).join('')}
      </div><div style="height:20px"></div></main>`;
    }
  };

  /* S38 Panduan & tanya jawab */
  SCREENS.faq = {
    init: () => { local.topic = 'semua'; local.open = -1; },
    view: () => {
      const T = [['semua', 'Semua'], ['main', 'Cara main'], ['latihan', 'Latihan'], ['kuis', 'Kuis & nilai'], ['lain', 'Lainnya']];
      const list = D.faq.map((f, i) => ({ ...f, i })).filter((f) => local.topic === 'semua' || f.t === local.topic);
      const legend = `<div style="display:grid;grid-template-columns:auto 1fr;gap:8px 10px;align-items:center;margin-top:12px">${[[`<span class="chip ok">Selesai</span>`, 'sudah tuntas, bisa dibuka lagi'], ['<span class="chip now">Langkah 2/3</span>', 'sedang kamu kerjakan'], ['<span class="chip wait">Belum dimulai</span>', 'belum dikerjakan, bisa dibuka kapan saja'], ['<span class="chip lock">Terkunci</span>', 'terbuka setelah syaratnya selesai']].map(([c, t]) => `${c}<span style="font-size:12.5px;color:#6B5D52">${t}</span>`).join('')}</div>`;
      return `<main class="scr">${glow}
      ${hdr(ibtn('back', P.back, 'Kembali'), '<div class="center">Panduan</div>', soundBtn())}
      <div class="pad" style="margin-top:16px;display:flex;gap:14px"><span class="av light" style="width:64px;height:64px;border-radius:32px">${A.ditoFace}</span><div><h2 style="font-size:22px">Ada yang bikin bingung?</h2><p class="lead" style="font-size:13.5px;margin-top:4px">Ketuk pertanyaannya, jawabannya muncul di bawah.</p></div></div>
      <div class="pills" role="tablist">${T.map(([id, t]) => `<button role="tab" aria-selected="${local.topic === id}" class="${local.topic === id ? 'on' : ''}" data-act="topic:${id}">${t}</button>`).join('')}</div>
      ${list.map((f) => { const o = local.open === f.i; return `<div class="faq ${o ? 'open' : ''}"><button aria-expanded="${o}" data-act="tg:${f.i}">${f.q}${ic(P.down, '#6B5D52', 18, 2)}</button>${o ? `<div class="a">${f.a}${f.legend ? legend : ''}</div>` : ''}</div>`; }).join('')}
      <div class="plan" style="margin-top:16px"><b style="font-size:14.5px;font-weight:800">Masih bingung?</b>
        <button class="btn ghost" style="margin-top:12px;height:48px" data-act="go:panduan/ulang">Lihat lagi perkenalan & cara pakai</button>
        ${D.info.kontak ? `<p class="small" style="margin:12px 0 0">Atau hubungi kelompok kami: ${esc(D.info.kontak)}</p>` : ''}</div>
      <div style="height:20px"></div></main>`;
    },
    act: { topic: (t) => { local.topic = t; local.open = -1; redraw(); }, tg: (i) => { local.open = local.open === +i ? -1 : +i; redraw(); } }
  };

  /* S39 Tentang */
  SCREENS.tentang = {
    view: () => { const I = D.info; return `<main class="scr">${glow}
      ${hdr(ibtn('back', P.back, 'Kembali'), '<div class="center">Tentang</div>', soundBtn())}
      <div class="pad" style="margin-top:16px;display:flex;gap:14px;align-items:center"><span style="flex:none;width:60px;height:60px;border-radius:18px;background:#34261E;display:flex;align-items:center;justify-content:center">${ic(P.search, '#F3E6D6', 30, 2.2)}</span><div><b style="font-size:24px;font-weight:800">Detektif Scam</b><div class="small" style="font-size:13px">Versi 1.0, Jilid 1</div></div></div>
      <p class="pad" style="font-size:14px;line-height:1.6;color:#4A3A30;margin:18px 0 0">Buku digital interaktif untuk membantu pelajar SMP, SMA/SMK, dan masyarakat umum mengenali dan menghadapi penipuan online.</p>
      <div class="soft" style="margin:20px 20px 0;padding:4px 16px">
        <div class="kv" style="border:0"><span>Dibuat oleh</span><b>${esc(I.kelompok)}</b></div>
        <div class="kv"><span>Anggota</span><b>${I.anggota.map(esc).join('<br>')}</b></div>
        <div class="kv"><span>Program studi</span><b>${esc(I.prodi)}, ${esc(I.kampus)}</b></div>
        <div class="kv"><span>Dosen pengampu</span><b>${esc(I.dosen)}</b></div>
        <div class="kv"><span>Metode</span><b>Luther-Sutopo</b></div></div>
      <div class="pad" style="margin-top:20px"><b style="font-size:15px">Sumber data</b>
        <div class="kv" style="border:0;flex-direction:column;gap:2px"><b style="text-align:left">Indonesia Anti-Scam Centre (IASC), OJK</b><span>iasc.ojk.go.id</span></div>
        <div class="kv" style="flex-direction:column;gap:2px"><b style="text-align:left">Patroli Siber, Bareskrim Polri</b><span>patrolisiber.id</span></div>
        <b style="font-size:15px;display:block;margin-top:18px">Aset & lisensi</b>
        <div class="kv" style="border:0;flex-direction:column;gap:2px"><b style="text-align:left">Font Plus Jakarta Sans & Special Elite</b><span>Google Fonts, SIL Open Font License</span></div>
        <div class="kv" style="flex-direction:column;gap:2px"><b style="text-align:left">Ilustrasi karakter Dito & Nara</b><span>Dibuat sendiri oleh kelompok</span></div>
        <div class="kv" style="flex-direction:column;gap:2px"><b style="text-align:left">Efek suara</b><span>${esc(I.efekSuara)}</span></div>
        <div class="kv" style="flex-direction:column;gap:2px"><b style="text-align:left">Suara narasi & tokoh</b><span>Dibuat dengan ElevenLabs (elevenlabs.io), suara buatan AI</span></div></div>
      <div style="margin:16px 20px 0;padding:14px;border-radius:14px;border:1px dashed #DCCFC0;font-size:12px;line-height:1.5;color:#6B5D52">Sebagian teks, desain, dan kode dibantu AI (Claude), dan suara tokoh dibuat dengan AI (ElevenLabs). Detail penggunaan AI tercantum di laporan, Lampiran F.</div>
      <div style="height:24px"></div></main>`; }
  };

  /* Mulai */
  if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
  if (!location.hash) history.replaceState(null, '', '#/' + (S.pre.skor !== null ? 'beranda' : 'sampul'));
  route();
  setTimeout(() => kirimData(), 1500);
})();
