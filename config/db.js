const db = require("../models");

async function connectDatabase() {
    try {
        await db.sequelize.authenticate();
        console.log("Database connected successfully");

        // Di production hanya membuat tabel yang belum ada, tanpa mengubah tabel yang sudah berisi data
        await db.sequelize.sync({ alter: process.env.NODE_ENV !== "production" });
        console.log("Database synchronized");
    } catch (err) {
        console.error("Database connection failed:", err.message);
        throw err;
    }
}

module.exports = connectDatabase;
