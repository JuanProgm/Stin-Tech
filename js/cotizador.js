/**
 * STIN TECH - Cotizador Sencillo y Formulario de Contacto
 * Lógica básica en JavaScript (Nivel DAW / Principiante)
 */

// 1. Variables con precios base y tiempos por servicio
var precios = {
    desarrollo: 1200,
    cloud: 900,
    automatizacion: 600,
    ciberseguridad: 800
};

var tiempos = {
    desarrollo: "3 a 4 semanas",
    cloud: "2 a 3 semanas",
    automatizacion: "1 a 2 semanas",
    ciberseguridad: "2 semanas"
};

// Multiplicador según el tamaño de la empresa
var multiplicadores = {
    pequena: 1.0,
    mediana: 1.3,
    grande: 1.6
};

// 2. Referencias a los elementos del formulario
var selectServicio = document.getElementById('servicio');
var selectEmpresa = document.getElementById('tipo-empresa');
var spanPrecio = document.getElementById('precio-estimado');
var spanTiempo = document.getElementById('tiempo-estimado');
var formContacto = document.getElementById('formulario-contacto');
var avisoExito = document.getElementById('mensaje-exito');

// 3. Función para calcular el estimado en pantalla
function actualizarCotizacion() {
    var servicioElegido = selectServicio.value;
    var tamanoElegido = selectEmpresa.value;

    var precioBase = precios[servicioElegido];
    var factor = multiplicadores[tamanoElegido];
    var totalEstimado = Math.round(precioBase * factor);

    // Actualizar el texto en el HTML
    spanPrecio.textContent = "$" + totalEstimado.toLocaleString() + " USD";
    spanTiempo.textContent = tiempos[servicioElegido];
}

// 4. Asignar eventos 'change' a los selectores
selectServicio.addEventListener('change', actualizarCotizacion);
selectEmpresa.addEventListener('change', actualizarCotizacion);

// 5. Manejar el envío del formulario sin recargar la página
formContacto.addEventListener('submit', function (evento) {
    evento.preventDefault();
    avisoExito.style.display = 'block';
    formContacto.reset();
    actualizarCotizacion();
});

// Ejecutar el cálculo inicial
actualizarCotizacion();
