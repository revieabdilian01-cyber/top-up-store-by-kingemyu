// Helper DOM & format rupiah
const $ = s => document.querySelector(s);
const fmt = n => 'Rp' + Number(n).toLocaleString('id-ID');
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

function toast(msg) {
  const t = $('#toast');
  t.textContent = msg;
  t.className = 'toast on';
  clearTimeout(toast.h);
  toast.h = setTimeout(() => { t.className = 'toast'; }, 2400);
}

// Ambil parameter ?game=... dari URL
const gameId = new URLSearchParams(location.search).get('game') || '';
const game = GAMES_DATA.find(g => g.id === gameId);

// State pilihan pengguna di halaman detail
const state = {
  uid: '',
  server: '',
  nominalId: null,
  paymentName: null,
  touchedUid: false,
  touchedServer: false
};

// Validasi seluruh langkah dan kembalikan daftar pesan error yang jelas
function validate() {
  const errors = [];
  const uidOk = /^\d{5,14}$/.test(state.uid.trim());
  const serverOk = !game.needsServer || /^[a-zA-Z0-9]{2,12}$/.test(state.server.trim());

  if (!state.uid.trim()) {
    errors.push('User ID wajib diisi.');
  } else if (!uidOk) {
    errors.push('User ID harus berupa 5–14 digit angka.');
  }

  if (game.needsServer) {
    if (!state.server.trim()) {
      errors.push('Server wajib diisi.');
    } else if (!serverOk) {
      errors.push('Server harus 2–12 karakter huruf/angka.');
    }
  }

  if (!state.nominalId) errors.push('Pilih nominal terlebih dahulu.');
  if (!state.paymentName) errors.push('Pilih metode pembayaran.');

  return { valid: errors.length === 0, uidOk, serverOk, errors };
}

// Hitung biaya admin & total bayar
function getTotals() {
  const nominal = game.nominals.find(n => n.id === state.nominalId) || null;
  const payment = PAYMENT_METHODS.find(p => p.name === state.paymentName) || null;
  const price = nominal ? nominal.price : 0;
  const fee = nominal && payment
    ? (payment.fee < 1 ? Math.round(price * payment.fee) : payment.fee)
    : 0;
  return { nominal, payment, price, fee, total: price + fee };
}

// Perbarui ringkasan pesanan, pesan error, dan status tombol Beli Sekarang
function updateSummary() {
  const { valid, uidOk, serverOk, errors } = validate();
  const { nominal, payment, price, fee, total } = getTotals();

  const uidEl = $('#uid');
  const srvEl = $('#server');
  if (uidEl) uidEl.classList.toggle('input-err', state.touchedUid && !uidOk);
  if (srvEl) srvEl.classList.toggle('input-err', state.touchedServer && !serverOk);

  // Tampilkan error spesifik langkah 1 hanya jika sudah mulai mengetik/blur
  const step1Msgs = [];
  if (state.touchedUid && !uidOk) {
    step1Msgs.push(state.uid.trim() ? 'User ID harus berupa 5–14 digit angka.' : 'User ID wajib diisi.');
  }
  if (game.needsServer && state.touchedServer && !serverOk) {
    step1Msgs.push(state.server.trim() ? 'Server harus 2–12 karakter huruf/angka.' : 'Server wajib diisi.');
  }
  $('#step1Err').textContent = step1Msgs.join(' ');

  // Update nilai ringkasan
  $('#sumAccount').textContent = state.uid.trim()
    ? (game.needsServer && state.server.trim() ? `${state.uid.trim()} (${state.server.trim()})` : state.uid.trim())
    : '-';
  $('#sumNominal').textContent = nominal ? nominal.label : '-';
  $('#sumPrice').textContent = nominal ? fmt(price) : '-';
  $('#sumPay').textContent = payment ? payment.name : '-';
  $('#sumFee').textContent = fmt(fee);
  $('#sumTotal').textContent = fmt(total);

  // Aktifkan tombol hanya jika semua langkah valid
  $('#buyBtn').disabled = !valid;
  $('#summaryErr').textContent = valid ? '' : errors[0];
}

