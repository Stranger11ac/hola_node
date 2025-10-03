$(document).ready(function () {
    // Conectarse al servidor WebSocket
    const socket = new WebSocket("ws://localhost:3000");

    // Cuando el servidor manda un mensaje
    socket.onmessage = function (event) {
        $("#mensajes").append("<p><b>Servidor:</b> " + event.data + "</p>");
    };

    // Cuando hago clic en el botón
    $("#btn").click(function () {
        const mensaje = "Hola desde el navegador con jQuery!";
        socket.send(mensaje);
        $("#mensajes").append("<p><b>Cliente:</b> " + mensaje + "</p>");
    });
});
