// Dokumentasi API dengan format OpenAPI 3. Ditampilkan sebagai Swagger UI di /api-docs.
// Jika endpoint di routes/api.js berubah, ubah juga file ini (dicek oleh tests/docs.test.js).

const { CATEGORIES, PURPOSES, PRIORITIES, MAX_ID, MAX_PRICE } = require("../validations/helpers");

// ===== Fungsi bantu supaya tidak menulis hal yang sama berulang-ulang =====

const ref = (name) => ({ $ref: `#/components/schemas/${name}` });
const list = (name) => ({ type: "array", items: ref(name) });
const json = (schema) => ({ content: { "application/json": { schema } } });
const nullable = (type, extra) => ({ type, nullable: true, ...extra });

const id = { type: "integer", example: 1 };
const price = (example) => ({ type: "integer", minimum: 1, maximum: MAX_PRICE, example });

// Semua field pada properties wajib ada, kecuali yang disebut di optional
function object(properties, optional = []) {
    const required = Object.keys(properties).filter(key => !optional.includes(key));
    return { type: "object", ...(required.length && { required }), properties };
}

// Body request
const body = (name) => ({ required: true, ...json(ref(name)) });

// Response berhasil: { data } atau { message, data }
const data = (schema) => ({ description: "Berhasil", ...json(object({ data: schema })) });
const saved = (message, schema) => ({
    description: message,
    ...json(object({ message: { type: "string", example: message }, data: schema }))
});
const messageOnly = (message) => ({
    description: message,
    ...json(object({ message: { type: "string", example: message } }))
});

// Response galat, contoh: ...errors(401, 404)
const errors = (...codes) => Object.fromEntries(
    codes.map(code => [code, { $ref: `#/components/responses/${code}` }])
);

// Parameter di URL (:id) dan setelah tanda tanya (?q=)
const pathId = (name, description) => ({
    name, in: "path", required: true, description, schema: { type: "integer", minimum: 1, maximum: MAX_ID }
});
const query = (name, description, schema = { type: "string" }) => ({ name, in: "query", description, schema });
const choice = (values) => ({ type: "string", enum: values });

const keyword = (fields) => query("q", `Kata kunci pada ${fields} (huruf besar dan kecil dianggap sama)`);
const category = query("category", "Filter kategori", choice(CATEGORIES));
const priority = query("priority", "Filter prioritas", choice(PRIORITIES));

// Endpoint tanpa token
const PUBLIC = { security: [] };

// ===== Bentuk data (schema) =====

const timestamps = {
    createdAt: { type: "string", format: "date-time" },
    updatedAt: { type: "string", format: "date-time" }
};

const specs = {
    type: "object",
    description: [
        "Isi sesuai kategori:",
        "- CPU: `socket`, `tdp_watt`",
        "- Motherboard: `socket`, `ram_type` (DDR4/DDR5), `form_factor` (ATX/mATX/ITX)",
        "- RAM: `ram_type` (DDR4/DDR5), `capacity_gb`",
        "- GPU: `tdp_watt`, `length_mm`",
        "- Storage: `storage_type` (SSD/HDD), `capacity_gb`",
        "- PSU: `wattage`",
        "- Case: `max_gpu_length_mm`",
        "- CPU Cooler: kosong"
    ].join("\n"),
    additionalProperties: true,
    example: { ram_type: "DDR5", capacity_gb: 16 }
};

const build = {
    id,
    user_id: id,
    name: { type: "string", example: "PC Gaming 15 Juta" },
    purpose: choice(PURPOSES),
    budget: price(15000000),
    description: nullable("string", { example: "Untuk 1440p" }),
    ...timestamps
};

const buildItem = {
    id,
    build_id: id,
    component_id: id,
    category: choice(CATEGORIES),
    quantity: { type: "integer", minimum: 1, maximum: 4, example: 1 },
    component: ref("Komponen"),
    ...timestamps
};

const note = {
    id,
    build_id: id,
    title: { type: "string", example: "Ganti PSU" },
    content: nullable("string", { example: "Tunggu diskon akhir tahun" }),
    priority: choice(PRIORITIES),
    is_done: { type: "boolean", example: false },
    ...timestamps
};

