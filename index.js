require("dotenv").config();

const express = require("express");
const connectDatabase = require("./config/db");
const errorHandler = require("./middleware/errorHandler");
const AppError = require("./utils/AppError");

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Express 5 mengisi req.body dengan undefined jika request tidak punya body.
// Dijadikan objek kosong agar validasi membalas 422, bukan 500.
app.use((req, res, next) => {
    req.body = req.body ?? {};
    next();
});

// Cek cepat apakah server hidup (dipakai saat menyambungkan aplikasi Android)
app.get("/health", (req, res) => {
    res.json({ status: "UP", timestamp: new Date().toISOString() });
});

// Dokumentasi Swagger di /api-docs (tidak membutuhkan database)
app.use(require("./routes/docs"));

// Koneksi database dibuat sekali lalu dipakai ulang. Jika gagal, dicoba lagi pada request berikutnya.
let databasePromise = null;

function siapkanDatabase() {
    if (!databasePromise) {
        databasePromise = connectDatabase().catch((err) => {
            databasePromise = null;
            throw err;
        });
    }
    return databasePromise;
}

// Di Vercel tidak ada proses "start", jadi database disiapkan saat request pertama masuk
app.use("/api/v1", async (req, res, next) => {
    try {
        await siapkanDatabase();
        next();
    } catch (err) {
        next(new AppError(503, "DATABASE_UNAVAILABLE", "Database tidak dapat dihubungi. Coba lagi nanti."));
    }
});

app.use("/api/v1", require("./routes/api"));

// Endpoint yang tidak ada
app.use((req, res) => {
    res.status(404).json({ code: "NOT_FOUND", message: "Endpoint tidak ditemukan." });
});

// Semua galat dari controller/service berakhir di sini
app.use(errorHandler);

// Hanya saat dijalankan langsung di laptop (npm start). Di Vercel, app dipanggil lewat module.exports.
if (require.main === module) {
    const PORT = process.env.PORT || 3000;

    siapkanDatabase()
        .then(() => {
            // 0.0.0.0 agar HP di jaringan Wi-Fi yang sama bisa mengakses laptop
            app.listen(PORT, "0.0.0.0", () => console.log(`Server running on port ${PORT}`));
        })
        .catch(() => process.exit(1));
}

module.exports = app;
