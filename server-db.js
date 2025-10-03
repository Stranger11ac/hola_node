const express = require("express");
const client = require("./db"); // importamos la conexión

const app = express();
app.use(express.json());

// Ruta de prueba para leer datos
app.get("/usuarios", async (req, res) => {
    try {
        const result = await client.query("SELECT * FROM usuarios");
        res.json(result.rows);
    } catch (err) {
        console.error(err);
        res.status(500).send("Error en la consulta");
    }
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
