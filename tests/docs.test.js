const test = require("node:test");
const assert = require("node:assert");

const openapi = require("../docs/openapi");
const api = require("../routes/api");

const METHODS = ["get", "post", "put", "delete"];

// Contoh hasil: "GET /builds/{id}"
function documentedEndpoints() {
    return Object.entries(openapi.paths)
        .filter(([path]) => path !== "/health") // berada di index.js, bukan di routes/api.js
        .flatMap(([path, item]) => METHODS.filter(m => item[m]).map(m => `${m.toUpperCase()} ${path}`))
        .sort();
}

function actualEndpoints() {
    return api.stack
        .filter(layer => layer.route)
        .flatMap(({ route }) => Object.keys(route.methods)
            .map(m => `${m.toUpperCase()} ${route.path.replace(/:(\w+)/g, "{$1}")}`))
        .sort();
}

test("Swagger memuat semua endpoint di routes/api.js", () => {
    assert.deepStrictEqual(documentedEndpoints(), actualEndpoints());
});

test("Hanya register, login, refresh, dan health yang tanpa token di Swagger", () => {
    const open = Object.entries(openapi.paths)
        .flatMap(([path, item]) => METHODS.filter(m => item[m]?.security?.length === 0).map(() => path))
        .sort();
    assert.deepStrictEqual(open, ["/auth/login", "/auth/refresh", "/auth/register", "/health"]);
});
