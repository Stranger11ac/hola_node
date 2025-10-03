const { Client } = require("pg");

const client = new Client({
    host: "localhost",
    port: 5432,
    user: "postgres", // tu usuario
    password: "L0c4lP$SS", // tu contraseña
    database: "nodedb", // tu base de datos
});

client
    .connect()
    .then(() => console.log("✅ Conectado a PostgreSQL"))
    .catch((err) => console.error("❌ Error de conexión", err));

module.exports = client;
