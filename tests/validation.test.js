// Uji validasi input yang salah. Jalankan: npm test   (tidak butuh database)

const test = require("node:test");
const assert = require("node:assert");
const { validateRegister } = require("../validations/authValidation");
const { validateBuild } = require("../validations/buildValidation");
const { checkQuantity } = require("../validations/buildItemValidation");
const { validateComponent } = require("../validations/componentValidation");
const { validateQuery, validateIdParam } = require("../validations/requestValidation");
const { escapeLike, toKeyword } = require("../utils/text");

const build = { name: "PC", purpose: "LAINNYA", budget: 1000 };
const cpu = { category: "CPU", name: "A", brand: "B", price: 1000, specs: { socket: "AM5", tdp_watt: 65 } };
const user = { name: "A", email: "a@b.co", password: "abcd1234", confirmPassword: "abcd1234" };

// Pastikan fungsi menolak dengan status tertentu dan menyebut kolom yang salah
function assertRejected(fn, status, field) {
    assert.throws(fn, err => err.status === status && (!field || Boolean(err.errors[field])));
}

test("1. Anggaran: true, [5], 0, desimal, dan di atas batas ditolak", () => {
    for (const budget of [true, [5], 0, -1, 1.5, "abc", null, 1000000000000, 1e21]) {
        assertRejected(() => validateBuild({ ...build, budget }), 422, "budget");
    }
});

test("2. Anggaran: batas maksimal dan teks angka diterima", () => {
    assert.strictEqual(validateBuild({ ...build, budget: 999999999999 }).budget, 999999999999);
    assert.strictEqual(validateBuild({ ...build, budget: "5000" }).budget, 5000);
});

test("3. Deskripsi: objek dan teks terlalu panjang ditolak, kosong diterima", () => {
    assertRejected(() => validateBuild({ ...build, description: { a: 1 } }), 422, "description");
    assertRejected(() => validateBuild({ ...build, description: "x".repeat(501) }), 422, "description");
    assertRejected(() => validateComponent({ ...cpu, description: "x".repeat(1001) }), 422, "description");
    assert.strictEqual(validateBuild({ ...build, description: " " }).description, null);
});

test("4. Spesifikasi: Infinity, true, objek, dan socket terlalu panjang ditolak", () => {
    for (const tdp_watt of ["Infinity", true, [5], 0]) {
        assertRejected(() => validateComponent({ ...cpu, specs: { socket: "AM5", tdp_watt } }), 422, "specs.tdp_watt");
    }
    for (const socket of [{ a: 1 }, 1700, "x".repeat(51)]) {
        assertRejected(() => validateComponent({ ...cpu, specs: { socket, tdp_watt: 65 } }), 422, "specs.socket");
    }
});

test("5. Jumlah: true, null, dan di luar batas ditolak", () => {
    for (const quantity of [true, null, 0, 5, 1.5]) {
        assertRejected(() => checkQuantity("RAM", quantity), 422, "quantity");
    }
    assert.strictEqual(checkQuantity("RAM", 4), 4);
    assert.strictEqual(checkQuantity("CPU", undefined), 1);
});

test("6. Register: spasi di ujung email diterima, password di atas 72 byte ditolak", () => {
    assert.doesNotThrow(() => validateRegister({ ...user, email: " a@b.co " }));
    const password = "a1".repeat(37);
    assertRejected(() => validateRegister({ ...user, password, confirmPassword: password }), 422, "password");
});

test("7. ID di URL dan parameter query yang tidak wajar ditolak", () => {
    for (const id of ["abc", "0", "1.5", "99999999999"]) {
        assertRejected(() => validateIdParam({}, {}, () => {}, id), 400);
    }
    for (const query of [{ q: ["a", "b"] }, { build_id: "abc" }, { page: "99999999999" }]) {
        assertRejected(() => validateQuery({ query }, {}, () => {}), 400);
    }
    assert.doesNotThrow(() => validateQuery({ query: { q: "rtx", build_id: "1", page: "2" } }, {}, () => {}));
});

test("8. Karakter % dan _ dibaca sebagai huruf biasa saat mencari", () => {
    assert.strictEqual(escapeLike("Buil_ 100%"), "Buil\\_ 100\\%");
    assert.strictEqual(toKeyword(" rtx "), "%rtx%");
    assert.strictEqual(toKeyword("  "), null);
});
