const formulario = document.getElementById("formCita");

if (formulario) {

    formulario.addEventListener("submit", function(event) {

        event.preventDefault();

        const nombre = document.getElementById("nombre").value.trim();
        const mascota = document.getElementById("mascota").value.trim();
        const email = document.getElementById("email").value.trim();
        const fecha = document.getElementById("fecha").value;
        const servicio = document.getElementById("servicio").value;
        const motivo = document.getElementById("motivo").value.trim();
        const mensaje = document.getElementById("mensaje");

        mensaje.textContent = "";
        mensaje.style.color = "";

        if (nombre === "") {
            mensaje.textContent = "Error: debe ingresar el nombre del dueño.";
            mensaje.style.color = "red";
            return;
        }

        if (mascota === "") {
            mensaje.textContent = "Error: debe ingresar el nombre de la mascota.";
            mensaje.style.color = "red";
            return;
        }

        if (email === "") {
            mensaje.textContent = "Error: debe ingresar un correo electrónico.";
            mensaje.style.color = "red";
            return;
        }

        if (!email.includes("@") || !email.includes(".")) {
            mensaje.textContent = "Error: ingrese un correo electrónico válido, por ejemplo nombre@correo.cl.";
            mensaje.style.color = "red";
            return;
        }

        if (fecha === "") {
            mensaje.textContent = "Error: debe seleccionar una fecha para la cita.";
            mensaje.style.color = "red";
            return;
        }

        if (servicio === "") {
            mensaje.textContent = "Error: debe seleccionar uno de los servicios disponibles.";
            mensaje.style.color = "red";
            return;
        }

        if (motivo === "") {
            mensaje.textContent = "Error: debe ingresar el motivo de la consulta.";
            mensaje.style.color = "red";
            return;
        }

        mensaje.textContent = "Solicitud de cita enviada correctamente.";
        mensaje.style.color = "green";

        formulario.reset();

    });

}