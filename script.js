// Constantes fijas de la norma ISDB-Tb
const CONST_SIMBOLO = 8 / 21;
const EFICIENCIA_RS = 188 / 204;

// Función principal que se ejecuta cada vez que el usuario cambia un valor
function calcularTDT() {
    // 1. Obtener el valor global del intervalo de guarda
    const alfa = parseFloat(document.getElementById('guardInterval').value);

    // 2. Leer la cantidad de segmentos de cada capa
    const segA = parseInt(document.getElementById('seg-A').value) || 0;
    const segB = parseInt(document.getElementById('seg-B').value) || 0;
    const segC = parseInt(document.getElementById('seg-C').value) || 0;

    // 3. Validar la restricción máxima de la norma (13 segmentos útiles)
    const totalSegmentos = segA + segB + segC;
    const spanSegmentos = document.getElementById('total-segmentos');
    const mensajeError = document.getElementById('mensaje-error');

    spanSegmentos.textContent = totalSegmentos;

    if (totalSegmentos > 13) {
        // Bloquear cálculo si hay error
        spanSegmentos.classList.add('alerta-error');
        mensajeError.style.display = 'block';
        document.getElementById('tasa-A').textContent = "0.00";
        document.getElementById('tasa-B').textContent = "0.00";
        document.getElementById('tasa-C').textContent = "0.00";
        document.getElementById('total-tasa').textContent = "0.00";
        return; // Detiene la ejecución de la función
    } else {
        // Restaurar estado normal si los segmentos están dentro del límite
        spanSegmentos.classList.remove('alerta-error');
        mensajeError.style.display = 'none';
    }

    // 4. Calcular tasa por capa usando la ecuación de Capa Física
    const tasaA = calcularCapa(segA, 'mod-A', 'rc-A', alfa);
    const tasaB = calcularCapa(segB, 'mod-B', 'rc-B', alfa);
    const tasaC = calcularCapa(segC, 'mod-C', 'rc-C', alfa);

    // 5. Mostrar los resultados individuales en la tabla (con 2 decimales)
    document.getElementById('tasa-A').textContent = tasaA.toFixed(2);
    document.getElementById('tasa-B').textContent = tasaB.toFixed(2);
    document.getElementById('tasa-C').textContent = tasaC.toFixed(2);

    // 6. Calcular y mostrar la Tasa Total del Múltiplex
    const tasaTotal = tasaA + tasaB + tasaC;
    document.getElementById('total-tasa').textContent = tasaTotal.toFixed(2);
}

// Función auxiliar para calcular la ecuación Rb por capa
function calcularCapa(n, idModulacion, idRc, alfa) {
    if (n === 0) return 0; // Si la capa no tiene segmentos, su tasa es 0

    const mod = parseFloat(document.getElementById(idModulacion).value); // log2(M)
    const rc = parseFloat(document.getElementById(idRc).value); // Tasa de código (FEC)

    // Ecuación: Rb = (8/21) * (188/204) * ((Rc * log2(M)) / (1 + alfa)) * n
    const rb = CONST_SIMBOLO * EFICIENCIA_RS * ((rc * mod) / (1 + alfa)) * n;
    
    return rb;
}

// 7. Agregar "Escuchadores de Eventos" a todos los inputs
// Esto hace que la calculadora sea interactiva y en tiempo real
const inputs = document.querySelectorAll('input, select');
inputs.forEach(input => {
    input.addEventListener('change', calcularTDT);
    input.addEventListener('input', calcularTDT); // Para que detecte mientras se escribe con el teclado
});

// Calcular valores iniciales al cargar la página por primera vez
calcularTDT();