// Render seluruh halaman detail
function render() {
  const app = $('#detailApp');

  if (!game) {
    app.innerHTML = `
      <a href="index.html" class="back-link">&larr; Kembali ke Beranda</a>
      <div class="box c" style="padding:40px 20px">
        <h2>Game tidak ditemukan</h2>
        <p class="muted" style="margin:8px 0 18px">Parameter game tidak valid atau belum tersedia.</p>
        <a href="index.html" class="btn">Pilih Game Lain</a>
      </div>`;
    return;
  }

  document.title = `${game.name} - Top Up | King Emyu`;

  app.innerHTML = `
    <a href="index.html" class="back-link">&larr; Kembali ke Beranda</a>

    <!-- Header game -->
    <section class="game-head">
      <img src="${esc(game.cover)}" alt="${esc(game.name)}">
      <div>
        <h1>${esc(game.name)}</h1>
        <span class="game-tag">${esc(game.category)} &bull; ${esc(game.currency)}</span>
      </div>
    </section>

    <div class="cols">
      <div>
        <!-- Langkah 1: Input User ID dan Server (opsional sesuai game) -->
        <section class="box">
          <h3>1. Masukkan Data Akun</h3>
          <div class="${game.needsServer ? 'two' : ''}">
            <input id="uid" type="text" inputmode="numeric" placeholder="User ID (5-14 digit)" value="${esc(state.uid)}">
            ${game.needsServer ? `<input id="server" type="text" placeholder="${esc(game.serverPlaceholder || 'Server')}" value="${esc(state.server)}">` : ''}
          </div>
          <div class="err-msg" id="step1Err"></div>
        </section>

        <!-- Langkah 2: Pilih Nominal -->
        <section class="box">
          <h3>2. Pilih Nominal ${esc(game.currency)}</h3>
          <div class="opts" id="nominalList">
            ${game.nominals.map(n => `
              <button type="button" class="opt" data-nominal="${esc(n.id)}">
                <b>${esc(n.label)}</b>
                <small>${fmt(n.price)}</small>
              </button>
            `).join('')}
          </div>
        </section>

        <!-- Langkah 3: Pilih Metode Pembayaran -->
        <section class="box">
          <h3>3. Pilih Metode Pembayaran</h3>
          <div class="opts" id="paymentList">
            ${PAYMENT_METHODS.map(p => `
              <button type="button" class="opt" data-pay="${esc(p.name)}">
                <b>${esc(p.name)}</b>
                <small>${esc(p.desc)}</small>
              </button>
            `).join('')}
          </div>
        </section>
      </div>

      <!-- Ringkasan Pesanan -->
      <aside class="box" style="position:sticky;top:76px">
        <h3>Ringkasan Pesanan</h3>
        <div class="row">Game<b>${esc(game.name)}</b></div>
        <div class="row">Akun<b id="sumAccount">-</b></div>
        <div class="row">Nominal<b id="sumNominal">-</b></div>
        <div class="row">Harga<b id="sumPrice">-</b></div>
        <div class="row">Pembayaran<b id="sumPay">-</b></div>
        <div class="row">Biaya Admin<b id="sumFee">Rp0</b></div>
        <div class="row tot">Total<b id="sumTotal">Rp0</b></div>

        <div class="err-msg" id="summaryErr"></div>
        <button type="button" class="btn" id="buyBtn" style="width:100%;margin-top:8px" disabled>Beli Sekarang</button>
        <div id="receiptBox"></div>
      </aside>
    </div>
  `;

  // Event listener Langkah 1
  $('#uid').addEventListener('input', e => {
    state.uid = e.target.value;
    state.touchedUid = true;
    updateSummary();
  });
  $('#uid').addEventListener('blur', () => {
    state.touchedUid = true;
    updateSummary();
  });

  if (game.needsServer) {
    $('#server').addEventListener('input', e => {
      state.server = e.target.value;
      state.touchedServer = true;
      updateSummary();
    });
    $('#server').addEventListener('blur', () => {
      state.touchedServer = true;
      updateSummary();
    });
  }

  // Event listener Langkah 2 (Nominal)
  $('#nominalList').addEventListener('click', e => {
    const btn = e.target.closest('[data-nominal]');
    if (!btn) return;
    state.nominalId = btn.dataset.nominal;
    document.querySelectorAll('#nominalList .opt').forEach(el => el.classList.toggle('on', el === btn));
    updateSummary();
  });

  // Event listener Langkah 3 (Pembayaran)
  $('#paymentList').addEventListener('click', e => {
    const btn = e.target.closest('[data-pay]');
    if (!btn) return;
    state.paymentName = btn.dataset.pay;
    document.querySelectorAll('#paymentList .opt').forEach(el => el.classList.toggle('on', el === btn));
    updateSummary();
  });

  // Event listener Tombol Beli Sekarang
  $('#buyBtn').addEventListener('click', () => {
    state.touchedUid = true;
    state.touchedServer = true;
    const { valid, errors } = validate();
    if (!valid) {
      updateSummary();
      return toast(errors[0]);
    }

    const { nominal, payment, price, fee, total } = getTotals();
    const code = 'KE' + Date.now().toString(36).toUpperCase();

    // Simpan ke localStorage agar bisa dicek juga di halaman Cek Transaksi
    try {
      const saved = JSON.parse(localStorage.getItem('kingemyu_v1')) || { users: [], products: {}, orders: [], banners: [], session: null };
      saved.orders = saved.orders || [];
      saved.orders.unshift({
        code,
        gid: game.id,
        game: game.name,
        uid: state.uid.trim(),
        zone: state.server.trim(),
        label: nominal.label,
        price,
        fee,
        total,
        pay: payment.name,
        status: 'Pending',
        email: '',
        date: new Date().toISOString()
      });
      localStorage.setItem('kingemyu_v1', JSON.stringify(saved));
    } catch (err) { /* abaikan jika storage dibatasi */ }

    $('#receiptBox').innerHTML = `
      <div class="receipt">
        <h4>Pesanan Dibuat!</h4>
        <div class="row">Kode<b>${code}</b></div>
        <div class="row">Item<b>${esc(nominal.label)}</b></div>
        <div class="row">Metode<b>${esc(payment.name)}</b></div>
        <div class="row">Total<b>${fmt(total)}</b></div>
        <a href="index.html#cek" class="btn sm" style="margin-top:10px">Cek Status Transaksi</a>
      </div>
    `;
    toast(`Pesanan ${code} berhasil dibuat`);
  });

  updateSummary();
}

