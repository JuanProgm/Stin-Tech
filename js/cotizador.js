document.addEventListener("DOMContentLoaded", function () {
    // Tarifas base y tiempos estimados por servicio
    const precios = {
        desarrollo: 1200,
        cloud: 900,
        automatizacion: 600,
        ciberseguridad: 800
    };

    const tiempos = {
        desarrollo: "3 a 4 semanas",
        cloud: "2 a 3 semanas",
        automatizacion: "1 a 2 semanas",
        ciberseguridad: "2 semanas"
    };

    const multiplicadores = {
        pequena: 1.0,
        mediana: 1.3,
        grande: 1.6
    };

    // Estado del formulario
    const datos = {
        nombre: "",
        correo: "",
        telefono: "",
        mensaje: ""
    };

    // Elementos del DOM
    const selectServicio = document.querySelector("#servicio");
    const selectEmpresa = document.querySelector("#tipo-empresa");
    const spanPrecio = document.querySelector("#precio-estimado");
    const spanTiempo = document.querySelector("#tiempo-estimado");
    const formContacto = document.querySelector("#formulario-contacto");

    const inputNombre = document.querySelector("#nombre");
    const inputCorreo = document.querySelector("#correo");
    const inputTelefono = document.querySelector("#telefono");
    const inputMensaje = document.querySelector("#mensaje");

    function leerTexto(e) {
        datos[e.target.id] = e.target.value;
    }

    inputNombre.addEventListener("input", leerTexto);
    inputCorreo.addEventListener("input", leerTexto);
    inputTelefono.addEventListener("input", leerTexto);
    inputMensaje.addEventListener("input", leerTexto);

    function actualizarCotizacion() {
        const servicioElegido = selectServicio.value;
        const tamanoElegido = selectEmpresa.value;

        const precioBase = precios[servicioElegido];
        const factor = multiplicadores[tamanoElegido];
        const totalEstimado = Math.round(precioBase * factor);

        spanPrecio.textContent = "$" + totalEstimado.toLocaleString() + " USD";
        spanTiempo.textContent = tiempos[servicioElegido];
    }

    selectServicio.addEventListener("change", actualizarCotizacion);
    selectEmpresa.addEventListener("change", actualizarCotizacion);

    // Crear alerta en el DOM y quitarla despues de 5 segundos
    function mostrarAlerta(mensaje, esError) {
        const alertaPrevia = formContacto.querySelector(".alerta");
        if (alertaPrevia) {
            alertaPrevia.remove();
        }

        const alerta = document.createElement("P");
        alerta.textContent = mensaje;
        alerta.classList.add("alerta");

        if (esError) {
            alerta.classList.add("mensaje-error");
        } else {
            alerta.classList.add("mensaje-exito");
        }

        formContacto.appendChild(alerta);

        setTimeout(function () {
            alerta.remove();
        }, 5000);
    }

    // Validar campos y procesar envio
    formContacto.addEventListener("submit", function (evento) {
        evento.preventDefault();

        const nombre = datos.nombre.trim();
        const correo = datos.correo.trim();
        const telefono = datos.telefono.trim();
        const mensaje = datos.mensaje.trim();

        if (nombre === "" || correo === "" || telefono === "" || mensaje === "") {
            mostrarAlerta("Todos los campos son obligatorios para enviar tu solicitud.", true);
            return;
        }

        const textoServicio = selectServicio.options[selectServicio.selectedIndex].textContent;
        const precioActual = spanPrecio.textContent;

        mostrarAlerta(
            "¡Gracias, " + nombre + "! Tu solicitud para \"" + textoServicio + "\" (" + precioActual + ") fue registrada correctamente.",
            false
        );

        formContacto.reset();
        datos.nombre = "";
        datos.correo = "";
        datos.telefono = "";
        datos.mensaje = "";
        actualizarCotizacion();
    });

    actualizarCotizacion();
});
