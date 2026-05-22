// Función flecha principal que se ejecuta al hacer clic
document.getElementById('btnComparar').addEventListener('click', () => {
    
    // Obtener valores y convertirlos a enteros
    const n1 = parseInt(document.getElementById('numero1').value);
    const n2 = parseInt(document.getElementById('numero2').value);
    const contenedorResultado = document.getElementById('resultado');

    // Función flecha interna para actualizar el texto y los estilos de Tailwind
    const mostrarMensaje = (mensaje, colorClase) => {
        contenedorResultado.innerText = mensaje;
        contenedorResultado.className = `text-center font-semibold text-lg ${colorClase}`;
    };

    // Validar que ambos campos contengan números enteros
    if (isNaN(n1) || isNaN(n2)) {
        mostrarMensaje("Por favor, introduce dos números enteros.", "text-red-500");
        return;
    }

    // Comparar los números usando la función auxiliar
    if (n1 > n2) {
        mostrarMensaje(`El mayor es: ${n1}`, "text-green-600");
    } else if (n2 > n1) {
        mostrarMensaje(`El mayor es: ${n2}`, "text-green-600");
    } else {
        mostrarMensaje("Ambos números son iguales.", "text-blue-600");
    }
});


