const AppError = require("../utils/AppError");

const CATEGORIES = ["CPU", "Motherboard", "RAM", "GPU", "Storage", "PSU", "Case", "CPU Cooler"];
const PURPOSES = ["GAMING_KOMPETITIF", "GAMING_AAA", "GAMING_STREAMING", "LAINNYA"];
const PRIORITIES = ["TINGGI", "SEDANG", "RENDAH"];

const MAX_PRICE = 999999999999; // Rp999.999.999.999
const MAX_ID = 2147483647; // batas kolom INTEGER PostgreSQL

function isBlank(value) {
    return value === undefined || value === null || String(value).trim() === "";
}

function isText(value) {
    return typeof value === "string";
}

// Angka > 0, boleh desimal. Menerima angka atau teks angka; true, [5], dan Infinity ditolak.
function isPositiveNumber(value) {
    if (typeof value !== "number" && !isText(value)) return false;
    return Number.isFinite(Number(value)) && Number(value) > 0;
}

// Bilangan bulat > 0 yang masih bisa disimpan dengan tepat oleh JavaScript
function isPositiveInt(value) {
    return isPositiveNumber(value) && Number.isSafeInteger(Number(value));
}

function isId(value) {
    return isPositiveInt(value) && Number(value) <= MAX_ID;
}

// Harga, anggaran, dan target harga. Mengembalikan pesan galat, atau null jika valid.
function checkPrice(value, label) {
    if (!isPositiveNumber(value) || !Number.isInteger(Number(value))) return `${label} harus bilangan bulat lebih dari 0.`;
    if (Number(value) > MAX_PRICE) return `${label} maksimal Rp999.999.999.999.`;
    return null;
}

// Teks yang boleh kosong. Mengembalikan pesan galat, atau null jika valid.
function checkOptionalText(value, label, max) {
    if (isBlank(value)) return null;
    if (!isText(value)) return `${label} harus berupa teks.`;
    if (value.length > max) return `${label} maksimal ${max.toLocaleString("id-ID")} karakter.`;
    return null;
}

// Lempar 422 jika ada galat per kolom
function throwIfErrors(errors) {
    if (Object.keys(errors).length > 0) {
        throw new AppError(422, "VALIDATION_ERROR", "Data yang dikirim tidak valid.", errors);
    }
}

module.exports = {
    CATEGORIES, PURPOSES, PRIORITIES, MAX_ID, MAX_PRICE,
    isBlank, isText, isPositiveNumber, isPositiveInt, isId,
    checkPrice, checkOptionalText, throwIfErrors
};
