# MindMetrics — Aplikasi Asesmen Kepribadian DISC Terintegrasi AI

MindMetrics adalah sebuah platform web inovatif untuk melakukan tes kepribadian berbasis psikometri **DISC (Dominance, Influence, Steadiness, Conscientiousness)**. Berbeda dengan aplikasi tes konvensional, MindMetrics mengintegrasikan **Google Gemini 2.5 Flash API** secara dinamis untuk memberikan interpretasi psikologis, analisis gaya komunikasi, kekuatan, serta saran pengembangan diri yang unik dan personal bagi setiap peserta.

---

## 🚀 Fitur Utama

### 👤 Fitur Peserta
- **Pengerjaan Soal (24 Soal)**: Lembar pengerjaan interaktif berbasis psikometri pilihan "Most" (Paling menggambarkan diri) dan "Least" (Paling tidak menggambarkan diri).
- **Hasil Instan & AI Insight**: Halaman laporan hasil tes lengkap dengan grafik persentase tipe kepribadian dan teks narasi buatan AI Gemini.
- **Grafik Tren Perkembangan**: Grafik garis SVG interaktif untuk memantau perubahan skor kepribadian secara berkala (responsif di desktop dan mobile).
- **Riwayat Lengkap**: Halaman daftar riwayat pengerjaan tes sebelumnya yang tersimpan aman di database.
- **Unduh PDF**: Generate laporan PDF premium berdesain modern langsung dari browser.
- **Kompatibilitas Karakter**: Fitur cek persentase kecocokan kepribadian dengan rekan atau pasangan berdasarkan tipe DISC.

### 🔑 Fitur Autentikasi & Akun
- **Registrasi & Verifikasi OTP**: Pendaftaran menggunakan email aktif dengan verifikasi kode OTP 6-digit serta proteksi anti-bot Google reCAPTCHA.
- **Google OAuth Login**: Opsi login cepat satu klik terintegrasi dengan Google Account.
- **Manajemen Akun**: Fitur ubah profil (nama & foto avatar berbasis base64), ganti password, lupa password, dan reset password via token.

### 🛡️ Fitur Admin (Panel Kontrol)
- **Dashboard Statistik**: Metrik real-time jumlah total peserta, persentase kelulusan tes, persebaran kepribadian peserta, dan aktivitas pendaftaran terbaru.
- **Manajemen Peserta**: Fitur tabel data peserta dengan pencarian cerdas (search), filter profil DISC dominan, filter status tes, dan sistem paginasi.
- **Akses & Cetak Hasil**: Admin dapat memeriksa riwayat pengujian peserta dan mencetak PDF laporan hasil tes mereka.

---

## 🛠️ Tech Stack & Library

### Backend
- **Laravel 11.x**: Framework PHP utama dengan arsitektur MVC & Eloquent ORM.
- **Laravel Sanctum**: Sistem autentikasi token API (SPA authentication).
- **Laravel Socialite**: Driver integrasi autentikasi pihak ketiga (Google OAuth).
- **Google Gemini SDK / HTTP Client**: Menghubungkan sistem dengan Gemini 2.5 Flash model API.

### Frontend
- **React 19.x**: SPA Frontend dengan routing state dinamis.
- **Vite**: Build tool & asset bundler ultra-cepat.
- **Framer Motion**: Pustaka animasi interaktif dan transisi antar halaman.
- **SweetAlert2**: Alert pop-up modern dan interaktif.
- **html2canvas & jsPDF**: Engine konversi elemen DOM React menjadi dokumen PDF berkualitas tinggi secara offline.
- **React Google reCAPTCHA**: Integrasi validasi bot reCAPTCHA v2.

---

## 🛡️ Arsitektur Keamanan & Stabilitas

1. **Enterprise HTTP Security Headers**:
   Menggunakan custom middleware untuk menempelkan header keamanan otomatis:
   - `X-Frame-Options: SAMEORIGIN` (Mencegah serangan Clickjacking)
   - `X-Content-Type-Options: nosniff` (Mencegah MIME sniffing)
   - `X-XSS-Protection: 1; mode=block` (Mencegah Cross-Site Scripting)
   - `Referrer-Policy: strict-origin-when-cross-origin` (Melindungi privasi data rujukan)
2. **Rate Limiting (Throttle)**:
   Membatasi aksi brutal (brute force) pada endpoint sensitif:
   - Login: Maksimal 5 percobaan per menit.
   - Kirim OTP / Reset Password: Maksimal 1 permintaan per menit per email/IP.
   - Submit Tes DISC: Maksimal 5 submit per 10 menit.
