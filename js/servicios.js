/**
 * STIN TECH - Servicios e Interactividad
 * Código en JavaScript nativo para manejar el componente de Acordeón
 */

// Esperar a que el documento HTML esté completamente cargado en el navegador
document.addEventListener('DOMContentLoaded', function () {
    
    // 1. Seleccionar todos los encabezados interactivos del acordeón
    const botonesAcordeon = document.querySelectorAll('.acordeon-titulo');

    // 2. Recorrer cada botón y asignarle el evento de clic
    botonesAcordeon.forEach(function (boton) {
        boton.addEventListener('click', function () {
            
            // Obtener el contenedor padre (.acordeon-item)
            const itemActual = this.parentElement;
            
            // Alternar la clase 'activo' para desplegar u ocultar el contenido
            itemActual.classList.toggle('activo');

            // Actualizar atributo de accesibilidad para lectores de pantalla
            const estaActivo = itemActual.classList.contains('activo');
            this.setAttribute('aria-expanded', estaActivo);
        });
    });
});
