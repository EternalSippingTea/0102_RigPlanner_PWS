// Pengolah teks yang dipakai bersama oleh validations/ dan services/

// "am5" dan "LGA 1700" disamakan menjadi "AM5" dan "LGA1700"
function normalizeSocket(value) {
    return String(value ?? "").replace(/\s+/g, "").toUpperCase();
}

// Pada LIKE, "%" dan "_" berarti "karakter apa saja". Diberi "\" agar dibaca sebagai huruf biasa,
// supaya nama "Buil_" tidak dianggap sama dengan "Build".
function escapeLike(text) {
    return text.replace(/[\\%_]/g, "\\$&");
}

// Ubah parameter ?q= menjadi pola pencarian. null = tidak mencari.
function toKeyword(q) {
    return q && q.trim() ? `%${escapeLike(q.trim())}%` : null;
}

module.exports = { normalizeSocket, escapeLike, toKeyword };
