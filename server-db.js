const express = require("express");
const http = require("http");
const WebSocket = require("ws");
const bodyParser = require("body-parser");
const client = require("./db");

const app = express();
const server = http.createServer(app);
const wss = new WebSocket.Server({ server, path: "/ws" });

// Middleware
app.use(express.static("public"));
app.use(bodyParser.json());

// Ruta para obtener usuarios
app.get("/usuarios", async (req, res) => {
    try {
        const result = await client.query("SELECT * FROM usuarios ORDER BY id ASC");
        res.json(result.rows);
    } catch (err) {
        console.error(err);
        res.status(500).send("Error en la consulta");
    }
});

// Ruta para agregar usuario
app.post("/usuarios", async (req, res) => {
    const { name, email } = req.body;
    try {
        const result = await client.query("INSERT INTO usuarios(name, email) VALUES($1, $2) RETURNING *", [name, email]);
        const nuevoUsuario = result.rows[0];

        // Enviar nuevo usuario a todos los clientes conectados vía WebSocket
        wss.clients.forEach((ws) => {
            if (ws.readyState === WebSocket.OPEN) {
                ws.send(JSON.stringify({ type: "nuevo_usuario", data: nuevoUsuario }));
            }
        });

        res.json(nuevoUsuario);
    } catch (err) {
        console.error(err);
        res.status(500).send("Error al agregar usuario");
    }
});

// Conexión WebSocket
wss.on("connection", (ws) => {
    console.log("Cliente conectado ✅");
    ws.send(JSON.stringify({ type: "mensaje", data: "Bienvenido al WebSocket!" }));
});

const PORT = 3000;
server.listen(PORT, () => console.log(`Servidor en http://localhost:${PORT}`));