render();

// Efek parallax 3D & partikel background (selaras dengan index.html)
(() => {
  const mu = $('#mu3d'), cv = $('#bgParticles');
  if (matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  if (mu) addEventListener('pointermove', e => {
    const x = (e.clientX / innerWidth - .5) * 26, y = (e.clientY / innerHeight - .5) * -22;
    mu.style.transform = `translate(-50%,-50%) rotateX(${8 + y}deg) rotateY(${-10 + x}deg)`;
  }, { passive: true });
  if (!cv) return;
  const ctx = cv.getContext('2d');
  let w, h, pts = [];
  const resize = () => {
    w = cv.width = innerWidth; h = cv.height = innerHeight;
    pts = Array.from({ length: 45 }, () => ({ x: Math.random() * w, y: Math.random() * h, z: Math.random() * 2 + .5, r: Math.random() * 2 + .8, c: Math.random() > .25 ? '#ef4444' : '#f59e0b' }));
  };
  resize(); addEventListener('resize', resize);
  (function draw() {
    ctx.clearRect(0, 0, w, h);
    for (const p of pts) {
      p.y -= .35 * p.z; if (p.y < -10) { p.y = h + 10; p.x = Math.random() * w; }
      ctx.globalAlpha = .2 + p.z * .22; ctx.fillStyle = p.c;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r * p.z, 0, Math.PI * 2); ctx.fill();
    }
    requestAnimationFrame(draw);
  })();
})();
