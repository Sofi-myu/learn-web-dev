function TimeSlots({ slots, selectedTime, onTimeClick, selectedDay }) {
    if (!selectedDay) {
        return (
            <section className="time-section">
                <h2>Свободное время</h2>
                <p className="time-hint">Сначала выберите дату</p>
            </section>
        );
    }

    return (
        <section className="time-section">
            <h2>Свободное время</h2>

            <div className="time-slots">
                {slots.map((slot) => (
                    <button
                        key={slot.time}
                        type="button"
                        className={`time-slot ${slot.occupied ? "occupied" : ""} ${selectedTime === slot.time ? "selected" : ""}`}
                        disabled={slot.occupied}
                        onClick={() => onTimeClick(slot.time)}
                    >
                        <span>{slot.time}</span>
                    </button>
                ))}
            </div>

            {slots.length === 0 && (
                <p className="time-hint">
                    На выбранную дату нет свободного времени
                </p>
            )}
        </section>
    );
}

export default TimeSlots;