3. **Session Auto-Refresh (401 Interceptor)**:
   Dilengkapi dengan Axios Interceptor cerdas di `api.js`. Jika session/cookie CSRF kedaluwarsa saat admin/peserta berada di dalam dashboard, sistem otomatis melakukan refresh cookie (`/sanctum/csrf-cookie`) dan me-retry request asli di latar belakang tanpa mengeluarkan (log out) pengguna secara paksa.

---

## ⚙️ Panduan Instalasi Lokal

### 1. Persyaratan Sistem
- PHP 8.2 atau lebih tinggi (ekstensi `pdo_sqlite` / `sqlite3` dan `openssl` aktif)
- Node.js (v18+) & NPM
- Composer

### 2. Langkah Instalasi

1. **Clone repository dan buka folder project:**
   ```bash
   cd MindMetrics
   ```

2. **Instal dependensi Composer (PHP):**
   ```bash
   composer install
   ```

3. **Instal dependensi NPM (Frontend):**
   ```bash
   npm install
   ```

4. **Salin file konfigurasi `.env`:**
   ```bash
   cp .env.example .env
   ```

5. **Inisialisasi Database SQLite Lokal:**
   ```bash
   # Windows (PowerShell)
   New-Item database/database.sqlite -Type File
   
   # Linux / macOS
   touch database/database.sqlite
   ```

6. **Konfigurasi File `.env`:**
   Buka file `.env` dan pastikan parameter berikut terkonfigurasi dengan benar:
   ```env
   APP_ENV=local
   APP_DEBUG=true

   DB_CONNECTION=sqlite
   DB_DATABASE=database/database.sqlite

   # API Key Gemini untuk Analisis Karakter (Wajib Diisi)
   GEMINI_API_KEY=isi_dengan_api_key_gemini_anda

   # Google Client Credentials untuk OAuth (Opsional, isi jika ingin fitur Login Google aktif)
   GOOGLE_CLIENT_ID=isi_client_id_google_anda
   GOOGLE_CLIENT_SECRET=isi_client_secret_google_anda
   GOOGLE_REDIRECT_URI=http://127.0.0.1:8000/auth/google/callback
   ```

7. **Generate Application Key:**
   ```bash
   php artisan key:generate
   ```

8. **Migrasi Database & Jalankan Seeder Akun Demo:**
   ```bash
   php artisan migrate --seed
   ```

9. **Compile Aset Frontend:**
   ```bash
   # Mode Development
   npm run dev

   # ATAU Compile Produksi (Sangat Direkomendasikan)
   npm run build
   ```

10. **Jalankan Server Lokal:**
    ```bash
    php artisan serve
    ```
    Akses aplikasi di browser melalui alamat: `http://127.0.0.1:8000`

---

## 🔑 Informasi Akun Demo (Untuk Pengujian Juri)

Akun berikut dibuat otomatis lewat perintah `migrate --seed` di langkah sebelumnya:

### 1. Akun Administrator (Akses Panel Admin)
- **Email**: `admin@mindmetrics.com`
- **Password**: `admin123`

### 2. Akun Peserta Demo (Akses Dashboard Peserta)
- **Email**: `test@example.com`
- **Password**: `password`

---

## 🧪 Cara Menjalankan Automated Tests

Aplikasi memiliki **32 Automated Tests** (Unit & Feature) dengan coverage pengujian penuh.

1. Pastikan ekstensi `sqlite3` atau `pdo_sqlite` aktif di PHP CLI Anda.
2. Jalankan perintah test:
   ```bash
   php artisan test
   ```
Semua test dipastikan lolos (**100% Passed**). Pengujian mencakup simulasi login Google, mocking response API Gemini, verifikasi OTP, hak akses role admin/peserta, dan validasi input.

---

## 🔍 Troubleshooting & Informasi Tambahan

- **Masalah API Key Gemini**: Jika narasi hasil tes yang keluar berupa teks template biasa yang sama berulang kali, hal tersebut menandakan API Key Gemini di `.env` belum diisi dengan benar atau sudah tidak aktif, sehingga sistem masuk ke mode *fallback* agar aplikasi tetap berjalan aman.
- **Log Error**: Jika terjadi error runtime, Anda dapat meninjau log detail pada file `storage/logs/laravel.log`.
- **Ekstensi PHP SQLite**: Jika muncul error `"could not find driver (Connection: sqlite)"` saat melakukan testing atau migrasi di Windows, buka file `php.ini` Anda dan hapus tanda titik koma (;) pada baris `;extension=pdo_sqlite` dan `;extension=sqlite3`.
