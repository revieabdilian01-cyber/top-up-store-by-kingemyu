// Daftar kode promo statis dan aturan validasinya
const PROMO_CODES = [
  {
    code: 'FIRST15',
    type: 'percent',
    value: 15,
    maxDiscount: 25000,
    minSpend: 0,
    firstOrderOnly: true,
    weekendOnly: false,
    expiresAt: '2027-12-31',
    desc: 'Diskon 15% pembelian pertama (maks. Rp25.000)'
  },
  {
    code: 'HEMAT5K',
    type: 'flat',
    value: 5000,
    minSpend: 20000,
    firstOrderOnly: false,
    weekendOnly: false,
    expiresAt: '2027-12-31',
    desc: 'Potongan Rp5.000 (min. belanja Rp20.000)'
  },
  {
    code: 'AKHIRPEKAN',
    type: 'bonus',
    value: 10,
    maxDiscount: 15000,
    minSpend: 0,
    firstOrderOnly: false,
    weekendOnly: true,
    expiresAt: '2027-12-31',
    desc: 'Diskon & bonus akhir pekan 10% (khusus Sabtu & Minggu)'
  },
  {
    code: 'PROMOLAMA',
    type: 'flat',
    value: 10000,
    minSpend: 0,
    firstOrderOnly: false,
    weekendOnly: false,
    expiresAt: '2025-12-31',
    desc: 'Contoh kode promo yang sudah kedaluwarsa'
  }
];
