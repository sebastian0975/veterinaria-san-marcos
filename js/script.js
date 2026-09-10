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

        if (nombre === "") {
            mensaje.textContent = "Debe ingresar el nombre del dueño.";
            return;
        }

        if (mascota === "") {
            mensaje.textContent = "Debe ingresar el nombre de la mascota.";
            return;
        }

        if (email === "") {
            mensaje.textContent = "Debe ingresar un correo electrónico.";
            return;
        }

        if (!email.includes("@")) {
            mensaje.textContent = "Ingrese un correo electrónico válido.";
            return;
        }

        if (fecha === "") {
            mensaje.textContent = "Debe seleccionar una fecha.";
            return;
        }

        if (servicio === "") {
            mensaje.textContent = "Debe seleccionar un servicio.";
            return;
        }

        if (motivo === "") {
            mensaje.textContent = "Debe ingresar el motivo de la consulta.";
            return;
        }

        mensaje.textContent = "Solicitud de cita enviada correctamente.";

        formulario.reset();

    });

}