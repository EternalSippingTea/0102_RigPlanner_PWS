const express = require("express");
const openapi = require("../docs/openapi");

const router = express.Router();

// File tampilan Swagger UI diambil dari CDN, karena Vercel tidak menyajikan
// file statis dari node_modules (express.static diabaikan).
const SWAGGER_UI = "https://cdn.jsdelivr.net/npm/swagger-ui-dist@5.36.0";

const page = `<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>RigPlanner API - Swagger UI</title>
    <link rel="stylesheet" href="${SWAGGER_UI}/swagger-ui.css">
</head>
<body>
    <div id="swagger-ui">Memuat dokumentasi...</div>
    <script src="${SWAGGER_UI}/swagger-ui-bundle.js"></script>
    <script>
        SwaggerUIBundle({
            url: "/api-docs.json",
            dom_id: "#swagger-ui",
            persistAuthorization: true
        });
    </script>
</body>
</html>`;

// GET /api-docs: Swagger UI
router.get("/api-docs", (req, res) => {
    res.type("html").send(page);
});

// GET /api-docs.json: dokumen OpenAPI yang dibaca Swagger UI
router.get("/api-docs.json", (req, res) => {
    res.json(openapi);
});

module.exports = router;
