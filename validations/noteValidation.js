const { PRIORITIES, isBlank, isText, isPositiveInt, checkOptionalText, throwIfErrors } = require("./helpers");

// REQ-58
function validateCreateNote(body) {
    const errors = {};
    if (!isPositiveInt(body.build_id)) errors.build_id = "Konfigurasi wajib dipilih.";
    const data = checkFields(body, errors);
    throwIfErrors(errors);
    return { build_id: Number(body.build_id), ...data };
}

// REQ-61: ubah judul, isi, prioritas, dan status selesai
function validateUpdateNote(body) {
    const errors = {};
    const data = checkFields(body, errors);
    if (body.is_done !== undefined && typeof body.is_done !== "boolean") {
        errors.is_done = "Status selesai harus true atau false.";
    }
    throwIfErrors(errors);
    if (body.is_done !== undefined) data.is_done = body.is_done;
    return data;
}

function checkFields(body, errors) {
    const { title, content, priority } = body;

    if (isBlank(title)) errors.title = "Judul wajib diisi.";
    else if (!isText(title)) errors.title = "Judul harus berupa teks.";
    else if (title.trim().length > 100) errors.title = "Judul maksimal 100 karakter.";

    const contentError = checkOptionalText(content, "Isi", 1000);
    if (contentError) errors.content = contentError;

    if (!PRIORITIES.includes(priority)) errors.priority = "Prioritas tidak valid.";

    return {
        title: isText(title) ? title.trim() : title,
        content: isText(content) && !isBlank(content) ? content.trim() : null,
        priority
    };
}

module.exports = { validateCreateNote, validateUpdateNote };
