// src/data/scheduleData.js
// Seluruh data statis (hardcode) sesuai ketentuan tugas — tidak ada fetch/API.

export const mataKuliahList = [
  { id: 'MK001', nama: 'Pemrograman Mobile', kode: 'IF-401', sks: 3, dosen: 'Dr. Ahmad Fauzi, M.Kom.' },
  { id: 'MK002', nama: 'Basis Data Lanjut', kode: 'IF-312', sks: 3, dosen: 'Dr. Sari Dewi, M.T.' },
  { id: 'MK003', nama: 'Kecerdasan Buatan', kode: 'IF-405', sks: 3, dosen: 'Dr. Rizal Hakim, M.Kom.' },
  { id: 'MK004', nama: 'Jaringan Komputer', kode: 'IF-308', sks: 2, dosen: 'Dr. Putri Indah, M.T.' },
  { id: 'MK005', nama: 'Rekayasa Perangkat Lunak', kode: 'IF-402', sks: 3, dosen: 'Dr. Hendra Putra, M.Kom.' },
];

export const pertemuanList = [
  { id: 'PT001', matkul: 'Pemrograman Mobile', pertemuanKe: 1, topik: 'Pengenalan React Native & Expo', tanggal: '4 Sep 2025' },
  { id: 'PT002', matkul: 'Pemrograman Mobile', pertemuanKe: 2, topik: 'Komponen & Props', tanggal: '11 Sep 2025' },
  { id: 'PT003', matkul: 'Pemrograman Mobile', pertemuanKe: 3, topik: 'State & Lifecycle', tanggal: '18 Sep 2025' },
  { id: 'PT004', matkul: 'Pemrograman Mobile', pertemuanKe: 4, topik: 'Handling Lists & Data Rendering', tanggal: '25 Sep 2025' },
  { id: 'PT005', matkul: 'Basis Data Lanjut', pertemuanKe: 1, topik: 'Review SQL Dasar', tanggal: '5 Sep 2025' },
  { id: 'PT006', matkul: 'Basis Data Lanjut', pertemuanKe: 2, topik: 'Normalisasi Basis Data', tanggal: '12 Sep 2025' },
  { id: 'PT007', matkul: 'Basis Data Lanjut', pertemuanKe: 3, topik: 'Transaksi & Concurrency Control', tanggal: '19 Sep 2025' },
  { id: 'PT008', matkul: 'Basis Data Lanjut', pertemuanKe: 4, topik: 'Query Optimization', tanggal: '26 Sep 2025' },
  { id: 'PT009', matkul: 'Kecerdasan Buatan', pertemuanKe: 1, topik: 'Intro AI & Machine Learning', tanggal: '6 Sep 2025' },
  { id: 'PT010', matkul: 'Kecerdasan Buatan', pertemuanKe: 2, topik: 'Algoritma Pencarian & Heuristik', tanggal: '13 Sep 2025' },
  { id: 'PT011', matkul: 'Kecerdasan Buatan', pertemuanKe: 3, topik: 'Supervised Learning', tanggal: '20 Sep 2025' },
  { id: 'PT012', matkul: 'Kecerdasan Buatan', pertemuanKe: 4, topik: 'Neural Network Dasar', tanggal: '27 Sep 2025' },
  { id: 'PT013', matkul: 'Jaringan Komputer', pertemuanKe: 1, topik: 'Konsep Dasar Jaringan & OSI Layer', tanggal: '5 Sep 2025' },
  { id: 'PT014', matkul: 'Jaringan Komputer', pertemuanKe: 2, topik: 'Protokol TCP/IP', tanggal: '12 Sep 2025' },
  { id: 'PT015', matkul: 'Jaringan Komputer', pertemuanKe: 3, topik: 'Routing & Switching', tanggal: '19 Sep 2025' },
  { id: 'PT016', matkul: 'Jaringan Komputer', pertemuanKe: 4, topik: 'Keamanan Jaringan', tanggal: '26 Sep 2025' },
  { id: 'PT017', matkul: 'Rekayasa Perangkat Lunak', pertemuanKe: 1, topik: 'Model Proses Perangkat Lunak', tanggal: '7 Sep 2025' },
  { id: 'PT018', matkul: 'Rekayasa Perangkat Lunak', pertemuanKe: 2, topik: 'Requirement Engineering', tanggal: '14 Sep 2025' },
  { id: 'PT019', matkul: 'Rekayasa Perangkat Lunak', pertemuanKe: 3, topik: 'Perancangan Sistem & UML', tanggal: '21 Sep 2025' },
  { id: 'PT020', matkul: 'Rekayasa Perangkat Lunak', pertemuanKe: 4, topik: 'Software Testing', tanggal: '28 Sep 2025' },
];

export const jadwalMingguan = [
  {
    hari: 'Senin',
    data: [
      { id: 'JD001', matkul: 'Pemrograman Mobile', ruangan: 'Ruang A201', jamMulai: '08.00', jamSelesai: '10.30' },
      { id: 'JD002', matkul: 'Kecerdasan Buatan', ruangan: 'Ruang B102', jamMulai: '13.00', jamSelesai: '15.30' },
    ],
  },
  {
    hari: 'Selasa',
    data: [
      { id: 'JD003', matkul: 'Basis Data Lanjut', ruangan: 'Ruang C301', jamMulai: '09.00', jamSelesai: '11.30' },
      { id: 'JD004', matkul: 'Jaringan Komputer', ruangan: 'Lab Jaringan', jamMulai: '13.00', jamSelesai: '14.40' },
    ],
  },
  {
    hari: 'Rabu',
    data: [
      { id: 'JD005', matkul: 'Rekayasa Perangkat Lunak', ruangan: 'Ruang A301', jamMulai: '10.00', jamSelesai: '12.30' },
    ],
  },
];