const budgetStatus = choice(["SESUAI_ANGGARAN", "MELEBIHI_ANGGARAN"]);
const compatibilityStatus = choice(["KOMPATIBEL", "ADA_MASALAH"]);

const schemas = {
    // --- Response ---
    Pengguna: object({
        id,
        name: { type: "string", example: "Budi" },
        email: { type: "string", format: "email", example: "budi@example.com" },
        role: choice(["USER"])
    }),
    Sesi: object({
        accessToken: { type: "string", description: "Dipakai pada header Authorization" },
        refreshToken: { type: "string", description: "Dipakai untuk meminta token baru" },
        user: ref("Pengguna")
    }),
    Komponen: object({
        id,
        category: choice(CATEGORIES),
        user_id: nullable("integer", { description: "null untuk komponen bawaan" }),
        name: { type: "string", example: "Fury Beast 16GB" },
        brand: { type: "string", example: "Kingston" },
        price: price(900000),
        specs,
        description: nullable("string"),
        is_custom: { type: "boolean", description: "false = bawaan, true = kustom" },
        ...timestamps
    }),
    Pagination: object({
        page: { type: "integer", example: 1 },
        page_size: { type: "integer", example: 20 },
        total_items: { type: "integer", example: 29 },
        total_pages: { type: "integer", example: 2 }
    }),
    Konfigurasi: object(build),
    KonfigurasiRingkas: object({
        ...build,
        total_price: { type: "integer", example: 12500000 },
        item_count: { type: "integer", example: 6 },
        budget_status: budgetStatus,
        compatibility_status: compatibilityStatus
    }),
    KonfigurasiDetail: object({
        ...build,
        items: list("ItemKonfigurasi"),
        summary: ref("Ringkasan"),
        notes: list("Catatan")
    }),
    ItemKonfigurasi: object(buildItem),
    ItemKonfigurasiSubtotal: object({
        ...buildItem,
        subtotal: { type: "integer", description: "Harga satuan x jumlah", example: 1800000 }
    }),
    Ringkasan: object({
        budget: { type: "integer", example: 15000000 },
        total_price: { type: "integer", example: 12500000 },
        difference: { type: "integer", description: "Anggaran - total biaya, negatif jika melebihi", example: 2500000 },
        budget_status: budgetStatus,
        budget_message: { type: "string", example: "Sesuai anggaran. Sisa Rp 2.500.000." },
        item_count: { type: "integer", example: 6 },
        compatibility_status: compatibilityStatus,
        rules: list("AturanKompatibilitas"),
        disclaimer: { type: "string" }
    }),
    AturanKompatibilitas: object({
        code: choice(["K-01", "K-02", "K-03", "K-04"]),
        title: { type: "string", example: "Tipe RAM dan Motherboard" },
        status: choice(["COCOK", "TIDAK_COCOK", "PERINGATAN", "BELUM_DAPAT_DIPERIKSA"]),
        message: { type: "string", example: "Tipe RAM (DDR5) didukung motherboard." },
        missing: { type: "array", description: "Kategori yang belum dipasang", items: choice(CATEGORIES) },
        required_watt: { type: "integer", description: "Hanya pada K-03", example: 285 }
    }, ["required_watt"]),
    Wishlist: object({
        id,
        user_id: id,
        component_id: id,
        target_price: price(800000),
        priority: choice(PRIORITIES),
        notes: nullable("string", { example: "Beli saat promo" }),
        component: ref("Komponen"),
        below_target: { type: "boolean", description: "true jika harga katalog sudah mencapai target" },
        ...timestamps
    }),
    Catatan: object(note),
    CatatanDetail: object({
        ...note,
        build: object({ id, name: { type: "string", example: "PC Gaming 15 Juta" } })
    }),
    Galat: object({
        code: { type: "string", example: "VALIDATION_ERROR" },
        message: { type: "string", example: "Data yang dikirim tidak valid." },
        errors: {
            type: "object",
            description: "Pesan per kolom, atau `existing_item_id` pada CATEGORY_FILLED",
            additionalProperties: true
        }
    }, ["errors"]),

    // --- Request ---
    RegisterRequest: object({
        name: { type: "string", maxLength: 100, example: "Budi" },
        email: { type: "string", format: "email", maxLength: 150, example: "budi@example.com" },
        password: { type: "string", minLength: 8, maxLength: 72, description: "Berisi huruf dan angka", example: "rahasia123" },
        confirmPassword: { type: "string", example: "rahasia123" }
    }),
    LoginRequest: object({
        email: { type: "string", example: "budi@example.com" },
        password: { type: "string", example: "rahasia123" }
    }),
    RefreshRequest: object({ refreshToken: { type: "string" } }),
    KomponenRequest: object({
        category: { ...choice(CATEGORIES), example: "RAM" },
        name: { type: "string", maxLength: 150, example: "Vengeance 16GB" },
        brand: { type: "string", maxLength: 50, example: "Corsair" },
        price: price(950000),
        description: nullable("string", { maxLength: 1000, example: "RAM bekas" }),
        specs
    }, ["description"]),
    KonfigurasiRequest: object({
        name: { type: "string", maxLength: 100, example: "PC Gaming 15 Juta" },
        purpose: choice(PURPOSES),
        budget: price(15000000),
        description: nullable("string", { maxLength: 500, example: "Untuk 1440p" })
    }, ["description"]),
    PasangItemRequest: object({
        component_id: id,
        quantity: { type: "integer", minimum: 1, maximum: 4, default: 1, description: "1-4 untuk RAM dan Storage, selain itu harus 1" }
    }, ["quantity"]),
    UbahItemRequest: {
        ...object({
            component_id: { ...id, description: "Komponen pengganti dari kategori yang sama" },
            quantity: { type: "integer", minimum: 1, maximum: 4, example: 1 }
        }, ["component_id", "quantity"]),
        minProperties: 1,
        description: "Isi salah satu atau keduanya"
    },
    WishlistRequest: object({
        component_id: id,
        target_price: price(800000),
        priority: choice(PRIORITIES),
        notes: nullable("string", { maxLength: 500, example: "Beli saat promo" })
    }, ["notes"]),
    UbahWishlistRequest: object({
        target_price: price(750000),
        priority: choice(PRIORITIES),
        notes: nullable("string", { maxLength: 500, example: "Beli saat promo" })
    }, ["notes"]),
    CatatanRequest: object({
        build_id: id,
        title: { type: "string", maxLength: 100, example: "Ganti PSU" },
        content: nullable("string", { maxLength: 1000, example: "Tunggu diskon akhir tahun" }),
        priority: choice(PRIORITIES)
    }, ["content"]),
    UbahCatatanRequest: object({
        title: { type: "string", maxLength: 100, example: "Ganti PSU" },
        content: nullable("string", { maxLength: 1000, example: "Sudah dibeli" }),
        priority: choice(PRIORITIES),
        is_done: { type: "boolean", example: true }
    }, ["content", "is_done"])
};

