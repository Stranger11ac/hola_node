const express = require("express");
const http = require("http");
const WebSocket = require("ws");

const app = express();
const server = http.createServer(app);
const wss = new WebSocket.Server({ server });

// Servir archivos estáticos
app.use(express.static("public"));

// Conexión WebSocket
wss.on("connection", (ws) => {
    console.log("Cliente conectado ✅");

    // Mandar un mensaje al cliente cuando se conecta
    ws.send("¡Bienvenido al WebSocket! 🎉");

    // Escuchar mensajes desde el cliente
    ws.on("message", (msg) => {
        console.log("Mensaje del cliente:", msg.toString());

        // Responder al cliente
        ws.send("Servidor recibió: " + msg);
    });
});

// Iniciar servidor HTTP + WS
const PORT = 3000;
server.listen(PORT, () => {
    console.log(`Servidor en http://localhost:${PORT}`);
});
