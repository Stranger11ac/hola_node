$(document).ready(function () {
    const cont = $("#usuarios");

    // Función para mostrar usuario
    function mostrarUsuario(u) {
        cont.append(`<p>${u.id}. ${u.name} (${u.email})</p>`);
    }

    // Cargar usuarios existentes
    $.getJSON("/usuarios", function (data) {
        data.forEach(mostrarUsuario);
    });

    // Conectarse al WebSocket
    const socket = new WebSocket("ws://localhost:3000/ws");

    socket.onmessage = function (event) {
        const msg = JSON.parse(event.data);

        if (msg.type === "nuevo_usuario") {
            mostrarUsuario(msg.data);
        } else if (msg.type === "mensaje") {
            cont.append(`<p><i>${msg.data}</i></p>`);
        }
    };

    // Agregar usuario vía POST
    $("#agregar").click(function () {
        const name = $("#name").val();
        const email = $("#email").val();
        if (!name || !email) return alert("Llena todos los campos");

        $.ajax({
            url: "/usuarios",
            method: "POST",
            contentType: "application/json",
            data: JSON.stringify({ name, email }),
            success: function (res) {
                $("#name").val("");
                $("#email").val("");
            },
            error: function (err) {
                console.error(err);
            },
        });
    });
});
