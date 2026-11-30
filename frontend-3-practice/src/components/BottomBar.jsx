import {
    DAYS_OF_WEEK,
    MONTHS_GENITIVE
} from "../utils/date";

function BottomBar({
    selectedDay,
    currentMonth,
    currentYear,
    selectedTime,
    onNext
}) {
    const date = selectedDay
        ? new Date(currentYear, currentMonth, selectedDay)
        : null;

    const summary = date && selectedTime
        ? `${DAYS_OF_WEEK[date.getDay()]}, ${selectedDay} ${MONTHS_GENITIVE[currentMonth]} ${currentYear} • ${selectedTime}`
        : "Выберите дату и время";

    return (
        <footer className="actions">
            <div className="booking-summary">
                {summary}
            </div>

            <button
                type="button"
                className="next-button"
                disabled={!selectedDay || !selectedTime}
                onClick={onNext}
            >
                Далее
            </button>
        </footer>
    );
}

export default BottomBar;