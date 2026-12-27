const { PRIORITIES, isBlank, isText, isPositiveInt, checkPrice, checkOptionalText, throwIfErrors } = require("./helpers");

// REQ-51, REQ-52
function validateCreateWishlist(body) {
    const errors = {};
    if (!isPositiveInt(body.component_id)) errors.component_id = "Komponen wajib dipilih.";
    const data = checkFields(body, errors);
    throwIfErrors(errors);
    return { component_id: Number(body.component_id), ...data };
}

// REQ-55: hanya target harga, prioritas, dan catatan yang boleh diubah
function validateUpdateWishlist(body) {
    const errors = {};
    const data = checkFields(body, errors);
    throwIfErrors(errors);
    return data;
}

function checkFields(body, errors) {
    const { target_price, priority, notes } = body;

    const priceError = checkPrice(target_price, "Target harga");
    if (priceError) errors.target_price = priceError;

    if (!PRIORITIES.includes(priority)) errors.priority = "Prioritas tidak valid.";

    const notesError = checkOptionalText(notes, "Catatan", 500);
    if (notesError) errors.notes = notesError;

    return {
        target_price: Number(target_price),
        priority,
        notes: isText(notes) && !isBlank(notes) ? notes.trim() : null
    };
}

module.exports = { validateCreateWishlist, validateUpdateWishlist };
