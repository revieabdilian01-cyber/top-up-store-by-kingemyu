// Helper DOM, format rupiah, dan sanitasi HTML
const $ = s => document.querySelector(s);
const fmt = n => 'Rp' + Number(n || 0).toLocaleString('id-ID');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const STORAGE_KEY = 'kingemyu_trx_v1';
const SIMULATE_MS = 10000; // Simulasi otomatis Berhasil setelah 10 detik

let activeId = new URLSearchParams(location.search).get('id') || '';

function toast(msg) {
  const t = $('#toast');
  t.textContent = msg;
  t.className = 'toast on';
  clearTimeout(toast.h);
  toast.h = setTimeout(() => { t.className = 'toast'; }, 2400);
}

// Baca daftar transaksi dari localStorage secara aman
function loadOrders() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (err) {
    return [];
  }
}

// Simpan daftar transaksi ke localStorage secara aman
function saveOrders(list) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  } catch (err) { /* abaikan jika localStorage penuh/dibatasi */ }
}

// Simulasi: ubah status "Menunggu Pembayaran" -> "Berhasil" setelah 10 detik
function syncStatuses() {
  const orders = loadOrders();
  const now = Date.now();
  let changed = false;

  orders.forEach(o => {
    if (o && o.status === 'Menunggu Pembayaran' && typeof o.createdAt === 'number') {
      if (now - o.createdAt >= SIMULATE_MS) {
        o.status = 'Berhasil';
        changed = true;
      }
    }
  });

  if (changed) saveOrders(orders);
  return orders;
}

// Render kartu detail + timeline untuk 1 transaksi
function renderResult(orders) {
  const box = $('#trxResult');
  const query = activeId.trim().toUpperCase();

  if (!query) {
    box.innerHTML = '';
    return;
  }

  const trx = orders.find(o => String(o.id || '').toUpperCase() === query);
  if (!trx) {
    box.innerHTML = `
      <div class="box c">
        <p class="muted">ID transaksi <b>${esc(query)}</b> tidak ditemukan di perangkat ini.</p>
      </div>`;
    return;
  }

  const isDone = trx.status === 'Berhasil';
  const elapsed = typeof trx.createdAt === 'number' ? Date.now() - trx.createdAt : SIMULATE_MS;
  const remainSec = Math.max(0, Math.ceil((SIMULATE_MS - elapsed) / 1000));
  const accountText = trx.server ? `${trx.userId} (${trx.server})` : trx.userId;
  const displayPrice = trx.total != null ? trx.total : trx.price;

  box.innerHTML = `
    <div class="box">
      <div class="trx-head">
        <div>
          <small class="muted">ID Transaksi</small>
          <div class="trx-id">${esc(trx.id)}</div>
        </div>
        <span class="badge ${isDone ? 'st-ok' : 'st-wait'}">${esc(trx.status)}</span>
      </div>

      <div class="row">Game<b>${esc(trx.game)}</b></div>
      <div class="row">Nominal<b>${esc(trx.nominal)}</b></div>
      <div class="row">User ID<b>${esc(accountText)}</b></div>
      <div class="row">Metode Pembayaran<b>${esc(trx.payment)}</b></div>
      ${trx.promoCode && trx.discount > 0 ? `<div class="row">Kode Promo (${esc(trx.promoCode)})<b style="color:var(--ok)">-${fmt(trx.discount)}</b></div>` : ''}
      <div class="row">Waktu<b>${esc(trx.time || '-')}</b></div>
      <div class="row tot">Total Harga<b>${fmt(displayPrice)}</b></div>

      <!-- Timeline status pesanan -->
      <div class="timeline">
        <div class="tl-step done">
          <span class="tl-dot"></span><b>1. Pesanan Dibuat</b>
          <small>${esc(trx.time || 'Tercatat')}</small>
        </div>
        <div class="tl-step ${isDone ? 'done' : 'active'}">
          <span class="tl-dot"></span><b>2. Pembayaran</b>
          <small>${isDone ? 'Pembayaran terverifikasi' : `Menunggu konfirmasi (${remainSec} dtk)`}</small>
        </div>
        <div class="tl-step ${isDone ? 'done' : ''}">
          <span class="tl-dot"></span><b>3. Top Up Berhasil</b>
          <small>${isDone ? `${esc(trx.nominal)} telah dikirim` : 'Menunggu proses selesai'}</small>
        </div>
      </div>
    </div>
  `;
}

// Render daftar "Riwayat Pesanan Saya" dari localStorage
function renderHistory(orders) {
  const listEl = $('#historyList');

  if (!orders.length) {
    listEl.innerHTML = '<p class="muted">Belum ada riwayat pesanan. Silakan lakukan top up terlebih dahulu.</p>';
    return;
  }

  listEl.innerHTML = orders.map(o => {
    const isDone = o.status === 'Berhasil';
    const isSelected = activeId.trim().toUpperCase() === String(o.id || '').toUpperCase();
    const displayPrice = o.total != null ? o.total : o.price;

    return `
      <div class="hist-item ${isSelected ? 'on' : ''}" data-id="${esc(o.id)}">
        <div>
          <b>${esc(o.id)}</b> &bull; ${esc(o.game)} (${esc(o.nominal)})
          <div class="hist-meta">User ID: ${esc(o.userId)}${o.server ? ` (${esc(o.server)})` : ''} &bull; ${esc(o.payment)} &bull; ${esc(o.time || '')}</div>
        </div>
        <div style="text-align:right;flex-shrink:0">
          <span class="badge ${isDone ? 'st-ok' : 'st-wait'}">${esc(o.status)}</span>
          <div class="hist-meta" style="margin-top:4px;color:var(--tx);font-weight:600">${fmt(displayPrice)}</div>
        </div>
      </div>
    `;
  }).join('');
}

function refresh() {
  const orders = syncStatuses();
  renderResult(orders);
  renderHistory(orders);
}

// Event pencarian form
$('#searchForm').addEventListener('submit', e => {
  e.preventDefault();
  activeId = $('#trxInput').value.trim();
  if (!activeId) {
    toast('Masukkan ID transaksi terlebih dahulu');
  }
  refresh();
});

// Event klik item di Riwayat Pesanan Saya
$('#historyList').addEventListener('click', e => {
  const item = e.target.closest('[data-id]');
  if (!item) return;
  activeId = item.dataset.id;
  $('#trxInput').value = activeId;
  refresh();
  scrollTo({ top: 0, behavior: 'smooth' });
});

// Isi input jika ada ?id=... di URL
if (activeId) {
  $('#trxInput').value = activeId;
}

refresh();

// Perbarui setiap 1 detik untuk simulasi countdown & perubahan status otomatis
setInterval(() => {
  const orders = loadOrders();
  const hasPending = orders.some(o => o && o.status === 'Menunggu Pembayaran');
  if (hasPending) refresh();
}, 1000);

// Efek parallax 3D & partikel background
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
