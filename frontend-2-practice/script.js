// JavaScript для страницы выбора даты и времени.
//
// ЗАДАНИЕ
// ========
// Оживить свою свёрстанную страницу. Скорее всего на ней будет работать:
//   1. При открытии страницы выбрать день по умолчанию.
//   2. По клику на день — день становится выбранным,
//      слоты обновляются.
//   3. По клику на слот — время становится выбранным,
//      попадает в нижнюю панель.
//   4. Стрелки «‹» и «›» листают месяцы.
//   5. Дни раньше «сегодня» нельзя выбрать.
//   6. Нижняя панель обновляется при выборе дня и времени.
//
// ГДЕ ЖИВУТ ДАННЫЕ
// ----------------
// Слотов пока нет с сервера. Захардкодьте массив в этом файле.
// Формат слота: { time: "10:00", available: true }.
// «Сегодня» можно взять из new Date() или захардкодить —
// как удобнее для проверки.
//
// СТРУКТУРА КОДА
// --------------
// Разделите код на смысловые части комментариями:
//   1. Данные (слоты, «сегодня»).
//   2. Состояние (месяц, день, время, слоты).
//   3. Чистые функции (для работы с датами).
//   4. Отрисовка и обработчики.
//   5. Инициализация.
//
// ЧИСТЫЕ ФУНКЦИИ
// --------------
// Если понадобится строить сетку календаря — вот функция,
// которую можно использовать. Она не зависит от DOM,
// просто принимает год и месяц и возвращает массив недель.
//
// function buildCalendarGrid(year, month) {
//   const firstDay = new Date(year, month, 1);
//   const lastDay = new Date(year, month + 1, 0);
//   const daysInMonth = lastDay.getDate();
//   const startDayOfWeek = firstDay.getDay();
//   const offset = startDayOfWeek === 0 ? 6 : startDayOfWeek - 1;
//   const prevMonthLastDay = new Date(year, month, 0).getDate();
//
//   const cells = [];
//
//   for (let i = offset - 1; i >= 0; i--) {
//     cells.push({ day: prevMonthLastDay - i, otherMonth: true });
//   }
//   for (let d = 1; d <= daysInMonth; d++) {
//     cells.push({ day: d, otherMonth: false });
//   }
//   const totalCells = Math.ceil(cells.length / 7) * 7;
//   let nextDay = 1;
//   while (cells.length < totalCells) {
//     cells.push({ day: nextDay, otherMonth: true });
//     nextDay++;
//   }
//
//   const weeks = [];
//   for (let i = 0; i < cells.length; i += 7) {
//     weeks.push(cells.slice(i, i + 7));
//   }
//   return weeks;
// }

// Начните писать код здесь.
const MONTHS_NOMINATIVE = [
    "ЯНВАРЬ", "ФЕВРАЛЬ", "МАРТ", "АПРЕЛЬ",
    "МАЙ", "ИЮНЬ", "ИЮЛЬ", "АВГУСТ",
    "СЕНТЯБРЬ", "ОКТЯБРЬ", "НОЯБРЬ", "ДЕКАБРЬ"
];

const MONTHS_GENITIVE = [
    "января", "февраля", "марта", "апреля",
    "мая", "июня", "июля", "августа",
    "сентября", "октября", "ноября", "декабря"
];

const DAYS_OF_WEEK = [
    "Воскресенье", "Понедельник", "Вторник",
    "Среда", "Четверг", "Пятница", "Суббота"
];

const TIME_SLOTS = [
    { time: "10:00", occupied: true },
    { time: "11:30", occupied: false },
    { time: "13:00", occupied: false },
    { time: "14:30", occupied: true },
    { time: "15:30", occupied: false },
    { time: "17:00", occupied: false }
];

const today = new Date(2026, 9, 12);

const state = {
    currentMonth: 9,
    currentYear: 2026,
    selectedDay: 14,
    selectedTime: "15:30",
    slots: []
};

const monthTitle = document.querySelector("#monthTitle");
const calendarDays = document.querySelector("#calendarDays");
const timeSlots = document.querySelector("#timeSlots");
const selectedDate = document.querySelector("#selectedDate");
const timeHint = document.querySelector("#timeHint");
const bookingSummary = document.querySelector("#bookingSummary");
const nextButton = document.querySelector("#nextButton");
const prevMonth = document.querySelector("#prevMonth");
const nextMonth = document.querySelector("#nextMonth");

function compareDates(date1, date2) {
    const first = new Date(
        date1.getFullYear(),
        date1.getMonth(),
        date1.getDate()
    );

    const second = new Date(
        date2.getFullYear(),
        date2.getMonth(),
        date2.getDate()
    );

    if (first < second) return -1;
    if (first > second) return 1;

    return 0;
}

function isDateSelectable(day, month, year, currentDate) {
    const date = new Date(year, month, day);
    return compareDates(date, currentDate) >= 0;
}

function buildCalendarGrid(year, month) {
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);

    let startDay = firstDay.getDay();
    startDay = startDay === 0 ? 6 : startDay - 1;

    const weeks = [];
    let week = [];

    for (let i = 0; i < startDay; i++) {
        week.push(null);
    }

    for (let day = 1; day <= lastDay.getDate(); day++) {
        week.push(day);

        if (week.length === 7) {
            weeks.push(week);
            week = [];
        }
    }

    if (week.length > 0) {
        while (week.length < 7) {
            week.push(null);
        }

        weeks.push(week);
    }

    return weeks;
}

