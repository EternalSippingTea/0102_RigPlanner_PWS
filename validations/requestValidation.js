const AppError = require("../utils/AppError");
const { isText, isId, MAX_ID } = require("./helpers");

const invalidParam = () => new AppError(400, "BAD_REQUEST", "Parameter tidak valid.");

// :id dan :itemId di URL harus bilangan bulat yang muat di kolom INTEGER
function validateIdParam(req, res, next, value) {
    if (!isId(value)) throw invalidParam();
    next();
}

// Parameter setelah "?": tidak boleh dikirim dua kali (?q=a&q=b), build_id dan page harus wajar
function validateQuery(req, res, next) {
    const { build_id, page } = req.query;

    if (!Object.values(req.query).every(isText)) throw invalidParam();
    if (build_id && !isId(build_id)) throw invalidParam();
    if (parseInt(page, 10) > MAX_ID) throw invalidParam();
    next();
}

module.exports = { validateIdParam, validateQuery };
