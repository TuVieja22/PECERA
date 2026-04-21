// Capturar elementos del DOM
const btnFeed = document.getElementById('btn-feed');
const btnHeater = document.getElementById('btn-heater');
const toggleVacation = document.getElementById('toggle-vacation');
const tempValue = document.getElementById('temp-val');

// Evento: Botón de Alimentar
btnFeed.addEventListener('click', () => {
    // Aquí es donde haremos el POST al backend (Node/PHP)
    // fetch('/api/feed', { method: 'POST' });
    
    // Animación visual para el usuario
    const originalText = btnFeed.innerText;
    btnFeed.innerText = "¡Comida dispensada!";
    btnFeed.style.backgroundColor = "#2a9d8f"; // Cambia a verde
    
    setTimeout(() => {
        btnFeed.innerText = originalText;
        btnFeed.style.backgroundColor = "var(--secondary)"; // Vuelve al color original
    }, 3000);
});

// Evento: Botón de Calefactor
let heaterOn = false;
btnHeater.addEventListener('click', () => {
    heaterOn = !heaterOn;
    if (heaterOn) {
        btnHeater.innerText = "Apagar Calefactor";
        btnHeater.style.backgroundColor = "#e63946"; // Rojo para indicar calor
        btnHeater.style.color = "white";
    } else {
        btnHeater.innerText = "Encender Manualmente";
        btnHeater.style.backgroundColor = "transparent";
        btnHeater.style.color = "var(--secondary)";
    }
});

// Evento: Modo Vacaciones
toggleVacation.addEventListener('change', (e) => {
    if(e.target.checked) {
        alert("Modo Vacaciones Activado. El sistema automatizará todos los procesos según los rangos óptimos predefinidos.");
        // Deshabilitar botones manuales para evitar conflicto
        btnFeed.disabled = true;
        btnHeater.disabled = true;
    } else {
        alert("Modo Vacaciones Desactivado. Control manual restaurado.");
        btnFeed.disabled = false;
        btnHeater.disabled = false;
    }
});

// Simulación de actualización de datos en tiempo real (Polling del Backend)
setInterval(() => {
    // Simula una variación mínima de temperatura como la vida real
    let currentTemp = parseFloat(tempValue.innerText);
    let variation = (Math.random() * 0.2 - 0.1).toFixed(1); 
    let newTemp = (currentTemp + parseFloat(variation)).toFixed(1);
    
    tempValue.innerText = `${newTemp} °C`;
    
    // Actualiza la hora de "Última actualización"
    const now = new Date();
    document.getElementById('last-update').innerText = now.toLocaleTimeString();
    
}, 5000); // Se actualiza cada 5 segundos