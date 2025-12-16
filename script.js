/* =============================================
   TP9: Calendario Interactivo - JavaScript
   EEST N.º 1 "Eduardo Ader" - Vicente López
   
   Funcionalidades:
   - Detección de años bisiestos
   - Generación dinámica de días
   - Navegación entre meses
   - Marcado del día actual
   - Marcado de feriados argentinos
   ============================================= */

// ========== CONFIGURACIÓN DE FERIADOS ARGENTINOS 2025 ==========
const feriadosArgentina = {
    // Formato: "YYYY-MM-DD": "Nombre del feriado"
    "2025-01-01": "Año Nuevo",
    "2025-03-03": "Carnaval",
    "2025-03-04": "Carnaval",
    "2025-03-24": "Día de la Memoria",
    "2025-04-02": "Día del Veterano",
    "2025-04-18": "Viernes Santo",
    "2025-05-01": "Día del Trabajador",
    "2025-05-02": "Día del Trabajador (puente)",
    "2025-05-25": "Revolución de Mayo",
    "2025-06-16": "Paso a la Inmortalidad del Gral. Güemes",
    "2025-06-20": "Día de la Bandera",
    "2025-07-09": "Día de la Independencia",
    "2025-08-17": "Paso a la Inmortalidad del Gral. San Martín",
    "2025-10-12": "Día del Respeto a la Diversidad Cultural",
    "2025-11-20": "Día de la Soberanía Nacional",
    "2025-11-21": "Día de la Soberanía (puente)",
    "2025-12-08": "Inmaculada Concepción",
    "2025-12-25": "Navidad",
    // Feriados 2024 (para navegación hacia atrás)
    "2024-01-01": "Año Nuevo",
    "2024-02-12": "Carnaval",
    "2024-02-13": "Carnaval",
    "2024-03-24": "Día de la Memoria",
    "2024-03-29": "Viernes Santo",
    "2024-04-02": "Día del Veterano",
    "2024-05-01": "Día del Trabajador",
    "2024-05-25": "Revolución de Mayo",
    "2024-06-17": "Paso a la Inmortalidad del Gral. Güemes",
    "2024-06-20": "Día de la Bandera",
    "2024-07-09": "Día de la Independencia",
    "2024-08-17": "Paso a la Inmortalidad del Gral. San Martín",
    "2024-10-12": "Día del Respeto a la Diversidad Cultural",
    "2024-11-18": "Día de la Soberanía Nacional",
    "2024-12-08": "Inmaculada Concepción",
    "2024-12-25": "Navidad"
};

// Nombres de los meses en español
const nombresMeses = [
    "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
    "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"
];

// ========== VARIABLES GLOBALES ==========
let currentMonth = new Date().getMonth();
let currentYear = new Date().getFullYear();

// ========== ELEMENTOS DEL DOM ==========
const monthElement = document.getElementById('month');
const yearElement = document.getElementById('year');
const calendarDays = document.getElementById('calendar-days');
const prevButton = document.getElementById('prev-month');
const nextButton = document.getElementById('next-month');
const leapYearInfo = document.getElementById('leap-year-info');
const holidayInfo = document.getElementById('holiday-info');

// ========== FUNCIONES PRINCIPALES ==========

/**
 * Verifica si un año es bisiesto
 * Un año es bisiesto si:
 * - Es divisible por 4 Y no es divisible por 100
 * - O es divisible por 400
 * @param {number} year - El año a verificar
 * @returns {boolean} - true si es bisiesto, false si no
 */
function esBisiesto(year) {
    return (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0);
}

/**
 * Obtiene la cantidad de días en un mes específico
 * @param {number} month - Mes (0-11)
 * @param {number} year - Año
 * @returns {number} - Cantidad de días en el mes
 */
function getDaysInMonth(month, year) {
    const daysPerMonth = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

    // Si es febrero y año bisiesto, devuelve 29
    if (month === 1 && esBisiesto(year)) {
        return 29;
    }

    return daysPerMonth[month];
}

/**
 * Obtiene el día de la semana en que empieza el mes
 * Ajustado para que Lunes = 0, Domingo = 6
 * @param {number} month - Mes (0-11)
 * @param {number} year - Año
 * @returns {number} - Día de la semana (0-6, donde 0 = Lunes)
 */
function getFirstDayOfMonth(month, year) {
    const firstDay = new Date(year, month, 1).getDay();
    // Convertir: Domingo (0) -> 6, Lunes (1) -> 0, etc.
    return firstDay === 0 ? 6 : firstDay - 1;
}

/**
 * Formatea una fecha como string YYYY-MM-DD
 * @param {number} year - Año
 * @param {number} month - Mes (0-11)
 * @param {number} day - Día
 * @returns {string} - Fecha formateada
 */
function formatDate(year, month, day) {
    const m = String(month + 1).padStart(2, '0');
    const d = String(day).padStart(2, '0');
    return `${year}-${m}-${d}`;
}

/**
 * Verifica si una fecha es un feriado
 * @param {string} dateStr - Fecha en formato YYYY-MM-DD
 * @returns {string|null} - Nombre del feriado o null
 */
function getFeriado(dateStr) {
    return feriadosArgentina[dateStr] || null;
}

/**
 * Renderiza el calendario completo
 */
