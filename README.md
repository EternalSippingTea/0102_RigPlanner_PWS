# 0102_RigPlanner_PWS

Backend REST API untuk aplikasi Android **RigPlanner**, aplikasi perencanaan konfigurasi PC gaming. Backend menangani autentikasi, pengelolaan data, perhitungan biaya, dan pemeriksaan kompatibilitas komponen.

**Farhan Rasyid Mustaqim - 20240140102**

- API online: https://rig-planner-pws.vercel.app
- Swagger UI: https://rig-planner-pws.vercel.app/api-docs

## Teknologi

| Bagian | Teknologi |
|---|---|
| Server | Node.js, Express 5 |
| Database | PostgreSQL, Sequelize 6 (driver `pg`) |
| Autentikasi | JWT (`jsonwebtoken`), `bcrypt` |
| Pengujian | Test runner bawaan Node.js |
| Dokumentasi API | OpenAPI 3, Swagger UI |
| Deployment | Vercel, PostgreSQL dari Supabase |

## Status fitur

| Fitur | Status |
|---|---|
| Autentikasi dan Otorisasi | Sudah dibuat |
| Katalog Komponen Hardware (CRUDS) | Sudah dibuat |
| Konfigurasi PC (CRUDS) | Sudah dibuat |
| Pemilihan Komponen pada Konfigurasi (CRUDS) | Sudah dibuat |
| Pemeriksaan Kompatibilitas dan Estimasi Biaya | Sudah dibuat, 13 unit test lulus |
| Wishlist Komponen (CRUDS) | Sudah dibuat |
| Catatan Upgrade Konfigurasi (CRUDS) | Sudah dibuat |
| Validasi input | Sudah dibuat, 8 unit test lulus |
| Dokumentasi Swagger | Sudah dibuat, semua endpoint, 2 unit test lulus |
| Konfigurasi deployment Vercel | Sudah dibuat |

## Progres mingguan

### Minggu 1 (24-27 Desember 2026): 54 commit

**Kamis, 24 Desember 2026** (31 commit)

