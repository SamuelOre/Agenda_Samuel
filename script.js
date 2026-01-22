// Configuración del calendario para 2026
const year = 2026;
const monthNames = [
    'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
    'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
];
const weekdayNames = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'];

// Almacenar fechas seleccionadas
const selectedDates = new Set();

// Obtener el primer día del mes (0 = Domingo, 6 = Sábado)
function getFirstDayOfMonth(year, month) {
    return new Date(year, month, 1).getDay();
}

// Obtener el número de días en un mes
function getDaysInMonth(year, month) {
    return new Date(year, month + 1, 0).getDate();
}

// Crear un mes individual
function createMonth(monthIndex) {
    const monthContainer = document.createElement('div');
    monthContainer.className = 'month-container';

    // Header del mes
    const monthHeader = document.createElement('div');
    monthHeader.className = 'month-header';
    monthHeader.textContent = monthNames[monthIndex];
    monthContainer.appendChild(monthHeader);

    // Días de la semana
    const weekdaysContainer = document.createElement('div');
    weekdaysContainer.className = 'weekdays';
    weekdayNames.forEach(day => {
        const weekday = document.createElement('div');
        weekday.className = 'weekday';
        weekday.textContent = day;
        weekdaysContainer.appendChild(weekday);
    });
    monthContainer.appendChild(weekdaysContainer);

    // Días del mes
    const daysContainer = document.createElement('div');
    daysContainer.className = 'days';

    let firstDay = getFirstDayOfMonth(year, monthIndex);
    const daysInMonth = getDaysInMonth(year, monthIndex);

    // Ajustar para que la semana empiece en lunes (0=Lun, 6=Dom)
    firstDay = firstDay === 0 ? 6 : firstDay - 1;

    // Agregar espacios vacíos antes del primer día
    for (let i = 0; i < firstDay; i++) {
        const emptyDay = document.createElement('div');
        emptyDay.className = 'day empty';
        daysContainer.appendChild(emptyDay);
    }

    // Agregar los días del mes
    const today = new Date();
    const todayDate = new Date(today.getFullYear(), today.getMonth(), today.getDate());

    for (let day = 1; day <= daysInMonth; day++) {
        const dayElement = document.createElement('div');
        dayElement.className = 'day';
        dayElement.textContent = day;

        const currentDate = new Date(year, monthIndex, day);

        // Marcar días pasados
        if (currentDate < todayDate) {
            dayElement.classList.add('past');
        }

        // Marcar el día actual
        if (today.getFullYear() === year &&
            today.getMonth() === monthIndex &&
            today.getDate() === day) {
            dayElement.classList.add('today');
        }

        // Agregar evento de clic
        const dateKey = `${year}-${monthIndex}-${day}`;
        dayElement.addEventListener('click', () => {
            if (selectedDates.has(dateKey)) {
                selectedDates.delete(dateKey);
                dayElement.classList.remove('selected');
            } else {
                selectedDates.add(dateKey);
                dayElement.classList.add('selected');
            }
        });

        daysContainer.appendChild(dayElement);
    }

    monthContainer.appendChild(daysContainer);
    return monthContainer;
}

// Inicializar el calendario
function initCalendar() {
    const calendarGrid = document.getElementById('calendarGrid');

    // Crear los 12 meses
    for (let month = 0; month < 12; month++) {
        const monthElement = createMonth(month);
        calendarGrid.appendChild(monthElement);
    }
}

// Función para toggle del tema
function initThemeToggle() {
    const themeToggle = document.getElementById('themeToggle');
    const savedTheme = localStorage.getItem('theme');

    // Aplicar tema guardado
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-mode');
    }

    // Toggle tema al hacer clic
    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        const isDark = document.body.classList.contains('dark-mode');
        localStorage.setItem('theme', isDark ? 'dark' : 'light');
    });
}

// Inicializar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    initCalendar();
    initThemeToggle();
});
