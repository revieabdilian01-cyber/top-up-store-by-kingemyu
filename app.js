const $ = s => document.querySelector(s), fmt = n => 'Rp' + Number(n).toLocaleString('id-ID'), esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const G = [['ml', 'Mobile Legends', 'ML', '#2563eb', '#7c3aed', 'MOBA', 'Diamond', 1, 280], ['ff', 'Free Fire', 'FF', '#f97316', '#dc2626', 'Battle Royale', 'Diamond', 0, 140], ['pubg', 'PUBG Mobile', 'PM', '#d97706', '#78350f', 'Battle Royale', 'UC', 0, 150], ['gi', 'Genshin Impact', 'GI', '#0ea5e9', '#6366f1', 'RPG', 'Genesis Crystal', 1, 260], ['hsr', 'Honkai Star Rail', 'HS', '#8b5cf6', '#1e1b4b', 'RPG', 'Oneiric Shard', 1, 260], ['val', 'Valorant', 'VA', '#ef4444', '#450a0a', 'FPS', 'VP', 0, 130], ['rbx', 'Roblox', 'RB', '#475569', '#0f172a', 'Sandbox', 'Robux', 0, 140], ['codm', 'Call of Duty Mobile', 'CP', '#16a34a', '#052e16', 'FPS', 'CP', 0, 150], ['hok', 'Honor of Kings', 'HK', '#eab308', '#713f12', 'MOBA', 'Token', 0, 200], ['wr', 'LoL: Wild Rift', 'WR', '#06b6d4', '#1e3a8a', 'MOBA', 'Wild Core', 0, 130]].map(a => ({ id: a[0], n: a[1], a: a[2], c1: a[3], c2: a[4], cat: a[5], cur: a[6], zone: a[7], f: a[8] }));
const PAY = [['QRIS', 0], ['DANA', 0.01], ['OVO', 0.01], ['GoPay', 0.01], ['ShopeePay', 0.01], ['Transfer Bank', 2500], ['Virtual Account', 4000]];
const KEY = 'kingemyu_v1'; let S;
function seed() {
    const p = {}; G.forEach(g => { p[g.id] = [5, 12, 28, 59, 86, 172, 344, 706].map((q, i) => ({ id: g.id + i, label: q + ' ' + g.cur, price: Math.round(q * g.f / 100) * 100 + (i ? 0 : 0) })) });
    return { users: [{ name: 'Admin', email: 'admin@kingemyu.id', pass: 'admin123', role: 'admin', date: new Date().toISOString() }], products: p, orders: [], banners: [{ t: 'Top Up Diamond Murah, Proses Detik Ini', s: 'Diskon sampai 15% untuk pembelian pertama. Pilih game, bayar, selesai.' }, { t: 'Promo Akhir Pekan UC & Robux', s: 'Bonus saldo untuk pembayaran QRIS setiap Sabtu dan Minggu.' }, { t: 'Wild Core & Token Kini Tersedia', s: 'Tambah koleksi game favoritmu dengan harga transparan.' }], session: null }
}
try { S = JSON.parse(localStorage.getItem(KEY)) } catch (e) { } if (!S) S = seed(); if (!S.covers) S.covers = {};
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)) } catch (e) { } }
function toast(m) { const t = $('#toast'); t.textContent = m; t.className = 'toast on'; clearTimeout(toast.h); toast.h = setTimeout(() => t.className = 'toast', 2400) }
const me = () => S.users.find(u => u.email === S.session);
const go = h => { location.hash = h };
let q = '', cat = 'Semua', sel = { pid: null, pay: null }, bi = 0, atab = 'stat';
function menu() {
    const u = me(), h = location.hash.slice(1) || 'home'; const L = [['home', 'Home'], ['games', 'Semua Game'], ['cek', 'Cek Transaksi'], ['help', 'Bantuan']];
    $('#menu').innerHTML = L.map(l => `<a href="${l[0] == 'cek' ? 'cek-transaksi.html' : l[0] == 'help' ? 'bantuan.html' : '#' + l[0]}" class="${h == l[0] ? 'on' : ''}">${l[1]}</a>`).join('') + (u ? `<a href="#${u.role == 'admin' ? 'admin' : 'akun'}">${u.role == 'admin' ? 'Admin' : 'Akun'}</a><a href="#" onclick="logout();return false">Keluar</a>` : `<a class="btn" style="color:#fff;margin-left:6px" href="#login">Login</a>`)
}
function bgv(g) { const i = S.covers[g.id] || `images/${g.id}.jpg`; return `background:url('${esc(i)}') center/cover,linear-gradient(135deg,${g.c1},${g.c2})` }
function gcard(g) { return `<div class="card"><div class="cover" style="height:170px;${bgv(g)}"></div><div class="in"><b>${g.n}</b><a class="btn" href="detail.html?game=${g.id}">Top Up</a></div></div>` }
function gridHtml() { const l = G.filter(g => (cat == 'Semua' || g.cat == cat) && g.n.toLowerCase().includes(q.toLowerCase())); return l.length ? l.map(gcard).join('') : '<p class="muted">Game tidak ditemukan. Coba kata kunci lain.</p>' }
function filt() { q = $('#q').value; $('#gg').innerHTML = gridHtml() }
function setcat(c) { cat = c; route() }
function chips() { return `<div class="chips">${['Semua', ...new Set(G.map(g => g.cat))].map(c => `<button class="chip ${cat == c ? 'on' : ''}" onclick="setcat('${c}')">${c}</button>`).join('')}</div>` }
function searchBar() { return `<div class="search"><input id="q" value="${esc(q)}" placeholder="Cari game, misalnya Mobile Legends" oninput="filt()" aria-label="Cari game"></div>` }
function home() {
    const b = S.banners[bi % S.banners.length] || { t: 'KING EMYU', s: '' };
    return `<section class="hero"><h1>${esc(b.t)}</h1><p>${esc(b.s)}</p><a class="btn" href="#games">Mulai Top Up</a><div class="dots">${S.banners.map((_, i) => `<i class="${i == bi % S.banners.length ? 'on' : ''}"></i>`).join('')}</div></section>${searchBar()}<h2>Kategori Populer</h2>${chips()}<div class="grid" id="gg">${gridHtml()}</div><h2>Promo & Diskon Terbaru</h2><div class="promo">${S.banners.map(b => `<div><b>${esc(b.t)}</b><span>${esc(b.s)}</span></div>`).join('')}</div>`
}
function games() { return `<h2>Semua Game</h2>${searchBar()}${chips()}<div class="grid" id="gg">${gridHtml()}</div>` }
function topup(id) {
    const g = G.find(x => x.id == id); if (!g) return '<p>Game tidak ditemukan.</p>'; const P = S.products[id] || []; const pr = P.find(p => p.id == sel.pid), py = PAY.find(p => p[0] == sel.pay); const fee = py ? (py[1] < 1 ? Math.round(pr ? pr.price * py[1] : 0) : py[1]) : 0;
    return `<div class="cols"><div><div class="box" style="display:flex;gap:14px;align-items:center"><div class="cover" style="width:74px;height:74px;border-radius:16px;font-size:22px;${bgv(g)}"></div><div><h3 style="margin:0;font-size:20px">${g.n}</h3><span class="muted">${g.cat} - Proses otomatis</span></div></div>
<div class="box"><h3>1. Masukkan Data Akun</h3><div class="two"><input id="uid" placeholder="User ID"><input id="zid" placeholder="${g.zone ? 'Zone / Server ID' : 'Tidak perlu Zone ID'}" ${g.zone ? '' : 'disabled'}></div></div>
<div class="box"><h3>2. Pilih Nominal ${g.cur}</h3><div class="opts">${P.map(p => `<button class="opt ${sel.pid == p.id ? 'on' : ''}" onclick="pick('${p.id}')"><b>${esc(p.label)}</b><small>${fmt(p.price)}</small></button>`).join('') || '<p class="muted">Produk belum tersedia.</p>'}</div></div>
<div class="box"><h3>3. Pilih Metode Pembayaran</h3><div class="opts">${PAY.map(p => `<button class="opt ${sel.pay == p[0] ? 'on' : ''}" onclick="payp('${p[0]}')"><b>${p[0]}</b><small>${p[1] < 1 ? 'Biaya ' + p[1] * 100 + '%' : p[1] ? 'Biaya ' + fmt(p[1]) : 'Tanpa biaya'}</small></button>`).join('')}</div></div></div>
<div class="box" style="position:sticky;top:76px"><h3>Ringkasan Pesanan</h3><div class="row">Game<b>${g.n}</b></div><div class="row">Produk<b>${pr ? esc(pr.label) : '-'}</b></div><div class="row">Harga<b>${pr ? fmt(pr.price) : '-'}</b></div><div class="row">Pembayaran<b>${sel.pay || '-'}</b></div><div class="row">Biaya admin<b>${fmt(fee)}</b></div><div class="row tot">Total<b>${fmt(pr ? pr.price + fee : 0)}</b></div>${me() ? '' : '<input id="em" type="email" placeholder="Email untuk bukti transaksi" style="margin-top:10px">'}<button class="btn" style="width:100%;margin-top:12px" onclick="buy('${id}')">Beli Sekarang</button></div></div>`
}
function keep() { return { u: $('#uid')?.value, z: $('#zid')?.value } }
function pick(id) { const k = keep(); sel.pid = id; route(); $('#uid').value = k.u || ''; $('#zid').value = k.z || '' }
function payp(p) { const k = keep(); sel.pay = p; route(); $('#uid').value = k.u || ''; $('#zid').value = k.z || '' }
function buy(gid) {
    const g = G.find(x => x.id == gid), uid = $('#uid').value.trim(), zone = $('#zid').value.trim(), pr = (S.products[gid] || []).find(p => p.id == sel.pid), py = PAY.find(p => p[0] == sel.pay), u = me(), em = u ? u.email : ($('#em')?.value.trim() || '');
    if (!/^\d{5,14}$/.test(uid)) return toast('User ID harus berupa angka 5-14 digit'); if (g.zone && !/^\d{2,6}$/.test(zone)) return toast('Isi Zone / Server ID dengan benar'); if (!pr) return toast('Pilih nominal terlebih dahulu'); if (!py) return toast('Pilih metode pembayaran'); if (!u && !/^\S+@\S+\.\S+$/.test(em)) return toast('Isi email yang valid');
    const fee = py[1] < 1 ? Math.round(pr.price * py[1]) : py[1]; const code = 'RS' + Date.now().toString(36).toUpperCase() + Math.random().toString(36).slice(2, 5).toUpperCase();
    S.orders.unshift({ code, gid, game: g.n, uid, zone, label: pr.label, price: pr.price, fee, total: pr.price + fee, pay: py[0], status: 'Pending', email: em, date: new Date().toISOString() }); save(); sel = { pid: null, pay: null }; go('bayar-' + code)
}
function ord(c) { return S.orders.find(o => o.code == c) }
function badge(s) { return `<span class="badge ${s}">${s}</span>` }
function bayar(c) {
    const o = ord(c); if (!o) return '<p>Pesanan tidak ditemukan.</p>'; const p = o.status == 'Pending';
    return `<div class="auth" style="max-width:520px"><div class="box"><h3>Pembayaran ${o.pay}</h3><p class="muted">Kode pesanan</p><h2 style="margin:0 0 10px">${o.code}</h2>${badge(o.status)}<div style="margin-top:12px"><div class="row">Game<b>${o.game}</b></div><div class="row">Produk<b>${esc(o.label)}</b></div><div class="row">ID Akun<b>${esc(o.uid)}${o.zone ? ' (' + esc(o.zone) + ')' : ''}</b></div><div class="row tot">Total bayar<b>${fmt(o.total)}</b></div></div>
${p ? (o.pay == 'QRIS' ? '<div class="qr"></div><p class="c muted">Scan QR dengan aplikasi pembayaran apa pun</p>' : `<p class="c muted" style="margin:14px 0">${o.pay.includes('Bank') || o.pay.includes('Virtual') ? 'Nomor tujuan: <b>8808 ' + (1000000000 + (parseInt(o.code.slice(2, 6), 36) || 0) % 999999999) + '</b>' : 'Anda akan diarahkan ke aplikasi ' + o.pay + ' untuk konfirmasi.'}</p>`) + `<div class="box" style="background:var(--s2)"><small class="muted">Mode demo: pembayaran belum tersambung ke payment gateway. Pada produksi, status berubah otomatis lewat webhook dari Midtrans, Xendit, atau Tripay. Tombol ini hanya untuk menguji alur.</small><div class="two" style="margin-top:10px"><button class="btn" onclick="setst('${o.code}','Berhasil')">Simulasi: sudah bayar</button><button class="btn r" onclick="setst('${o.code}','Gagal')">Batalkan pesanan</button></div></div>` : `<p class="c" style="margin:14px 0">${o.status == 'Berhasil' ? 'Top up berhasil. Item sudah masuk ke akun game Anda.' : 'Pesanan gagal atau dibatalkan. Silakan buat pesanan baru.'}</p>`}
<a class="btn g c" style="display:block" href="#cek">Cek Transaksi</a></div></div>`}
function setst(c, s) { const o = ord(c); if (!o) return; o.status = s; save(); toast('Status pesanan: ' + s); route() }
function cek() { return `<div class="auth" style="max-width:620px"><h2>Cek Transaksi</h2><div class="search"><input id="kode" placeholder="Masukkan kode pesanan, contoh RSXXXX" onkeydown="if(event.key=='Enter')cari()"><button class="btn" onclick="cari()">Cari</button></div><div id="hasil"></div></div>` }
function cari() { const c = $('#kode').value.trim().toUpperCase(), o = ord(c); $('#hasil').innerHTML = o ? `<div class="box"><div style="display:flex;justify-content:space-between"><b>${o.code}</b>${badge(o.status)}</div><div class="row">Game<b>${o.game}</b></div><div class="row">Produk<b>${esc(o.label)}</b></div><div class="row">Total<b>${fmt(o.total)}</b></div><div class="row">Tanggal<b>${new Date(o.date).toLocaleString('id-ID')}</b></div>${o.status == 'Pending' ? `<a class="btn" href="#bayar-${o.code}">Lanjut bayar</a>` : ''}</div>` : '<p class="muted">Kode pesanan tidak ditemukan. Periksa lagi kode dari halaman pembayaran.</p>' }
function help() { return `<div class="auth" style="max-width:640px"><h2>Bantuan</h2>${[['Berapa lama proses top up?', 'Biasanya kurang dari 1 menit setelah pembayaran terkonfirmasi.'], ['Pesanan berstatus Pending?', 'Selesaikan pembayaran sebelum batas waktu. Pesanan yang tidak dibayar akan gagal.'], ['Salah memasukkan User ID?', 'Hubungi cs@kingemyu.id dengan kode pesanan Anda secepatnya.'], ['Metode apa yang tersedia?', 'QRIS, DANA, OVO, GoPay, ShopeePay, Transfer Bank, dan Virtual Account.']].map(a => `<div class="box"><h3>${a[0]}</h3><span class="muted">${a[1]}</span></div>`).join('')}</div>` }
function login(reg) { return `<div class="auth"><div class="box"><h2 style="margin-top:0">${reg ? 'Buat Akun' : 'Masuk'}</h2>${reg ? '<input id="nm" placeholder="Nama lengkap">' : ''}<input id="mail" type="email" placeholder="Email"><input id="pw" type="password" placeholder="Password (min. 6 karakter)" onkeydown="if(event.key=='Enter')auth(${reg})"><button class="btn" style="width:100%" onclick="auth(${reg})">${reg ? 'Daftar' : 'Masuk'}</button><p class="c muted" style="margin-top:12px">${reg ? 'Sudah punya akun? <a href="#login" style="color:var(--bl)">Masuk</a>' : 'Belum punya akun? <a href="#register" style="color:var(--bl)">Daftar</a><br><small>Demo admin: admin@kingemyu.id / admin123</small>'}</p></div></div>` }
function auth(reg) {
    const e = $('#mail').value.trim().toLowerCase(), p = $('#pw').value; if (!/^\S+@\S+\.\S+$/.test(e)) return toast('Email tidak valid'); if (p.length < 6) return toast('Password minimal 6 karakter');
    if (reg) { const n = $('#nm').value.trim(); if (!n) return toast('Isi nama lengkap'); if (S.users.some(u => u.email == e)) return toast('Email sudah terdaftar'); S.users.push({ name: n, email: e, pass: p, role: 'user', date: new Date().toISOString() }); S.session = e; save(); toast('Akun berhasil dibuat'); go('akun') }
    else { const u = S.users.find(u => u.email == e && u.pass == p); if (!u) return toast('Email atau password salah'); S.session = e; save(); toast('Selamat datang, ' + u.name); go(u.role == 'admin' ? 'admin' : 'akun') }
}
function logout() { S.session = null; save(); go('home'); toast('Anda telah keluar') }
function akun() {
    const u = me(); if (!u) return login(); const L = S.orders.filter(o => o.email == u.email);
    return `<h2>Halo, ${esc(u.name)}</h2><div class="stats"><div class="stat"><small>Total pesanan</small><b>${L.length}</b></div><div class="stat"><small>Total belanja</small><b>${fmt(L.filter(o => o.status == 'Berhasil').reduce((a, o) => a + o.total, 0))}</b></div><div class="stat"><small>Email</small><b style="font-size:14px">${esc(u.email)}</b></div></div><div class="box"><h3>Riwayat Pembelian</h3>${tbl(L, 0)}</div>`
}
function tbl(L, adm) { return L.length ? `<div class="scroll"><table><tr><th>Kode</th><th>Game</th><th>Produk</th><th>Total</th><th>Status</th>${adm ? '<th>Ubah</th>' : '<th></th>'}</tr>${L.map(o => `<tr><td>${o.code}</td><td>${o.game}</td><td>${esc(o.label)}</td><td>${fmt(o.total)}</td><td>${badge(o.status)}</td><td>${adm ? ['Pending', 'Berhasil', 'Gagal'].map(s => `<button class="btn g sm" onclick="setst('${o.code}','${s}')">${s}</button>`).join(' ') : o.status == 'Pending' ? `<a class="btn sm" href="#bayar-${o.code}">Bayar</a>` : ''}</td></tr>`).join('')}</table></div>` : '<p class="muted">Belum ada transaksi. Pilih game untuk mulai top up pertama.</p>' }
function admin() {
    const u = me(); if (!u || u.role != 'admin') return '<div class="auth c"><h2>Akses ditolak</h2><p class="muted">Masuk sebagai admin untuk membuka halaman ini.</p><a class="btn" href="#login">Login</a></div>';
    const ok = S.orders.filter(o => o.status == 'Berhasil'), T = ['stat', 'produk', 'cover', 'transaksi', 'user', 'banner'], N = ['Statistik', 'Produk', 'Cover Game', 'Transaksi', 'Pengguna', 'Banner']; let b = '';
    if (atab == 'stat') b = `<div class="stats"><div class="stat"><small>Total transaksi</small><b>${S.orders.length}</b></div><div class="stat"><small>Total pendapatan</small><b>${fmt(ok.reduce((a, o) => a + o.total, 0))}</b></div><div class="stat"><small>Pengguna</small><b>${S.users.filter(u => u.role != 'admin').length}</b></div><div class="stat"><small>Pending</small><b>${S.orders.filter(o => o.status == 'Pending').length}</b></div></div><div class="box"><h3>Transaksi Terbaru</h3>${tbl(S.orders.slice(0, 5), 0)}</div>`;
    if (atab == 'produk') b = G.map(g => `<div class="box"><h3>${g.n} <button class="btn sm" onclick="addP('${g.id}')">+ Tambah</button></h3><div class="scroll"><table>${(S.products[g.id] || []).map(p => `<tr><td>${esc(p.label)}</td><td>${fmt(p.price)}</td><td><button class="btn g sm" onclick="editP('${g.id}','${p.id}')">Edit</button> <button class="btn r sm" onclick="delP('${g.id}','${p.id}')">Hapus</button></td></tr>`).join('')}</table></div></div>`).join('');
    if (atab == 'transaksi') b = `<div class="box">${tbl(S.orders, 1)}</div>`;
    if (atab == 'user') b = `<div class="box scroll"><table><tr><th>Nama</th><th>Email</th><th>Peran</th><th>Daftar</th><th></th></tr>${S.users.map(x => `<tr><td>${esc(x.name)}</td><td>${esc(x.email)}</td><td>${x.role}</td><td>${new Date(x.date).toLocaleDateString('id-ID')}</td><td>${x.role == 'admin' ? '' : `<button class="btn r sm" onclick="delU('${x.email}')">Hapus</button>`}</td></tr>`).join('')}</table></div>`;
    if (atab == 'banner') b = `<div class="box"><h3>Banner Promosi <button class="btn sm" onclick="addB()">+ Tambah</button></h3>${S.banners.map((x, i) => `<div class="row"><span><b style="display:block">${esc(x.t)}</b>${esc(x.s)}</span><span><button class="btn g sm" onclick="editB(${i})">Edit</button> <button class="btn r sm" onclick="delB(${i})">Hapus</button></span></div>`).join('')}</div>`;
    if (atab == 'cover') b = `<p class="muted" style="margin-bottom:12px">Upload gambar cover tiap game (JPG/PNG, rasio mendekati persegi). Gunakan artwork resmi yang Anda punya izin pakainya.</p><div class="grid">${G.map(g => `<div class="card"><div class="cover" style="height:140px;${bgv(g)}"></div><div class="in"><b>${g.n}</b><label class="btn sm" style="width:100%;text-align:center">Upload gambar<input type="file" accept="image/*" hidden onchange="upCover('${g.id}',this)"></label><div class="two" style="margin-top:6px"><button class="btn g sm" onclick="urlCover('${g.id}')">Pakai URL</button><button class="btn r sm" onclick="resetCover('${g.id}')">Reset</button></div></div></div>`).join('')}</div>`;
    return `<h2>Admin Dashboard</h2><div class="chips">${T.map((t, i) => `<button class="chip ${atab == t ? 'on' : ''}" onclick="atab='${t}';route()">${N[i]}</button>`).join('')}</div>${b}`
}
function upCover(id, inp) { const f = inp.files[0]; if (!f) return; const r = new FileReader(); r.onload = () => { const im = new Image(); im.onload = () => { const w = 400, h = Math.round(im.height * w / im.width), c = document.createElement('canvas'); c.width = w; c.height = h; c.getContext('2d').drawImage(im, 0, 0, w, h); S.covers[id] = c.toDataURL('image/jpeg', .82); save(); toast('Cover diperbarui'); route() }; im.onerror = () => toast('File bukan gambar yang valid'); im.src = r.result }; r.readAsDataURL(f) }
function urlCover(id) { const u = prompt('URL gambar (https://...). Hanya tampil jika situs di-host di domain Anda sendiri.'); if (!u) return; if (!/^https:\/\//.test(u)) return toast('URL harus diawali https://'); S.covers[id] = u; save(); toast('Cover diperbarui'); route() }
function resetCover(id) { delete S.covers[id]; save(); toast('Cover dikembalikan'); route() }
function addP(g) { const l = prompt('Nama produk (contoh 100 Diamond)'); if (!l) return; const p = parseInt(prompt('Harga (angka, rupiah)')); if (!p || p < 0) return toast('Harga tidak valid'); S.products[g].push({ id: g + Date.now(), label: l, price: p }); save(); toast('Produk ditambahkan'); route() }
function editP(g, id) { const p = S.products[g].find(x => x.id == id), l = prompt('Nama produk', p.label); if (!l) return; const h = parseInt(prompt('Harga', p.price)); if (!h || h < 0) return toast('Harga tidak valid'); p.label = l; p.price = h; save(); toast('Produk diperbarui'); route() }
function delP(g, id) { if (!confirm('Hapus produk ini?')) return; S.products[g] = S.products[g].filter(x => x.id != id); save(); toast('Produk dihapus'); route() }
function delU(e) { if (!confirm('Hapus pengguna ini?')) return; S.users = S.users.filter(u => u.email != e); save(); toast('Pengguna dihapus'); route() }
function addB() { const t = prompt('Judul banner'); if (!t) return; S.banners.push({ t, s: prompt('Deskripsi') || '' }); save(); toast('Banner ditambahkan'); route() }
function editB(i) { const b = S.banners[i], t = prompt('Judul', b.t); if (!t) return; b.t = t; b.s = prompt('Deskripsi', b.s) || ''; save(); toast('Banner diperbarui'); route() }
function delB(i) { if (!confirm('Hapus banner ini?')) return; S.banners.splice(i, 1); save(); toast('Banner dihapus'); route() }
function route() {
    const h = location.hash.slice(1) || 'home', [r, ...x] = h.split('-'), a = x.join('-'); menu(); let v;
    if (r == 'home') v = home(); else if (r == 'games') v = games(); else if (r == 'game') v = topup(a); else if (r == 'bayar') v = bayar(a); else if (r == 'cek') v = cek(); else if (r == 'help') v = help(); else if (r == 'login') v = login(); else if (r == 'register') v = login(1); else if (r == 'akun') v = akun(); else if (r == 'admin') v = admin(); else v = home();
    $('#app').innerHTML = v
}
addEventListener('hashchange', () => { if (!location.hash.startsWith('#game')) sel = { pid: null, pay: null }; route(); scrollTo(0, 0) });
setInterval(() => { if ((location.hash.slice(1) || 'home') == 'home' && S.banners.length > 1 && !document.activeElement?.id) { bi++; route() } }, 6000);
route();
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
