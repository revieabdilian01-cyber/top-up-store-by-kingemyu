// Data katalog game, kebutuhan server, dan daftar nominal top up
const GAMES_DATA = [
  {
    id: 'ml',
    name: 'Mobile Legends',
    category: 'MOBA',
    currency: 'Diamond',
    cover: 'images/ml.jpg',
    needsServer: true,
    serverPlaceholder: 'Server ID (4-5 digit)',
    nominals: [
      { id: 'ml-5', label: '5 Diamond', price: 1500 },
      { id: 'ml-12', label: '12 Diamond', price: 3500 },
      { id: 'ml-28', label: '28 Diamond', price: 8000 },
      { id: 'ml-59', label: '59 Diamond', price: 16000 },
      { id: 'ml-86', label: '86 Diamond', price: 20000 },
      { id: 'ml-172', label: '172 Diamond', price: 40000 },
      { id: 'ml-344', label: '344 Diamond', price: 80000 },
      { id: 'ml-706', label: '706 Diamond', price: 160000 }
    ]
  },
  {
    id: 'ff',
    name: 'Free Fire',
    category: 'Battle Royale',
    currency: 'Diamond',
    cover: 'images/ff.jpg',
    needsServer: false,
    nominals: [
      { id: 'ff-5', label: '5 Diamond', price: 1000 },
      { id: 'ff-12', label: '12 Diamond', price: 2000 },
      { id: 'ff-50', label: '50 Diamond', price: 7500 },
      { id: 'ff-70', label: '70 Diamond', price: 10000 },
      { id: 'ff-140', label: '140 Diamond', price: 20000 },
      { id: 'ff-355', label: '355 Diamond', price: 48000 },
      { id: 'ff-720', label: '720 Diamond', price: 95000 },
      { id: 'ff-1450', label: '1450 Diamond', price: 190000 }
    ]
  },
  {
    id: 'pubg',
    name: 'PUBG Mobile',
    category: 'Battle Royale',
    currency: 'UC',
    cover: 'images/pubg.jpg',
    needsServer: false,
    nominals: [
      { id: 'pubg-30', label: '30 UC', price: 7000 },
      { id: 'pubg-60', label: '60 UC', price: 14000 },
      { id: 'pubg-325', label: '325 UC', price: 70000 },
      { id: 'pubg-660', label: '660 UC', price: 140000 },
      { id: 'pubg-1800', label: '1800 UC', price: 350000 },
      { id: 'pubg-3850', label: '3850 UC', price: 700000 }
    ]
  },
  {
    id: 'gi',
    name: 'Genshin Impact',
    category: 'RPG',
    currency: 'Genesis Crystal',
    cover: 'images/gi.jpg',
    needsServer: true,
    serverPlaceholder: 'Server (contoh: Asia / America)',
    nominals: [
      { id: 'gi-60', label: '60 Genesis Crystal', price: 15000 },
      { id: 'gi-300', label: '300 Genesis Crystal', price: 75000 },
      { id: 'gi-980', label: '980 Genesis Crystal', price: 230000 },
      { id: 'gi-1980', label: '1980 Genesis Crystal', price: 450000 },
      { id: 'gi-3280', label: '3280 Genesis Crystal', price: 750000 },
      { id: 'gi-6480', label: '6480 Genesis Crystal', price: 1490000 }
    ]
  },
  {
    id: 'hsr',
    name: 'Honkai Star Rail',
    category: 'RPG',
    currency: 'Oneiric Shard',
    cover: 'images/hsr.jpg',
    needsServer: true,
    serverPlaceholder: 'Server (contoh: Asia / America)',
    nominals: [
      { id: 'hsr-60', label: '60 Oneiric Shard', price: 15000 },
      { id: 'hsr-300', label: '300 Oneiric Shard', price: 75000 },
      { id: 'hsr-980', label: '980 Oneiric Shard', price: 230000 },
      { id: 'hsr-1980', label: '1980 Oneiric Shard', price: 450000 },
      { id: 'hsr-3280', label: '3280 Oneiric Shard', price: 750000 },
      { id: 'hsr-6480', label: '6480 Oneiric Shard', price: 1490000 }
    ]
  },
  {
    id: 'val',
    name: 'Valorant',
    category: 'FPS',
    currency: 'VP',
    cover: 'images/val.jpg',
    needsServer: false,
    nominals: [
      { id: 'val-125', label: '125 VP', price: 15000 },
      { id: 'val-420', label: '420 VP', price: 48000 },
      { id: 'val-700', label: '700 VP', price: 78000 },
      { id: 'val-1375', label: '1375 VP', price: 145000 },
      { id: 'val-2400', label: '2400 VP', price: 245000 },
      { id: 'val-4000', label: '4000 VP', price: 395000 }
    ]
  },
  {
    id: 'rbx',
    name: 'Roblox',
    category: 'Sandbox',
    currency: 'Robux',
    cover: 'images/rbx.jpg',
    needsServer: false,
    nominals: [
      { id: 'rbx-80', label: '80 Robux', price: 15000 },
      { id: 'rbx-400', label: '400 Robux', price: 72000 },
      { id: 'rbx-800', label: '800 Robux', price: 142000 },
      { id: 'rbx-1700', label: '1700 Robux', price: 290000 },
      { id: 'rbx-4500', label: '4500 Robux', price: 720000 }
    ]
  },
  {
    id: 'codm',
    name: 'Call of Duty Mobile',
    category: 'FPS',
    currency: 'CP',
    cover: 'images/codm.jpg',
    needsServer: false,
    nominals: [
      { id: 'codm-31', label: '31 CP', price: 5000 },
      { id: 'codm-63', label: '63 CP', price: 10000 },
      { id: 'codm-128', label: '128 CP', price: 20000 },
      { id: 'codm-321', label: '321 CP', price: 48000 },
      { id: 'codm-645', label: '645 CP', price: 95000 },
      { id: 'codm-1373', label: '1373 CP', price: 195000 }
    ]
  },
  {
    id: 'hok',
    name: 'Honor of Kings',
    category: 'MOBA',
    currency: 'Token',
    cover: 'images/hok.jpg',
    needsServer: false,
    nominals: [
      { id: 'hok-16', label: '16 Token', price: 3500 },
      { id: 'hok-80', label: '80 Token', price: 15000 },
      { id: 'hok-240', label: '240 Token', price: 45000 },
      { id: 'hok-400', label: '400 Token', price: 75000 },
      { id: 'hok-800', label: '800 Token', price: 148000 },
      { id: 'hok-2400', label: '2400 Token', price: 435000 }
    ]
  },
  {
    id: 'wr',
    name: 'LoL: Wild Rift',
    category: 'MOBA',
    currency: 'Wild Core',
    cover: 'images/wr.jpg',
    needsServer: false,
    nominals: [
      { id: 'wr-105', label: '105 Wild Core', price: 15000 },
      { id: 'wr-325', label: '325 Wild Core', price: 45000 },
      { id: 'wr-575', label: '575 Wild Core', price: 78000 },
      { id: 'wr-1150', label: '1150 Wild Core', price: 149000 },
      { id: 'wr-2400', label: '2400 Wild Core', price: 299000 }
    ]
  }
];

// Daftar metode pembayaran dan biaya admin (rate < 1 = persentase, >= 1 = nominal tetap)
const PAYMENT_METHODS = [
  { name: 'QRIS', fee: 0, desc: 'Tanpa biaya' },
  { name: 'DANA', fee: 0.01, desc: 'Biaya 1%' },
  { name: 'OVO', fee: 0.01, desc: 'Biaya 1%' },
  { name: 'GoPay', fee: 0.01, desc: 'Biaya 1%' },
  { name: 'Transfer Bank', fee: 2500, desc: 'Biaya Rp2.500' }
];