function getSlotsForDate(day, month, year) {
    if (day === 13 && month === 9 && year === 2026) {
        return [];
    }

    return TIME_SLOTS.map(function (slot) {
        return { ...slot };
    });
}

function renderCalendar() {
    monthTitle.textContent =
        MONTHS_NOMINATIVE[state.currentMonth] + " " + state.currentYear;

    const weeks = buildCalendarGrid(
        state.currentYear,
        state.currentMonth
    );

    let html = "";

    weeks.forEach(function (week) {
        week.forEach(function (day) {
            if (day === null) {
                html += '<span class="empty-day"></span>';
                return;
            }

            const selectable = isDateSelectable(
                day,
                state.currentMonth,
                state.currentYear,
                today
            );

            const unavailable =
                day === 13 &&
                state.currentMonth === 9 &&
                state.currentYear === 2026;

            const selected = day === state.selectedDay;

            let classes = "day";

            if (selected) {
                classes += " selected";
            }

            if (unavailable) {
                classes += " unavailable";
            }

            const disabled = !selectable || unavailable;

            html += `
                <button
                    class="${classes}"
					type="button"
                    data-day="${day}"
                    ${disabled ? "disabled" : ""}
                >
                    ${day}
                </button>
            `;
        });
    });

    calendarDays.innerHTML = html;

    document.querySelectorAll(".day[data-day]").forEach(function (button) {
        button.addEventListener("click", onDayClick);
    });
}

function onDayClick(event) {
    const day = Number(event.currentTarget.dataset.day);

    state.selectedDay = day;
    state.selectedTime = null;

    state.slots = getSlotsForDate(
        day,
        state.currentMonth,
        state.currentYear
    );

    renderCalendar();
    renderTimeSlots();
    updateBottomBar();
}

function renderTimeSlots() {
    if (!state.selectedDay) {
        selectedDate.textContent = "";
        timeSlots.innerHTML = "";
        timeHint.textContent = "Сначала выберите дату";
        return;
    }

    selectedDate.textContent =
        state.selectedDay + " " +
        MONTHS_GENITIVE[state.currentMonth] + " " +
        state.currentYear;

    if (state.slots.length === 0) {
        timeSlots.innerHTML = "";
        timeHint.textContent = "На выбранную дату нет свободного времени";
        return;
    }

    timeHint.textContent = "Занятое время отмечено серым цветом";

    timeSlots.innerHTML = state.slots.map(function (slot) {
        const selected = slot.time === state.selectedTime;

        let classes = "time-slot";

        if (slot.occupied) {
            classes += " occupied";
        }

        if (selected) {
            classes += " selected";
        }

        return `
            <button
                class="${classes}"
                type="button"
                data-time="${slot.time}"
                ${slot.occupied ? "disabled" : ""}
            >
                <span>${slot.time}</span>
            </button>
        `;
    }).join("");

    document.querySelectorAll(".time-slot:not(:disabled)").forEach(function (button) {
        button.addEventListener("click", onTimeSlotClick);
    });
}

function onTimeSlotClick(event) {
    state.selectedTime = event.currentTarget.dataset.time;

    renderTimeSlots();
    updateBottomBar();
}

function updateBottomBar() {
    if (!state.selectedDay || !state.selectedTime) {
        bookingSummary.textContent = "Выберите дату и время";
        nextButton.disabled = true;
        return;
    }

    const date = new Date(
        state.currentYear,
        state.currentMonth,
        state.selectedDay
    );

    const weekday = DAYS_OF_WEEK[date.getDay()];

    bookingSummary.textContent =
        weekday + ", " +
        state.selectedDay + " " +
        MONTHS_GENITIVE[state.currentMonth] + " " +
        state.currentYear + " • " +
        state.selectedTime;

    nextButton.disabled = false;
}

function changeMonth(direction) {
    state.currentMonth += direction;

    if (state.currentMonth < 0) {
        state.currentMonth = 11;
        state.currentYear--;
    }

    if (state.currentMonth > 11) {
        state.currentMonth = 0;
        state.currentYear++;
    }

    state.selectedDay = null;
    state.selectedTime = null;
    state.slots = [];

    renderCalendar();
    renderTimeSlots();
    updateBottomBar();
}

function onNextButtonClick() {
    if (!state.selectedDay || !state.selectedTime) {
        return;
    }

    alert(
        "Вы выбрали:\n" +
        state.selectedDay + " " +
        MONTHS_GENITIVE[state.currentMonth] + " " +
        state.currentYear + "\n" +
        "Время: " + state.selectedTime
    );
}

function init() {
    state.slots = getSlotsForDate(
        state.selectedDay,
        state.currentMonth,
        state.currentYear
    );

    renderCalendar();
    renderTimeSlots();
    updateBottomBar();

    prevMonth.addEventListener("click", function () {
        changeMonth(-1);
    });

    nextMonth.addEventListener("click", function () {
        changeMonth(1);
    });
	nextButton.addEventListener("click", onNextButtonClick);
}

document.addEventListener("DOMContentLoaded", init);