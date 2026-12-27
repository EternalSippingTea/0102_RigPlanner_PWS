const { CATEGORIES, isBlank, isText, isPositiveNumber, checkPrice, checkOptionalText, throwIfErrors } = require("./helpers");
const { normalizeSocket } = require("../utils/text");

const MAX_SOCKET_LENGTH = 50;

// Field spesifikasi wajib per kategori (Kamus Data A.5.7).
// "socket" = teks yang dirapikan, array = pilihan tetap, "number" = angka > 0
const SPEC_FIELDS = {
    "CPU": { socket: "socket", tdp_watt: "number" },
    "Motherboard": { socket: "socket", ram_type: ["DDR4", "DDR5"], form_factor: ["ATX", "mATX", "ITX"] },
    "RAM": { ram_type: ["DDR4", "DDR5"], capacity_gb: "number" },
    "GPU": { tdp_watt: "number", length_mm: "number" },
    "Storage": { storage_type: ["SSD", "HDD"], capacity_gb: "number" },
    "PSU": { wattage: "number" },
    "Case": { max_gpu_length_mm: "number" },
    "CPU Cooler": {}
};

// Cek dan rapikan specs sesuai kategori. Mengembalikan specs bersih (angka sudah jadi Number).
function checkSpecs(category, specs, errors) {
    const rules = SPEC_FIELDS[category];
    const clean = {};
    const input = specs && typeof specs === "object" ? specs : {};

    for (const [field, rule] of Object.entries(rules)) {
        const value = input[field];
        const key = `specs.${field}`;

        if (isBlank(value)) {
            errors[key] = "Wajib diisi.";
        } else if (rule === "number") {
            if (isPositiveNumber(value)) clean[field] = Number(value);
            else errors[key] = "Harus berupa angka lebih dari 0.";
        } else if (Array.isArray(rule)) {
            if (rule.includes(value)) clean[field] = value;
            else errors[key] = `Harus salah satu dari: ${rule.join(", ")}.`;
        } else if (!isText(value)) {
            errors[key] = "Harus berupa teks.";
        } else {
            clean[field] = normalizeSocket(value);
            if (clean[field].length > MAX_SOCKET_LENGTH) errors[key] = `Maksimal ${MAX_SOCKET_LENGTH} karakter.`;
        }
    }
    return clean;
}

// REQ-18, REQ-19. Mengembalikan data yang siap disimpan.
function validateComponent(body) {
    const { category, name, brand, price, description, specs } = body;
    const errors = {};

    if (!CATEGORIES.includes(category)) errors.category = "Kategori tidak valid.";

    if (isBlank(name)) errors.name = "Nama wajib diisi.";
    else if (!isText(name)) errors.name = "Nama harus berupa teks.";
    else if (name.trim().length > 150) errors.name = "Nama maksimal 150 karakter.";

    if (isBlank(brand)) errors.brand = "Merek wajib diisi.";
    else if (!isText(brand)) errors.brand = "Merek harus berupa teks.";
    else if (brand.trim().length > 50) errors.brand = "Merek maksimal 50 karakter.";

    const priceError = checkPrice(price, "Harga");
    if (priceError) errors.price = priceError;

    const descriptionError = checkOptionalText(description, "Deskripsi", 1000);
    if (descriptionError) errors.description = descriptionError;

    const cleanSpecs = errors.category ? {} : checkSpecs(category, specs, errors);

    throwIfErrors(errors);

    return {
        category,
        name: name.trim(),
        brand: brand.trim(),
        price: Number(price),
        description: isBlank(description) ? null : description.trim(),
        specs: cleanSpecs
    };
}

module.exports = { validateComponent };