function renderCalendar() {
    // Actualizar header
    monthElement.textContent = nombresMeses[currentMonth];
    yearElement.textContent = currentYear;

    // Limpiar días anteriores
    calendarDays.innerHTML = '';

    // Obtener información del mes
    const daysInMonth = getDaysInMonth(currentMonth, currentYear);
    const firstDay = getFirstDayOfMonth(currentMonth, currentYear);

    // Fecha actual para comparar
    const today = new Date();
    const todayDay = today.getDate();
    const todayMonth = today.getMonth();
    const todayYear = today.getFullYear();

    // Crear celdas vacías para los días antes del primer día del mes
    for (let i = 0; i < firstDay; i++) {
        const emptyCell = document.createElement('div');
        emptyCell.className = 'calendar__day-cell calendar__day--empty';
        calendarDays.appendChild(emptyCell);
    }

    // Crear celdas para cada día del mes
    for (let day = 1; day <= daysInMonth; day++) {
        const dayCell = document.createElement('div');
        dayCell.className = 'calendar__day-cell';
        dayCell.textContent = day;
        dayCell.setAttribute('data-day', day);

        // Crear fecha para este día
        const dateStr = formatDate(currentYear, currentMonth, day);
        dayCell.setAttribute('data-date', dateStr);

        // Calcular posición en la semana (0 = Lunes, 6 = Domingo)
        const dayOfWeek = (firstDay + day - 1) % 7;

        // Marcar fin de semana (Sábado = 5, Domingo = 6)
        if (dayOfWeek === 5 || dayOfWeek === 6) {
            dayCell.classList.add('calendar__day--weekend');
        }

        // Verificar si es feriado
        const feriado = getFeriado(dateStr);
        if (feriado) {
            dayCell.classList.add('calendar__day--holiday');
            dayCell.setAttribute('data-holiday-name', feriado);
        }

        // Marcar día actual
        if (day === todayDay && currentMonth === todayMonth && currentYear === todayYear) {
            dayCell.classList.add('calendar__day--today');
        }

        calendarDays.appendChild(dayCell);
    }

    // Actualizar panel de información
    updateInfoPanel();
}

/**
 * Marca el día actual (función requerida por la consigna)
 * Esta función se llama automáticamente en renderCalendar
 */
function marcarDiaActual() {
    const hoy = new Date();
    const dia = hoy.getDate();
    const mes = hoy.getMonth();
    const anio = hoy.getFullYear();

    // Solo marcar si estamos viendo el mes actual
    if (currentMonth === mes && currentYear === anio) {
        const selector = `.calendar-days [data-day="${dia}"]`;
        const diaActual = document.querySelector(selector);
        if (diaActual) {
            diaActual.classList.add('calendar__day--today');
        }
    }
}

/**
 * Marca los feriados (función requerida por la consigna)
 * Esta función se llama automáticamente en renderCalendar
 */
function marcarFeriados() {
    const dias = document.querySelectorAll('.calendar-days [data-date]');
    dias.forEach((dia) => {
        const feriado = getFeriado(dia.dataset.date);
        if (feriado) {
            dia.classList.add('calendar__day--holiday');
        }
    });
}

/**
 * Actualiza el panel de información
 */
function updateInfoPanel() {
    // Información sobre año bisiesto
    const esBis = esBisiesto(currentYear);
    leapYearInfo.innerHTML = esBis
        ? `🎯 <strong>${currentYear}</strong> es un año bisiesto (febrero tiene 29 días)`
        : `📅 <strong>${currentYear}</strong> no es bisiesto (febrero tiene 28 días)`;

    // Contar feriados del mes actual
    const feriadosDelMes = [];
    const daysInMonth = getDaysInMonth(currentMonth, currentYear);

    for (let day = 1; day <= daysInMonth; day++) {
        const dateStr = formatDate(currentYear, currentMonth, day);
        const feriado = getFeriado(dateStr);
        if (feriado) {
            feriadosDelMes.push(`${day}: ${feriado}`);
        }
    }

    if (feriadosDelMes.length > 0) {
        holidayInfo.innerHTML = `🎉 Feriados en ${nombresMeses[currentMonth]}: ${feriadosDelMes.join(' | ')}`;
    } else {
        holidayInfo.innerHTML = `📆 No hay feriados en ${nombresMeses[currentMonth]}`;
    }
}

/**
 * Navega al mes anterior
 */
function goToPrevMonth() {
    currentMonth--;
    if (currentMonth < 0) {
        currentMonth = 11;
        currentYear--;
    }
    renderCalendar();
}

/**
 * Navega al mes siguiente
 */
function goToNextMonth() {
    currentMonth++;
    if (currentMonth > 11) {
        currentMonth = 0;
        currentYear++;
    }
    renderCalendar();
}

// ========== EVENT LISTENERS ==========
prevButton.addEventListener('click', goToPrevMonth);
nextButton.addEventListener('click', goToNextMonth);

// Navegación con teclado
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') {
        goToPrevMonth();
    } else if (e.key === 'ArrowRight') {
        goToNextMonth();
    }
});

// ========== INICIALIZACIÓN ==========
// Renderizar el calendario cuando se carga la página
document.addEventListener('DOMContentLoaded', () => {
    renderCalendar();
    console.log('📅 Calendario Interactivo cargado correctamente');
    console.log(`📆 Año actual: ${currentYear}`);
    console.log(`🎯 ¿Es bisiesto? ${esBisiesto(currentYear) ? 'Sí' : 'No'}`);
});