| Progres | Commit |
|---|---|
| Setup proyek (`package.json`, `.sequelizerc`) | [`0dafbc1`](https://github.com/EternalSippingTea/0102_RigPlanner_PWS/commit/0dafbc1), [`03fa864`](https://github.com/EternalSippingTea/0102_RigPlanner_PWS/commit/03fa864) |
| Server Express dan endpoint `/health` | [`041cbd6`](https://github.com/EternalSippingTea/0102_RigPlanner_PWS/commit/041cbd6) |
| Konfigurasi dan koneksi database | [`4aae200`](https://github.com/EternalSippingTea/0102_RigPlanner_PWS/commit/4aae200), [`c88962b`](https://github.com/EternalSippingTea/0102_RigPlanner_PWS/commit/c88962b) |
| 6 model Sequelize beserta relasinya | [`f5e10fa`](https://github.com/EternalSippingTea/0102_RigPlanner_PWS/commit/f5e10fa), [`db54bc1`](https://github.com/EternalSippingTea/0102_RigPlanner_PWS/commit/db54bc1), [`cdbbb23`](https://github.com/EternalSippingTea/0102_RigPlanner_PWS/commit/cdbbb23), [`f87dfd9`](https://github.com/EternalSippingTea/0102_RigPlanner_PWS/commit/f87dfd9), [`1ed1778`](https://github.com/EternalSippingTea/0102_RigPlanner_PWS/commit/1ed1778), [`cb502a9`](https://github.com/EternalSippingTea/0102_RigPlanner_PWS/commit/cb502a9), [`e827cf1`](https://github.com/EternalSippingTea/0102_RigPlanner_PWS/commit/e827cf1) |
| Penanganan galat (`AppError`, `errorHandler`) | [`7da5b60`](https://github.com/EternalSippingTea/0102_RigPlanner_PWS/commit/7da5b60), [`043a961`](https://github.com/EternalSippingTea/0102_RigPlanner_PWS/commit/043a961) |
| Validasi input: autentikasi, komponen, konfigurasi, item, wishlist, catatan | [`24a5c36`](https://github.com/EternalSippingTea/0102_RigPlanner_PWS/commit/24a5c36), [`f3ee534`](https://github.com/EternalSippingTea/0102_RigPlanner_PWS/commit/f3ee534), [`52f2e2d`](https://github.com/EternalSippingTea/0102_RigPlanner_PWS/commit/52f2e2d), [`edabec6`](https://github.com/EternalSippingTea/0102_RigPlanner_PWS/commit/edabec6), [`daeed44`](https://github.com/EternalSippingTea/0102_RigPlanner_PWS/commit/daeed44), [`82bca00`](https://github.com/EternalSippingTea/0102_RigPlanner_PWS/commit/82bca00), [`d1c4ee5`](https://github.com/EternalSippingTea/0102_RigPlanner_PWS/commit/d1c4ee5) |
| Perhitungan biaya dan kompatibilitas, beserta unit test | [`e5c230e`](https://github.com/EternalSippingTea/0102_RigPlanner_PWS/commit/e5c230e), [`a8ee4da`](https://github.com/EternalSippingTea/0102_RigPlanner_PWS/commit/a8ee4da) |
| Service: autentikasi, komponen, konfigurasi, wishlist, catatan, item | [`b7bf092`](https://github.com/EternalSippingTea/0102_RigPlanner_PWS/commit/b7bf092), [`303b4b1`](https://github.com/EternalSippingTea/0102_RigPlanner_PWS/commit/303b4b1), [`50b3230`](https://github.com/EternalSippingTea/0102_RigPlanner_PWS/commit/50b3230), [`c6da8e1`](https://github.com/EternalSippingTea/0102_RigPlanner_PWS/commit/c6da8e1), [`8b790b7`](https://github.com/EternalSippingTea/0102_RigPlanner_PWS/commit/8b790b7), [`878a918`](https://github.com/EternalSippingTea/0102_RigPlanner_PWS/commit/878a918) |
| Middleware JWT dan controller autentikasi | [`6c34df6`](https://github.com/EternalSippingTea/0102_RigPlanner_PWS/commit/6c34df6), [`f54f7bb`](https://github.com/EternalSippingTea/0102_RigPlanner_PWS/commit/f54f7bb) |

**Jumat, 25 Desember 2026** (7 commit)

| Progres | Commit |
|---|---|
| Controller: konfigurasi, komponen, item, catatan, wishlist | [`ba2d4e1`](https://github.com/EternalSippingTea/0102_RigPlanner_PWS/commit/ba2d4e1), [`af15f41`](https://github.com/EternalSippingTea/0102_RigPlanner_PWS/commit/af15f41), [`68b3f5b`](https://github.com/EternalSippingTea/0102_RigPlanner_PWS/commit/68b3f5b), [`9b1576d`](https://github.com/EternalSippingTea/0102_RigPlanner_PWS/commit/9b1576d), [`a3dac87`](https://github.com/EternalSippingTea/0102_RigPlanner_PWS/commit/a3dac87) |
| Route API untuk semua fitur | [`c2e05c7`](https://github.com/EternalSippingTea/0102_RigPlanner_PWS/commit/c2e05c7) |
| Seeder komponen bawaan | [`e589a3d`](https://github.com/EternalSippingTea/0102_RigPlanner_PWS/commit/e589a3d) |

**Minggu, 27 Desember 2026** (16 commit)

| Progres | Commit |
|---|---|
| Koneksi database untuk Vercel: `POSTGRES_URL`, SSL, dan tabel online tidak diubah otomatis | [`a882691`](https://github.com/EternalSippingTea/0102_RigPlanner_PWS/commit/a882691), [`27efc8e`](https://github.com/EternalSippingTea/0102_RigPlanner_PWS/commit/27efc8e), [`dfa3f15`](https://github.com/EternalSippingTea/0102_RigPlanner_PWS/commit/dfa3f15), [`e2187de`](https://github.com/EternalSippingTea/0102_RigPlanner_PWS/commit/e2187de) |
| Validasi input yang salah: angka terlalu besar, tipe data salah, teks terlalu panjang, ID dan query tidak valid | [`3b1b143`](https://github.com/EternalSippingTea/0102_RigPlanner_PWS/commit/3b1b143), [`41b2fd6`](https://github.com/EternalSippingTea/0102_RigPlanner_PWS/commit/41b2fd6), [`6bdb784`](https://github.com/EternalSippingTea/0102_RigPlanner_PWS/commit/6bdb784), [`fe92335`](https://github.com/EternalSippingTea/0102_RigPlanner_PWS/commit/fe92335) |
| Perbaikan pencarian dan cek nama duplikat untuk karakter `%` dan `_` | [`6c5f1b7`](https://github.com/EternalSippingTea/0102_RigPlanner_PWS/commit/6c5f1b7), [`5aaf605`](https://github.com/EternalSippingTea/0102_RigPlanner_PWS/commit/5aaf605), [`6c93320`](https://github.com/EternalSippingTea/0102_RigPlanner_PWS/commit/6c93320), [`7c783bb`](https://github.com/EternalSippingTea/0102_RigPlanner_PWS/commit/7c783bb), [`fb9a4be`](https://github.com/EternalSippingTea/0102_RigPlanner_PWS/commit/fb9a4be) |
| Socket dibandingkan tanpa membedakan spasi dan huruf besar-kecil | [`7fe7302`](https://github.com/EternalSippingTea/0102_RigPlanner_PWS/commit/7fe7302) |
| Penanganan galat 4xx dan fungsi pengolah teks (`utils/text.js`) | [`da951e1`](https://github.com/EternalSippingTea/0102_RigPlanner_PWS/commit/da951e1) |
| Unit test validasi input | [`db9f756`](https://github.com/EternalSippingTea/0102_RigPlanner_PWS/commit/db9f756) |

## Cara menjalankan

Kebutuhan: Node.js, npm, dan PostgreSQL yang sudah berjalan.

1. Install dependency:
   ```
   npm install
   ```
2. Salin `.env.example` menjadi `.env`, lalu isi `DB_PASS`, `JWT_SECRET`, dan `JWT_REFRESH_SECRET`. Kedua secret harus berbeda.
3. Buat database di PostgreSQL (sekali saja):
   ```sql
   CREATE DATABASE rigplanner;
   ```
4. Jalankan server. Tabel dibuat otomatis oleh `sequelize.sync`:
   ```
   npm run dev
   ```
5. Isi komponen bawaan dari terminal lain, setelah tabel dibuat:
   ```
   npm run seed
   ```
   Jalankan **sekali saja**, karena menjalankannya lagi akan menggandakan komponen bawaan.
6. Cek server di `http://localhost:3000/health`. Respons yang benar berisi `"status": "UP"`.
7. Buka dokumentasi Swagger di `http://localhost:3000/api-docs`.

### Perintah npm

| Perintah | Fungsi |
|---|---|
| `npm start` | Menjalankan server |
| `npm run dev` | Menjalankan server dengan restart otomatis (nodemon) |
| `npm test` | Menguji perhitungan biaya, kompatibilitas, validasi input, dan kelengkapan Swagger, tanpa database |
| `npm run seed` | Mengisi komponen bawaan |
| `npm run seed:undo` | Menghapus komponen bawaan (gagal jika masih dipakai konfigurasi atau wishlist) |

### Variabel `.env`

| Variabel | Keterangan |
|---|---|
| `PORT` | Port server, default `3000` |
| `DB_HOST`, `DB_PORT`, `DB_DATABASE`, `DB_USER`, `DB_PASS`, `DB_DIALECT` | Koneksi PostgreSQL |
| `JWT_SECRET`, `JWT_REFRESH_SECRET` | Kunci Access Token dan Refresh Token |
| `JWT_EXPIRES_IN` | Masa berlaku Access Token, default `15m` |
| `JWT_REFRESH_EXPIRES_IN` | Masa berlaku Refresh Token, default `7d` |
| `POSTGRES_URL` | Hanya untuk Vercel, menggantikan semua variabel `DB_` |

### Menghubungkan aplikasi Android

| Cara | Base URL |
|---|---|
| Emulator Android Studio | `http://10.0.2.2:3000/api/v1/` |
| HP di Wi-Fi yang sama | `http://<IP laptop>:3000/api/v1/`, misalnya `http://192.168.1.10:3000/api/v1/` |
| Emulator atau HP lewat USB, setelah `adb reverse tcp:3000 tcp:3000` | `http://localhost:3000/api/v1/` |

## Deploy ke Vercel

Vercel tidak dapat mengakses PostgreSQL di laptop, jadi versi online memakai database Supabase. Data lokal dan data online terpisah.

1. Push project ke GitHub, termasuk `vercel.json`.
2. Di Vercel, buka **Storage > Create Database > Supabase**, pilih region Singapore, lalu salin `POSTGRES_URL` dari **Show secret**.
3. Buat project baru di Vercel dan import repositori ini.
4. Isi Environment Variables, lalu klik **Deploy**:

   | Variabel | Nilai |
   |---|---|
   | `POSTGRES_URL` | Dari Supabase |
   | `JWT_SECRET`, `JWT_REFRESH_SECRET` | Dua teks acak yang berbeda |
   | `JWT_EXPIRES_IN` | `15m` |
   | `JWT_REFRESH_EXPIRES_IN` | `7d` |

5. Kirim satu request, misalnya `POST https://rig-planner-pws.vercel.app/api/v1/auth/register`. Tabel dibuat otomatis pada request pertama.
6. Isi komponen bawaan **sekali saja** dari laptop (PowerShell), lalu tutup terminal tersebut agar perintah berikutnya kembali memakai database lokal:
   ```powershell
   $env:NODE_ENV="production"; $env:POSTGRES_URL="<POSTGRES_URL dari Supabase>"
   npm run seed
   ```
7. Buka `https://rig-planner-pws.vercel.app/api-docs`, login, lalu coba `GET /components`.

Di production, `sequelize.sync` hanya membuat tabel yang belum ada. Perubahan kolom pada model tidak diterapkan otomatis ke tabel online.

## Struktur folder

```
index.js        → aplikasi Express, /health, /api-docs, /api/v1
vercel.json     → region Vercel (Singapore)
config/         → koneksi database (lokal dan production)
models/         → 6 tabel (users, components, pc_builds, build_items, wishlist_items, build_notes)
routes/api.js   → daftar endpoint
routes/docs.js  → halaman Swagger UI
docs/           → dokumen OpenAPI untuk Swagger
middleware/     → cek JWT, penanganan galat
controller/     → menerima request, mengirim response
validations/    → aturan validasi input (pesan per kolom)
services/       → logika bisnis + query database
seeders/        → data komponen bawaan
tests/          → uji perhitungan biaya, kompatibilitas, validasi input, dan Swagger
utils/          → kelas AppError dan pengolah teks (socket, kata kunci pencarian)
```

Alur: **route → controller → validation → service → model**.

## Dokumentasi API

Dokumentasi interaktif (Swagger UI) tersedia di `/api-docs`, dan dokumen OpenAPI di `/api-docs.json`. Untuk mencoba endpoint yang membutuhkan token:

1. Jalankan `POST /auth/register`, lalu `POST /auth/login`.
2. Salin `accessToken` dari response login.
3. Klik **Authorize**, tempel token, lalu coba endpoint lainnya.

Tampilan Swagger UI dimuat dari CDN, jadi membutuhkan koneksi internet.

Semua endpoint memakai awalan `/api/v1`. Selain register, login, dan refresh, setiap request wajib menyertakan header:

```
Authorization: Bearer <access token>
```

### Autentikasi

| Metode | Endpoint | Body | Keterangan |
|---|---|---|---|
| POST | `/auth/register` | `name`, `email`, `password`, `confirmPassword` | Tanpa token |
| POST | `/auth/login` | `email`, `password` | Tanpa token |
| POST | `/auth/refresh` | `refreshToken` | Tanpa token. Mengembalikan pasangan token baru |
| POST | `/auth/logout` | - | Mencabut Refresh Token |
| GET | `/auth/me` | - | Profil pengguna |

Satu pengguna hanya memiliki satu sesi aktif. Login di perangkat lain membuat Refresh Token sebelumnya tidak berlaku.

### Komponen

| Metode | Endpoint | Parameter / Body |
|---|---|---|
| GET | `/components` | `q`, `category`, `type` (`all`, `builtin`, `custom`), `sort` (`price_asc`, `price_desc`), `page` |
| GET | `/components/:id` | - |
| POST | `/components` | `category`, `name`, `brand`, `price`, `description` (opsional), `specs` |
| PUT | `/components/:id` | Sama dengan POST |
| DELETE | `/components/:id` | - |

Daftar komponen berisi 20 item per halaman. Komponen bawaan hanya dapat dibaca. Komponen kustom hanya dapat diakses pembuatnya, dan tidak dapat dihapus selama masih dipakai pada konfigurasi atau wishlist.

Isi `specs` untuk tiap kategori:

| `category` | Field wajib |
|---|---|
| `CPU` | `socket`, `tdp_watt` |
| `Motherboard` | `socket`, `ram_type` (`DDR4`, `DDR5`), `form_factor` (`ATX`, `mATX`, `ITX`) |
| `RAM` | `ram_type` (`DDR4`, `DDR5`), `capacity_gb` |
| `GPU` | `tdp_watt`, `length_mm` |
| `Storage` | `storage_type` (`SSD`, `HDD`), `capacity_gb` |
| `PSU` | `wattage` |
| `Case` | `max_gpu_length_mm` |
| `CPU Cooler` | Tidak ada |

### Konfigurasi PC

| Metode | Endpoint | Parameter / Body |
|---|---|---|
| GET | `/builds` | `q`, `purpose` |
| GET | `/builds/:id` | - (berisi info, komponen terpasang, ringkasan, dan catatan) |
| GET | `/builds/:id/summary` | - (biaya dan hasil aturan K-01 sampai K-04) |
| POST | `/builds` | `name`, `purpose`, `budget`, `description` (opsional) |
| PUT | `/builds/:id` | Sama dengan POST |
| DELETE | `/builds/:id` | - (komponen terpasang dan catatan ikut terhapus) |

Nilai `purpose`: `GAMING_KOMPETITIF`, `GAMING_AAA`, `GAMING_STREAMING`, `LAINNYA`.

### Item konfigurasi

| Metode | Endpoint | Parameter / Body |
|---|---|---|
| GET | `/builds/:id/items` | `q`, `category` |
| POST | `/builds/:id/items` | `component_id`, `quantity` (default 1) |
| PUT | `/builds/:id/items/:itemId` | `component_id` dan/atau `quantity` |
| DELETE | `/builds/:id/items/:itemId` | - |

Satu kategori hanya boleh berisi satu komponen. `quantity` bernilai 1-4 untuk RAM dan Storage, dan harus 1 untuk kategori lain. Jika kategori sudah terisi, respons `409 CATEGORY_FILLED` memuat `errors.existing_item_id` untuk dipakai saat mengganti komponen.

### Wishlist

| Metode | Endpoint | Parameter / Body |
|---|---|---|
| GET | `/wishlist` | `q`, `category`, `priority` |
| GET | `/wishlist/:id` | - |
| POST | `/wishlist` | `component_id`, `target_price`, `priority`, `notes` (opsional) |
| PUT | `/wishlist/:id` | `target_price`, `priority`, `notes` (opsional) |
| DELETE | `/wishlist/:id` | - |

`below_target` bernilai `true` jika harga katalog kurang dari atau sama dengan target harga.

### Catatan upgrade

| Metode | Endpoint | Parameter / Body |
|---|---|---|
| GET | `/notes` | `q`, `status` (`done`, `undone`), `priority`, `build_id` |
| GET | `/notes/:id` | - |
| POST | `/notes` | `build_id`, `title`, `content` (opsional), `priority` |
| PUT | `/notes/:id` | `title`, `content` (opsional), `priority`, `is_done` (opsional, boolean) |
| DELETE | `/notes/:id` | - |

Nilai `priority` untuk wishlist dan catatan: `TINGGI`, `SEDANG`, `RENDAH`.

### Batas input

| Input | Batas |
|---|---|
| `name` pengguna, `name` konfigurasi, `title` catatan | 100 karakter |
| `name`, `brand` komponen | 150 dan 50 karakter |
| `email` | 150 karakter, unik (huruf besar dan kecil dianggap sama) |
| `password` | 8-72 karakter, berisi huruf dan angka |
| `price`, `budget`, `target_price` | Bilangan bulat 1 sampai 999.999.999.999 |
| `description` konfigurasi, `notes` wishlist | 500 karakter |
| `description` komponen, `content` catatan | 1.000 karakter |
| `specs.socket` | 50 karakter |

### Format respons

Berhasil: `{ message?, data?, pagination? }`. Contoh `POST /auth/login`:

```json
{
  "message": "Login berhasil.",
  "data": {
    "accessToken": "<access token>",
    "refreshToken": "<refresh token>",
    "user": { "id": 1, "name": "Budi", "email": "budi@example.com", "role": "USER" }
  }
}
```

Galat: `{ code, message, errors? }`. `errors` berisi pesan per kolom, misalnya:

```json
{
  "code": "VALIDATION_ERROR",
  "message": "Data yang dikirim tidak valid.",
  "errors": { "budget": "Anggaran harus bilangan bulat lebih dari 0." }
}
```

| Status | Arti |
|---|---|
| 200, 201 | Berhasil |
| 400 | Format JSON atau parameter tidak valid |
| 401 | Belum login, kredensial salah, atau token tidak berlaku |
| 403 | Tidak berhak (komponen bawaan atau komponen kustom milik pengguna lain) |
| 404 | Tidak ditemukan, termasuk konfigurasi, wishlist, dan catatan milik pengguna lain |
| 409 | Konflik, misalnya nama duplikat atau komponen masih dipakai |
| 413 | Data yang dikirim terlalu besar (di atas 100 KB) |
| 415 | Charset tidak didukung |
| 422 | Validasi input gagal |
| 500 | Galat server |
| 503 | Database tidak dapat dihubungi |

Jika Access Token kedaluwarsa, respons adalah `401` dengan `code: "TOKEN_EXPIRED"`. Aplikasi lalu memanggil `/auth/refresh` dan mengulang request semula.

## Aturan kompatibilitas

| Kode | Aturan | Komponen wajib |
|---|---|---|
| K-01 | Socket CPU sama dengan socket motherboard | CPU, Motherboard |
| K-02 | Tipe RAM sama dengan tipe RAM motherboard | RAM, Motherboard |
| K-03 | Daya PSU mencukupi TDP CPU + TDP GPU + 100 W | CPU, PSU (GPU opsional) |
| K-04 | Panjang GPU tidak melebihi batas casing | GPU, Case |

Status tiap aturan: `COCOK`, `TIDAK_COCOK`, `PERINGATAN` (hanya K-03, saat daya PSU cukup tetapi kurang dari 120% kebutuhan), atau `BELUM_DAPAT_DIPERIKSA`. Status keseluruhan adalah `ADA_MASALAH` jika ada aturan `TIDAK_COCOK`, selain itu `KOMPATIBEL`.