// ===== Response galat yang dipakai bersama =====

const errorResponse = (description, code, message) => ({
    description,
    content: { "application/json": { schema: ref("Galat"), example: { code, message } } }
});

const responses = {
    400: errorResponse("Format JSON atau parameter tidak valid", "BAD_REQUEST", "Parameter tidak valid."),
    401: errorResponse("Belum login, kredensial salah, atau token tidak berlaku", "UNAUTHORIZED", "Token tidak ditemukan. Silakan login."),
    403: errorResponse("Komponen bawaan tidak dapat diubah, atau komponen kustom milik pengguna lain", "FORBIDDEN", "Anda tidak berhak mengakses komponen ini."),
    404: errorResponse("Tidak ditemukan, termasuk data milik pengguna lain", "NOT_FOUND", "Konfigurasi tidak ditemukan."),
    409: errorResponse("Konflik: data duplikat, kategori sudah terisi, atau komponen masih dipakai", "DUPLICATE_BUILD", "Nama konfigurasi sudah dipakai."),
    422: {
        description: "Validasi input gagal",
        content: {
            "application/json": {
                schema: ref("Galat"),
                example: {
                    code: "VALIDATION_ERROR",
                    message: "Data yang dikirim tidak valid.",
                    errors: { name: "Nama wajib diisi." }
                }
            }
        }
    },
    500: errorResponse("Galat server", "SERVER_ERROR", "Terjadi galat pada server."),
    503: errorResponse("Database tidak dapat dihubungi", "DATABASE_UNAVAILABLE", "Database tidak dapat dihubungi. Coba lagi nanti.")
};

