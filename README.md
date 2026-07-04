# Sistem Jadwal Kuliah

Aplikasi React Native (Expo) untuk Tugas Praktikum Pemrograman Mobile —
topik **Handling Lists & Data Rendering**. Aplikasi menampilkan jadwal
perkuliahan menggunakan tiga teknik rendering list: `.map()`, `FlatList`,
dan `SectionList`, dengan seluruh data bersumber dari array statis
(hardcode) di dalam proyek.

## Fitur

| Halaman | Teknik | Deskripsi |
|---|---|---|
| **Ringkasan** | `.map()` | Ringkasan seluruh mata kuliah semester ini (nama, kode, SKS, dosen) |
| **Pertemuan** | `FlatList` | 20 pertemuan, lengkap dengan `keyExtractor`, `ItemSeparatorComponent`, `ListHeaderComponent`, `ListEmptyComponent` |
| **Jadwal** | `SectionList` | Jadwal dikelompokkan per hari, header seksi bergaya berbeda dari item |

## Yang Perlu Diinstal Sebelum Memulai

Pastikan sudah terpasang di komputer:

1. **Node.js** (versi LTS 20 ke atas) — cek dengan `node -v`
   Unduh di [nodejs.org](https://nodejs.org) jika belum ada.
2. **npm** — sudah otomatis terpasang bersama Node.js, cek dengan `npm -v`
3. **VS Code** — [code.visualstudio.com](https://code.visualstudio.com)
4. **Aplikasi Expo Go** di HP (Android: Play Store, iOS: App Store) —
   untuk menjalankan aplikasi langsung di HP tanpa emulator.
   Alternatifnya, bisa pakai Android Studio (emulator Android) atau
   Xcode (simulator iOS, khusus macOS), tapi Expo Go jauh lebih cepat
   untuk keperluan tugas seperti ini.

Tidak perlu menginstal Expo CLI atau React Native CLI secara global —
proyek ini sudah menyertakan semuanya lewat `npx` dan `package.json`.

## Cara Menjalankan

1. **Buka folder di VS Code**
   ```bash
   cd sistem-jadwal-kuliah
   code .
   ```

2. **Install semua dependency** (jalankan di terminal VS Code, `Ctrl+` `)
   ```bash
   npm install
   ```
   Proses ini mengunduh semua package yang tercantum di `package.json`
   (Expo SDK 57, React Navigation, dll). Tunggu sampai selesai.

3. **Jalankan development server**
   ```bash
   npx expo start
   ```

4. **Buka aplikasi:**
   - **Di HP:** scan QR code yang muncul di terminal menggunakan aplikasi **Expo Go**
     (pastikan HP dan komputer terhubung ke WiFi yang sama).
   - **Di emulator Android:** tekan `a` di terminal (perlu Android Studio + emulator sudah berjalan).
   - **Di simulator iOS:** tekan `i` di terminal (khusus macOS, perlu Xcode).
   - **Di browser:** tekan `w` di terminal.

## Struktur Proyek

```
sistem-jadwal-kuliah/
├── App.js                          # Entry point, membungkus navigasi
├── app.json                        # Konfigurasi Expo (nama, ikon, splash)
├── package.json                    # Daftar dependency
├── assets/                         # Ikon & splash screen aplikasi
└── src/
    ├── theme/
    │   └── colors.js                # Palet warna terpusat
    ├── data/
    │   └── scheduleData.js          # Seluruh data statis (hardcode)
    ├── navigation/
    │   └── TabNavigator.js          # Bottom tab navigator (3 halaman)
    └── screens/
        ├── RingkasanScreen.js       # Halaman A — .map()
        ├── DaftarPertemuanScreen.js # Halaman B — FlatList
        └── JadwalHariScreen.js      # Halaman C — SectionList
```

## Mengubah Data

Semua data jadwal ada di satu tempat: `src/data/scheduleData.js`.
Ubah isi array `mataKuliahList`, `pertemuanList`, atau `jadwalMingguan`
sesuai kebutuhan — seluruh halaman akan otomatis menyesuaikan karena
tidak ada data yang di-hardcode langsung di dalam komponen layar.

## Mengumpulkan Tugas (Link Repository GitHub)

```bash
git init
git add .
git commit -m "Sistem Jadwal Kuliah - Tugas Handling Lists & Data Rendering"
```

Lalu buat repository baru di GitHub (jangan centang "Add README"),
kemudian hubungkan dan push:

```bash
git branch -M main
git remote add origin https://github.com/USERNAME/sistem-jadwal-kuliah.git
git push -u origin main
```

Ganti `USERNAME` dan nama repository sesuai punya kamu. Link repository
itulah yang dikumpulkan sesuai ketentuan tugas.

## Troubleshooting

- **`npx expo start` gagal / error module not found** → pastikan `npm install`
  sudah selesai tanpa error, lalu coba lagi.
- **QR code tidak bisa di-scan** → pastikan HP dan laptop di jaringan WiFi
  yang sama, atau jalankan `npx expo start --tunnel` sebagai alternatif.
- **Metro bundler stuck / cache aneh** → jalankan `npx expo start --clear`.
