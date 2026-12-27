# RigPlanner (Backend REST API)

Backend REST API untuk **RigPlanner**, aplikasi perencanaan konfigurasi PC gaming. Pengguna memilih komponen, lalu sistem menghitung total biaya dan memeriksa kecocokan antarkomponen. Dibuat dengan **Node.js**, **Express 5**, **Sequelize**, dan **PostgreSQL** (Supabase), dengan autentikasi **JWT** (*Access Token* dan *Refresh Token*) serta dokumentasi **OpenAPI 3.0 / Swagger UI**. Proyek akhir mata kuliah **Pengembangan Web Service 2026**.

- **Mahasiswa:** Farhan Rasyid Mustaqim (NIM `20240140102`)
- **Repositori Backend:** [0102_RigPlanner_PWS](https://github.com/EternalSippingTea/0102_RigPlanner_PWS)
- **Repositori Mobile (Android):** [0102_RigPlanner](https://github.com/EternalSippingTea/0102_RigPlanner)
- **Live API (Vercel):** https://rig-planner-pws.vercel.app
- **Swagger UI:** https://rig-planner-pws.vercel.app/api-docs
- **ERD:** [Google Docs](https://docs.google.com/document/d/1GsDRCfMx6LCQWa8sz0rYqW3Izh6k8utEfby9XwBJ2vs/edit?usp=sharing)
- **Use Case Diagram:** [Google Docs](https://docs.google.com/document/d/1rFv0eCwxmQ6IhBMt_kjPtu3D9wtNL3hoiUAHXa7gW2w/edit?usp=sharing)

---

## 1. Ringkasan Fitur & Endpoint

| No | Modul | Endpoint | Metode | Akses |
| :-: | :--- | :--- | :--- | :--- |
| 1 | Health Check | `/health` | `GET` | Publik |
| 2 | Dokumentasi API (Swagger UI) | `/api-docs` | `GET` | Publik |
| 3 | Register, Login, Refresh Token | `/api/v1/auth` | `POST` | Publik |
| 4 | Logout dan Profil | `/api/v1/auth/logout`, `/api/v1/auth/me` | `POST`, `GET` | Login |
| 5 | Katalog Komponen (CRUDS) | `/api/v1/components` | `GET`, `POST`, `PUT`, `DELETE` | Login (komponen bawaan hanya dapat dibaca) |
| 6 | Konfigurasi PC (CRUDS) | `/api/v1/builds` | `GET`, `POST`, `PUT`, `DELETE` | Login (data sendiri) |
| 7 | Estimasi Biaya & Kompatibilitas | `/api/v1/builds/:id/summary` | `GET` | Login (data sendiri) |
| 8 | Komponen Terpasang (CRUDS) | `/api/v1/builds/:id/items` | `GET`, `POST`, `PUT`, `DELETE` | Login (data sendiri) |
| 9 | Wishlist Komponen (CRUDS) | `/api/v1/wishlist` | `GET`, `POST`, `PUT`, `DELETE` | Login (data sendiri) |
| 10 | Catatan Upgrade (CRUDS) | `/api/v1/notes` | `GET`, `POST`, `PUT`, `DELETE` | Login (data sendiri) |

Endpoint dengan akses **Login** membutuhkan header `Authorization: Bearer <accessToken>`. Parameter, isi request, dan contoh response setiap endpoint tersedia di Swagger UI.

### Aturan Kompatibilitas

| Kode | Pemeriksaan | Komponen yang dibutuhkan |
| :-: | :--- | :--- |
| K-01 | Socket CPU sama dengan socket motherboard | CPU, Motherboard |
| K-02 | Tipe RAM didukung motherboard | RAM, Motherboard |
| K-03 | Daya PSU mencukupi TDP CPU + TDP GPU + 100 W | CPU, PSU (GPU opsional) |
| K-04 | Panjang GPU tidak melebihi batas casing | GPU, Case |

---

## 2. Status Pengembangan

**Legenda:** ✅ Selesai | 🚧 Sedang dikerjakan | ⬜ Belum dimulai

| Modul / Komponen | Status | Catatan |
| :--- | :-: | :--- |
| Setup proyek Express.js & koneksi database | ✅ | `index.js`, `config/config.js`, `config/db.js`, `.sequelizerc`. |
| 6 model Sequelize beserta relasinya | ✅ | Satu file per tabel di `models/`. |
| Autentikasi JWT & Refresh Token | ✅ | `middleware/authMiddleware.js`, `services/authService.js`, password di-hash dengan `bcrypt`. |
| CRUDS Katalog Komponen | ✅ | 29 komponen bawaan dari `seeders/`, ditambah komponen kustom milik pengguna. |
| CRUDS Konfigurasi PC | ✅ | `services/buildService.js`. |
| CRUDS Komponen Terpasang | ✅ | Satu komponen per kategori (`services/buildItemService.js`). |
| CRUDS Wishlist | ✅ | Target harga dan prioritas (`services/wishlistService.js`). |
| CRUDS Catatan Upgrade | ✅ | Prioritas dan status selesai (`services/noteService.js`). |
| Estimasi Biaya & Kompatibilitas | ✅ | Aturan K-01 sampai K-04 (`services/compatibilityService.js`), 13 unit test. |
| Validasi Input & Penanganan Galat | ✅ | `validations/`, `middleware/errorHandler.js`, 8 unit test. |
| Dokumentasi OpenAPI 3.0 & Swagger UI | ✅ | `docs/openapi.js`, `routes/docs.js`, 2 unit test. |
| Deployment Vercel & Supabase | ✅ | Database memakai `POSTGRES_URL`, region diatur di `vercel.json`. |

---

## 3. Progress Mingguan

Berikut progress pengembangan berdasarkan riwayat commit.

### Minggu ke-1 (21 – 27 Desember 2026)

**Kamis, 24 Desember 2026**
- **Setup Proyek & Server:** `package.json`, `.sequelizerc`, server Express, dan endpoint `/health` ([`0dafbc1`](https://github.com/EternalSippingTea/0102_RigPlanner_PWS/commit/0dafbc1), [`03fa864`](https://github.com/EternalSippingTea/0102_RigPlanner_PWS/commit/03fa864), [`041cbd6`](https://github.com/EternalSippingTea/0102_RigPlanner_PWS/commit/041cbd6)).
- **Konfigurasi Database:** Koneksi PostgreSQL dan pembuatan tabel otomatis ([`4aae200`](https://github.com/EternalSippingTea/0102_RigPlanner_PWS/commit/4aae200), [`c88962b`](https://github.com/EternalSippingTea/0102_RigPlanner_PWS/commit/c88962b)).
- **6 Model Sequelize & Relasi:** `User`, `Component`, `PcBuild`, `BuildItem`, `WishlistItem`, dan `BuildNote` ([`f5e10fa`](https://github.com/EternalSippingTea/0102_RigPlanner_PWS/commit/f5e10fa), [`db54bc1`](https://github.com/EternalSippingTea/0102_RigPlanner_PWS/commit/db54bc1), [`cdbbb23`](https://github.com/EternalSippingTea/0102_RigPlanner_PWS/commit/cdbbb23), [`f87dfd9`](https://github.com/EternalSippingTea/0102_RigPlanner_PWS/commit/f87dfd9), [`1ed1778`](https://github.com/EternalSippingTea/0102_RigPlanner_PWS/commit/1ed1778), [`cb502a9`](https://github.com/EternalSippingTea/0102_RigPlanner_PWS/commit/cb502a9), [`e827cf1`](https://github.com/EternalSippingTea/0102_RigPlanner_PWS/commit/e827cf1)).
- **Penanganan Galat:** Kelas `AppError` dan middleware `errorHandler` ([`7da5b60`](https://github.com/EternalSippingTea/0102_RigPlanner_PWS/commit/7da5b60), [`043a961`](https://github.com/EternalSippingTea/0102_RigPlanner_PWS/commit/043a961)).
- **Validasi Input:** Aturan validasi untuk setiap fitur ([`24a5c36`](https://github.com/EternalSippingTea/0102_RigPlanner_PWS/commit/24a5c36), [`f3ee534`](https://github.com/EternalSippingTea/0102_RigPlanner_PWS/commit/f3ee534), [`52f2e2d`](https://github.com/EternalSippingTea/0102_RigPlanner_PWS/commit/52f2e2d), [`edabec6`](https://github.com/EternalSippingTea/0102_RigPlanner_PWS/commit/edabec6), [`daeed44`](https://github.com/EternalSippingTea/0102_RigPlanner_PWS/commit/daeed44), [`82bca00`](https://github.com/EternalSippingTea/0102_RigPlanner_PWS/commit/82bca00), [`d1c4ee5`](https://github.com/EternalSippingTea/0102_RigPlanner_PWS/commit/d1c4ee5)).
- **Biaya & Kompatibilitas:** Perhitungan biaya dan aturan K-01 sampai K-04, beserta unit test ([`e5c230e`](https://github.com/EternalSippingTea/0102_RigPlanner_PWS/commit/e5c230e), [`a8ee4da`](https://github.com/EternalSippingTea/0102_RigPlanner_PWS/commit/a8ee4da)).
- **Service:** Logika bisnis autentikasi, komponen, konfigurasi, wishlist, catatan, dan komponen terpasang ([`b7bf092`](https://github.com/EternalSippingTea/0102_RigPlanner_PWS/commit/b7bf092), [`303b4b1`](https://github.com/EternalSippingTea/0102_RigPlanner_PWS/commit/303b4b1), [`50b3230`](https://github.com/EternalSippingTea/0102_RigPlanner_PWS/commit/50b3230), [`c6da8e1`](https://github.com/EternalSippingTea/0102_RigPlanner_PWS/commit/c6da8e1), [`8b790b7`](https://github.com/EternalSippingTea/0102_RigPlanner_PWS/commit/8b790b7), [`878a918`](https://github.com/EternalSippingTea/0102_RigPlanner_PWS/commit/878a918)).
- **Autentikasi JWT:** Middleware pengecekan token dan controller autentikasi ([`6c34df6`](https://github.com/EternalSippingTea/0102_RigPlanner_PWS/commit/6c34df6), [`f54f7bb`](https://github.com/EternalSippingTea/0102_RigPlanner_PWS/commit/f54f7bb)).

**Jumat, 25 Desember 2026**
- **Controller CRUDS:** Konfigurasi, komponen, komponen terpasang, catatan, dan wishlist ([`ba2d4e1`](https://github.com/EternalSippingTea/0102_RigPlanner_PWS/commit/ba2d4e1), [`af15f41`](https://github.com/EternalSippingTea/0102_RigPlanner_PWS/commit/af15f41), [`68b3f5b`](https://github.com/EternalSippingTea/0102_RigPlanner_PWS/commit/68b3f5b), [`9b1576d`](https://github.com/EternalSippingTea/0102_RigPlanner_PWS/commit/9b1576d), [`a3dac87`](https://github.com/EternalSippingTea/0102_RigPlanner_PWS/commit/a3dac87)).
- **Routing API:** Semua endpoint pada `routes/api.js` ([`c2e05c7`](https://github.com/EternalSippingTea/0102_RigPlanner_PWS/commit/c2e05c7)).
- **Data Komponen Bawaan:** Seeder komponen hardware ([`e589a3d`](https://github.com/EternalSippingTea/0102_RigPlanner_PWS/commit/e589a3d)).

**Minggu, 27 Desember 2026**
- **Persiapan Deployment:** Koneksi `POSTGRES_URL` dengan SSL, dan tabel online tidak diubah otomatis ([`a882691`](https://github.com/EternalSippingTea/0102_RigPlanner_PWS/commit/a882691), [`27efc8e`](https://github.com/EternalSippingTea/0102_RigPlanner_PWS/commit/27efc8e), [`dfa3f15`](https://github.com/EternalSippingTea/0102_RigPlanner_PWS/commit/dfa3f15), [`e2187de`](https://github.com/EternalSippingTea/0102_RigPlanner_PWS/commit/e2187de)).
- **Validasi Input Lebih Ketat:** Batas angka dan panjang teks, tipe data, serta ID dan query yang tidak valid ([`3b1b143`](https://github.com/EternalSippingTea/0102_RigPlanner_PWS/commit/3b1b143), [`41b2fd6`](https://github.com/EternalSippingTea/0102_RigPlanner_PWS/commit/41b2fd6), [`6bdb784`](https://github.com/EternalSippingTea/0102_RigPlanner_PWS/commit/6bdb784), [`fe92335`](https://github.com/EternalSippingTea/0102_RigPlanner_PWS/commit/fe92335)).
- **Perbaikan Pencarian:** Karakter `%` dan `_` pada pencarian dan cek nama duplikat ([`6c5f1b7`](https://github.com/EternalSippingTea/0102_RigPlanner_PWS/commit/6c5f1b7), [`5aaf605`](https://github.com/EternalSippingTea/0102_RigPlanner_PWS/commit/5aaf605), [`6c93320`](https://github.com/EternalSippingTea/0102_RigPlanner_PWS/commit/6c93320), [`7c783bb`](https://github.com/EternalSippingTea/0102_RigPlanner_PWS/commit/7c783bb), [`fb9a4be`](https://github.com/EternalSippingTea/0102_RigPlanner_PWS/commit/fb9a4be)).
- **Perbaikan Kompatibilitas & Galat:** Perbandingan socket mengabaikan spasi dan huruf besar-kecil, serta penanganan galat 4xx ([`7fe7302`](https://github.com/EternalSippingTea/0102_RigPlanner_PWS/commit/7fe7302), [`da951e1`](https://github.com/EternalSippingTea/0102_RigPlanner_PWS/commit/da951e1)).
- **Unit Test Validasi:** Pengujian input yang salah ([`db9f756`](https://github.com/EternalSippingTea/0102_RigPlanner_PWS/commit/db9f756)).
- **OpenAPI & Swagger UI:** Dokumentasi semua endpoint di `/api-docs`, beserta unit test ([`c9ac8d0`](https://github.com/EternalSippingTea/0102_RigPlanner_PWS/commit/c9ac8d0), [`8191fa4`](https://github.com/EternalSippingTea/0102_RigPlanner_PWS/commit/8191fa4), [`ad3c8bd`](https://github.com/EternalSippingTea/0102_RigPlanner_PWS/commit/ad3c8bd), [`2ce4d28`](https://github.com/EternalSippingTea/0102_RigPlanner_PWS/commit/2ce4d28)).
- **README & Region Vercel:** Dokumentasi repositori, link API online, dan region Singapore ([`b82cb6c`](https://github.com/EternalSippingTea/0102_RigPlanner_PWS/commit/b82cb6c), [`827606b`](https://github.com/EternalSippingTea/0102_RigPlanner_PWS/commit/827606b), [`80cbd6f`](https://github.com/EternalSippingTea/0102_RigPlanner_PWS/commit/80cbd6f)).

---

## 4. Cara Menjalankan

### Prasyarat

- Node.js dan npm.
- PostgreSQL yang sudah berjalan di komputer.

### Instalasi dan Konfigurasi

1. Pasang dependensi:

   ```bash
   npm install
   ```

2. Buat database di PostgreSQL:

   ```sql
   CREATE DATABASE rigplanner;
   ```

3. Salin `.env.example` menjadi `.env` (jangan di-commit ke Git), lalu isi password database dan kedua secret:

   ```dotenv
   PORT=3000
   DB_HOST=localhost
   DB_PORT=5432
   DB_DATABASE=rigplanner
   DB_USER=postgres
   DB_PASS=<password-PostgreSQL>
   DB_DIALECT=postgres
   JWT_SECRET=<teks-acak-untuk-access-token>
   JWT_REFRESH_SECRET=<teks-acak-lain-untuk-refresh-token>
   JWT_EXPIRES_IN=15m
   JWT_REFRESH_EXPIRES_IN=7d
   ```

4. Jalankan server. Tabel dibuat otomatis:

   ```bash
   npm run dev
   ```

   Atau tanpa restart otomatis:

   ```bash
   npm start
   ```

5. Isi komponen bawaan dari terminal lain. Jalankan **sekali saja** agar data tidak ganda:

   ```bash
   npm run seed
   ```

6. Jalankan unit test (tidak membutuhkan database):

   ```bash
   npm test
   ```

Server berjalan pada `http://localhost:3000` (atau sesuai `PORT`).
- Cek status server: `GET http://localhost:3000/health`
- Dokumentasi Swagger UI: `http://localhost:3000/api-docs`

### Mencoba API di Swagger UI

1. Jalankan `POST /auth/register`, lalu `POST /auth/login`.
2. Salin `accessToken` dari response login.
3. Klik **Authorize**, tempel token, lalu coba endpoint lainnya.

### Deployment (Vercel & Supabase)

1. Buat database Supabase dari menu **Storage** di Vercel, lalu salin `POSTGRES_URL`.
2. Import repositori ini ke Vercel, lalu isi Environment Variables: `POSTGRES_URL`, `JWT_SECRET`, `JWT_REFRESH_SECRET`, `JWT_EXPIRES_IN`, dan `JWT_REFRESH_EXPIRES_IN`.
3. Klik **Deploy**, lalu kirim satu request ke `/api/v1`, misalnya register. Tabel dibuat pada request pertama.
4. Isi komponen bawaan **sekali saja** dari komputer (PowerShell), lalu tutup terminal tersebut:

   ```powershell
   $env:NODE_ENV="production"; $env:POSTGRES_URL="<POSTGRES_URL-dari-Supabase>"
   npm run seed
   ```

---

## 5. Struktur Repositori

```text
0102_RigPlanner_PWS/
├── config/  # Koneksi database lokal dan online
│   ├── config.js
│   └── db.js
├── controller/  # Menerima request, mengirim response
│   ├── authController.js
│   ├── buildController.js
│   ├── buildItemController.js
│   ├── componentController.js
│   ├── noteController.js
│   └── wishlistController.js
├── docs/  # Dokumen OpenAPI
│   └── openapi.js
├── middleware/  # Cek token JWT dan penanganan galat
│   ├── authMiddleware.js
│   └── errorHandler.js
├── models/  # Tabel database dan relasinya
│   ├── buildItem.js
│   ├── buildNote.js
│   ├── component.js
│   ├── index.js
│   ├── pcBuild.js
│   ├── user.js
│   └── wishlistItem.js
├── routes/  # Endpoint API dan halaman Swagger UI
│   ├── api.js
│   └── docs.js
├── seeders/  # Data komponen bawaan
│   └── 20261212000000-default-components.js
├── services/  # Logika bisnis dan query database
│   ├── authService.js
│   ├── buildItemService.js
│   ├── buildService.js
│   ├── compatibilityService.js
│   ├── componentService.js
│   ├── noteService.js
│   └── wishlistService.js
├── tests/  # Unit test
│   ├── compatibility.test.js
│   ├── docs.test.js
│   └── validation.test.js
├── utils/  # Fungsi bantu
│   ├── AppError.js
│   └── text.js
├── validations/  # Aturan validasi input
│   ├── authValidation.js
│   ├── buildItemValidation.js
│   ├── buildValidation.js
│   ├── componentValidation.js
│   ├── helpers.js
│   ├── noteValidation.js
│   ├── requestValidation.js
│   └── wishlistValidation.js
├── .env.example
├── .gitignore
├── .sequelizerc
├── README.md
├── index.js
├── package-lock.json
├── package.json
└── vercel.json
```

Alur request: **route → controller → validation → service → model**.

File `.env` dan folder `node_modules/` bersifat lokal dan tidak masuk ke Git melalui `.gitignore`.