// ===== Daftar endpoint =====

const buildId = pathId("id", "ID konfigurasi");
const itemId = pathId("itemId", "ID komponen terpasang");
const componentId = pathId("id", "ID komponen");
const wishlistId = pathId("id", "ID item wishlist");
const noteId = pathId("id", "ID catatan");

const paths = {
    "/health": {
        servers: [{ url: "/" }], // satu-satunya endpoint di luar /api/v1
        get: {
            tags: ["Server"], summary: "Cek apakah server hidup", ...PUBLIC,
            responses: {
                200: {
                    description: "Server hidup",
                    ...json(object({ status: choice(["UP"]), timestamp: { type: "string", format: "date-time" } }))
                }
            }
        }
    },

    "/auth/register": {
        post: {
            tags: ["Autentikasi"], summary: "Daftar akun baru", ...PUBLIC,
            requestBody: body("RegisterRequest"),
            responses: { 201: saved("Registrasi berhasil.", ref("Pengguna")), ...errors(400, 409, 422, 500, 503) }
        }
    },
    "/auth/login": {
        post: {
            tags: ["Autentikasi"], summary: "Login dan mendapatkan token", ...PUBLIC,
            description: "Salin `accessToken` dari response, lalu tempel pada tombol **Authorize**.",
            requestBody: body("LoginRequest"),
            responses: { 200: saved("Login berhasil.", ref("Sesi")), ...errors(400, 401, 422, 500, 503) }
        }
    },
    "/auth/refresh": {
        post: {
            tags: ["Autentikasi"], summary: "Tukar Refresh Token dengan token baru", ...PUBLIC,
            description: "Refresh Token yang lama tidak berlaku lagi setelah ditukar.",
            requestBody: body("RefreshRequest"),
            responses: { 200: saved("Token updated.", ref("Sesi")), ...errors(400, 401, 422, 500, 503) }
        }
    },
    "/auth/logout": {
        post: {
            tags: ["Autentikasi"], summary: "Logout dan cabut Refresh Token",
            responses: { 200: messageOnly("Logout berhasil."), ...errors(401, 500, 503) }
        }
    },
    "/auth/me": {
        get: {
            tags: ["Autentikasi"], summary: "Profil pengguna yang sedang login",
            responses: { 200: data(ref("Pengguna")), ...errors(401, 404, 500, 503) }
        }
    },

    "/components": {
        get: {
            tags: ["Komponen"], summary: "Daftar dan pencarian komponen",
            description: "Berisi komponen bawaan dan komponen kustom milik sendiri, 20 item per halaman.",
            parameters: [
                keyword("nama atau merek"),
                category,
                query("type", "Jenis komponen", choice(["all", "builtin", "custom"])),
                query("sort", "Urutan harga", choice(["price_asc", "price_desc"])),
                query("page", "Halaman, mulai dari 1", { type: "integer", minimum: 1, maximum: MAX_ID })
            ],
            responses: {
                200: {
                    description: "Berhasil",
                    ...json(object({ data: list("Komponen"), pagination: ref("Pagination") }))
                },
                ...errors(400, 401, 500, 503)
            }
        },
        post: {
            tags: ["Komponen"], summary: "Tambah komponen kustom",
            requestBody: body("KomponenRequest"),
            responses: { 201: saved("Komponen berhasil ditambahkan.", ref("Komponen")), ...errors(400, 401, 409, 422, 500, 503) }
        }
    },
    "/components/{id}": {
        parameters: [componentId],
        get: {
            tags: ["Komponen"], summary: "Detail komponen",
            responses: { 200: data(ref("Komponen")), ...errors(400, 401, 403, 404, 500, 503) }
        },
        put: {
            tags: ["Komponen"], summary: "Ubah komponen kustom",
            description: "Kategori tidak dapat diubah jika komponen sudah dipakai pada konfigurasi atau wishlist.",
            requestBody: body("KomponenRequest"),
            responses: { 200: saved("Komponen berhasil diubah.", ref("Komponen")), ...errors(400, 401, 403, 404, 409, 422, 500, 503) }
        },
        delete: {
            tags: ["Komponen"], summary: "Hapus komponen kustom",
            description: "Ditolak jika komponen masih dipakai pada konfigurasi atau wishlist.",
            responses: { 200: messageOnly("Komponen berhasil dihapus."), ...errors(400, 401, 403, 404, 409, 500, 503) }
        }
    },

    "/builds": {
        get: {
            tags: ["Konfigurasi"], summary: "Daftar dan pencarian konfigurasi",
            parameters: [keyword("nama atau deskripsi"), query("purpose", "Filter tujuan", choice(PURPOSES))],
            responses: { 200: data(list("KonfigurasiRingkas")), ...errors(400, 401, 500, 503) }
        },
        post: {
            tags: ["Konfigurasi"], summary: "Buat konfigurasi",
            requestBody: body("KonfigurasiRequest"),
            responses: { 201: saved("Konfigurasi berhasil dibuat.", ref("Konfigurasi")), ...errors(400, 401, 409, 422, 500, 503) }
        }
    },
    "/builds/{id}": {
        parameters: [buildId],
        get: {
            tags: ["Konfigurasi"], summary: "Detail konfigurasi, komponen, ringkasan, dan catatan",
            responses: { 200: data(ref("KonfigurasiDetail")), ...errors(400, 401, 404, 500, 503) }
        },
        put: {
            tags: ["Konfigurasi"], summary: "Ubah konfigurasi",
            requestBody: body("KonfigurasiRequest"),
            responses: { 200: saved("Konfigurasi berhasil diubah.", ref("Konfigurasi")), ...errors(400, 401, 404, 409, 422, 500, 503) }
        },
        delete: {
            tags: ["Konfigurasi"], summary: "Hapus konfigurasi",
            description: "Komponen terpasang dan catatan ikut terhapus. Data katalog tidak terhapus.",
            responses: { 200: messageOnly("Konfigurasi berhasil dihapus."), ...errors(400, 401, 404, 500, 503) }
        }
    },
    "/builds/{id}/summary": {
        parameters: [buildId],
        get: {
            tags: ["Konfigurasi"], summary: "Estimasi biaya dan hasil kompatibilitas K-01 sampai K-04",
            responses: { 200: data(ref("Ringkasan")), ...errors(400, 401, 404, 500, 503) }
        }
    },

    "/builds/{id}/items": {
        parameters: [buildId],
        get: {
            tags: ["Item Konfigurasi"], summary: "Daftar dan pencarian komponen terpasang",
            parameters: [keyword("nama atau merek"), category],
            responses: { 200: data(list("ItemKonfigurasiSubtotal")), ...errors(400, 401, 404, 500, 503) }
        },
        post: {
            tags: ["Item Konfigurasi"], summary: "Pasang komponen",
            description: "Satu kategori hanya boleh berisi satu komponen. Jika sudah terisi, response 409 memuat `errors.existing_item_id`.",
            requestBody: body("PasangItemRequest"),
            responses: { 201: saved("Komponen berhasil dipasang.", ref("ItemKonfigurasi")), ...errors(400, 401, 403, 404, 409, 422, 500, 503) }
        }
    },
    "/builds/{id}/items/{itemId}": {
        parameters: [buildId, itemId],
        put: {
            tags: ["Item Konfigurasi"], summary: "Ganti komponen atau ubah jumlah",
            requestBody: body("UbahItemRequest"),
            responses: { 200: saved("Komponen terpasang berhasil diubah.", ref("ItemKonfigurasi")), ...errors(400, 401, 403, 404, 422, 500, 503) }
        },
        delete: {
            tags: ["Item Konfigurasi"], summary: "Lepas komponen",
            responses: { 200: messageOnly("Komponen berhasil dilepas."), ...errors(400, 401, 404, 500, 503) }
        }
    },

    "/wishlist": {
        get: {
            tags: ["Wishlist"], summary: "Daftar dan pencarian wishlist",
            parameters: [keyword("nama komponen, merek, atau catatan"), category, priority],
            responses: { 200: data(list("Wishlist")), ...errors(400, 401, 500, 503) }
        },
        post: {
            tags: ["Wishlist"], summary: "Tambah komponen ke wishlist",
            requestBody: body("WishlistRequest"),
            responses: { 201: saved("Komponen ditambahkan ke wishlist.", ref("Wishlist")), ...errors(400, 401, 403, 404, 409, 422, 500, 503) }
        }
    },
    "/wishlist/{id}": {
        parameters: [wishlistId],
        get: {
            tags: ["Wishlist"], summary: "Detail item wishlist",
            responses: { 200: data(ref("Wishlist")), ...errors(400, 401, 404, 500, 503) }
        },
        put: {
            tags: ["Wishlist"], summary: "Ubah target harga, prioritas, dan catatan",
            requestBody: body("UbahWishlistRequest"),
            responses: { 200: saved("Wishlist berhasil diubah.", ref("Wishlist")), ...errors(400, 401, 404, 422, 500, 503) }
        },
        delete: {
            tags: ["Wishlist"], summary: "Hapus item wishlist",
            responses: { 200: messageOnly("Item wishlist berhasil dihapus."), ...errors(400, 401, 404, 500, 503) }
        }
    },

    "/notes": {
        get: {
            tags: ["Catatan Upgrade"], summary: "Daftar dan pencarian catatan",
            parameters: [
                keyword("judul atau isi"),
                query("status", "done = selesai, undone = belum selesai", choice(["done", "undone"])),
                priority,
                query("build_id", "Filter konfigurasi", { type: "integer", minimum: 1, maximum: MAX_ID })
            ],
            responses: { 200: data(list("CatatanDetail")), ...errors(400, 401, 500, 503) }
        },
        post: {
            tags: ["Catatan Upgrade"], summary: "Buat catatan",
            requestBody: body("CatatanRequest"),
            responses: { 201: saved("Catatan berhasil dibuat.", ref("CatatanDetail")), ...errors(400, 401, 404, 422, 500, 503) }
        }
    },
    "/notes/{id}": {
        parameters: [noteId],
        get: {
            tags: ["Catatan Upgrade"], summary: "Detail catatan",
            responses: { 200: data(ref("CatatanDetail")), ...errors(400, 401, 404, 500, 503) }
        },
        put: {
            tags: ["Catatan Upgrade"], summary: "Ubah catatan atau tandai selesai",
            requestBody: body("UbahCatatanRequest"),
            responses: { 200: saved("Catatan berhasil diubah.", ref("CatatanDetail")), ...errors(400, 401, 404, 422, 500, 503) }
        },
        delete: {
            tags: ["Catatan Upgrade"], summary: "Hapus catatan",
            responses: { 200: messageOnly("Catatan berhasil dihapus."), ...errors(400, 401, 404, 500, 503) }
        }
    }
};

module.exports = {
    openapi: "3.0.3",
    info: {
        title: "RigPlanner API",
        version: "1.0.0",
        description: [
            "REST API untuk perencanaan konfigurasi PC gaming.",
            "",
            "**Cara mencoba:**",
            "1. Jalankan `POST /auth/register`, lalu `POST /auth/login`.",
            "2. Salin `accessToken` dari response login.",
            "3. Klik **Authorize**, tempel token, lalu coba endpoint lainnya."
        ].join("\n")
    },
    servers: [{ url: "/api/v1" }],
    security: [{ bearerAuth: [] }], // semua endpoint wajib token, kecuali yang ditandai PUBLIC
    tags: ["Server", "Autentikasi", "Komponen", "Konfigurasi", "Item Konfigurasi", "Wishlist", "Catatan Upgrade"].map(name => ({ name })),
    paths,
    components: {
        securitySchemes: { bearerAuth: { type: "http", scheme: "bearer", bearerFormat: "JWT" } },
        schemas,
        responses
    }
};
