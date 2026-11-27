document.addEventListener('DOMContentLoaded', function () {
    const botonesAcordeon = document.querySelectorAll('.acordeon-titulo');

    botonesAcordeon.forEach(function (boton) {
        boton.addEventListener('click', function () {
            const itemActual = this.parentElement;
            itemActual.classList.toggle('activo');

            const estaActivo = itemActual.classList.contains('activo');
            this.setAttribute('aria-expanded', estaActivo);
        });
    });
});
