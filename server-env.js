// server.js
import express from "express";
import http from "http";
import { WebSocketServer } from "ws";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const server = http.createServer(app);
const wss = new WebSocketServer({ server, path: "/ws" });

const PORT = process.env.WS_PORT || 3000;

// WebSocket
wss.on("connection", (ws) => {
    console.log("Cliente conectado ✅");
    ws.send("Hola desde WebSocket (Node.js)");

    ws.on("message", (msg) => {
        console.log("Mensaje recibido:", msg.toString());
    });
});

// Arrancar servidor
server.listen(PORT, () => {
    console.log(`Servidor WS escuchando en ws://localhost:${PORT}`);
});
