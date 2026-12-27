const { PURPOSES, isBlank, isText, checkPrice, checkOptionalText, throwIfErrors } = require("./helpers");

// REQ-26, REQ-27 (dipakai untuk tambah dan ubah, REQ-30)
function validateBuild(body) {
    const { name, purpose, budget, description } = body;
    const errors = {};

    if (isBlank(name)) errors.name = "Nama konfigurasi wajib diisi.";
    else if (!isText(name)) errors.name = "Nama harus berupa teks.";
    else if (name.trim().length > 100) errors.name = "Nama maksimal 100 karakter.";

    if (!PURPOSES.includes(purpose)) errors.purpose = "Tujuan tidak valid.";

    const budgetError = checkPrice(budget, "Anggaran");
    if (budgetError) errors.budget = budgetError;

    const descriptionError = checkOptionalText(description, "Deskripsi", 500);
    if (descriptionError) errors.description = descriptionError;

    throwIfErrors(errors);

    return {
        name: name.trim(),
        purpose,
        budget: Number(budget),
        description: isBlank(description) ? null : description.trim()
    };
}

module.exports = { validateBuild };
