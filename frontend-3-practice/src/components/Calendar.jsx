import {
    MONTHS_NOMINATIVE,
    buildCalendarGrid,
    isDateSelectable
} from "../utils/date";

function Calendar({
    currentMonth,
    currentYear,
    selectedDay,
    today,
    onDayClick,
    onMonthChange
}) {
    const weeks = buildCalendarGrid(currentYear, currentMonth);

    return (
        <section className="calendar">
            <div className="calendar-header">
                <h2>
                    {MONTHS_NOMINATIVE[currentMonth]} {currentYear}
                </h2>

                <div className="month-arrows">
                    <button type="button" onClick={() => onMonthChange(-1)}>
                        &lt;
                    </button>

                    <button type="button" onClick={() => onMonthChange(1)}>
                        &gt;
                    </button>
                </div>
            </div>

            <div className="weekdays">
                {["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"].map((day) => (
                    <span key={day}>{day}</span>
                ))}
            </div>

            <div className="calendar-days">
                {weeks.flat().map((day, index) => {
                    if (day === null) {
                        return <span className="empty-day" key={index}></span>;
                    }

                    const selectable = isDateSelectable(
                        day,
                        currentMonth,
                        currentYear,
                        today
                    );

                    const unavailable =
                        day === 13 &&
                        currentMonth === 9 &&
                        currentYear === 2026;

                    const selected = day === selectedDay;

                    return (
                        <button
                            key={index}
                            type="button"
                            className={`day ${selected ? "selected" : ""} ${unavailable ? "unavailable" : ""}`}
                            disabled={!selectable || unavailable}
                            onClick={() => onDayClick(day)}
                        >
                            {day}
                        </button>
                    );
                })}
            </div>
        </section>
    );
}

export default Calendar;