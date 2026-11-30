import { useState, useEffect } from "react";
import { fetchToday, fetchSlots } from "./api";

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

function App() {
    const [today, setToday] = useState(null);
    const [todayLoading, setTodayLoading] = useState(true);
    const [todayError, setTodayError] = useState(null);

    const [currentMonth, setCurrentMonth] = useState(null);
    const [currentYear, setCurrentYear] = useState(null);

    const [selectedDate, setSelectedDate] = useState(null);

    const [slots, setSlots] = useState([]);
    const [slotsLoading, setSlotsLoading] = useState(false);
    const [slotsError, setSlotsError] = useState(null);

    const months = [
        "ЯНВАРЬ", "ФЕВРАЛЬ", "МАРТ", "АПРЕЛЬ",
        "МАЙ", "ИЮНЬ", "ИЮЛЬ", "АВГУСТ",
        "СЕНТЯБРЬ", "ОКТЯБРЬ", "НОЯБРЬ", "ДЕКАБРЬ"
    ];

    const monthsGenitive = [
        "января", "февраля", "марта", "апреля",
        "мая", "июня", "июля", "августа",
        "сентября", "октября", "ноября", "декабря"
    ];

    const daysOfWeek = [
        "Воскресенье", "Понедельник", "Вторник",
        "Среда", "Четверг", "Пятница", "Суббота"
    ];

    useEffect(() => {
        async function loadToday() {
            try {
                setTodayLoading(true);
                setTodayError(null);

                const data = await fetchToday();

                setToday(data);
                setCurrentMonth(data.month);
                setCurrentYear(data.year);
                setSelectedDate(data);
            } catch (error) {
                setTodayError(error.message);
            } finally {
                setTodayLoading(false);
            }
        }

        loadToday();
    }, []);

    useEffect(() => {
        if (!selectedDate) return;

        let active = true;

        async function loadSlots() {
            try {
                setSlotsLoading(true);
                setSlotsError(null);
                setSlots([]);

                const data = await fetchSlots(selectedDate);

                if (!active) return;

                if (
                    data.date.day !== selectedDate.day ||
                    data.date.month !== selectedDate.month ||
                    data.date.year !== selectedDate.year
                ) {
                    return;
                }

                setSlots(data.slots);
            } catch (error) {
                if (active) {
                    setSlotsError(error.message);
                }
            } finally {
                if (active) {
                    setSlotsLoading(false);
                }
            }
        }

        loadSlots();

        return () => {
            active = false;
        };
    }, [selectedDate]);

    function handleDayClick(day) {
        setSelectedDate({
            day,
            month: currentMonth,
            year: currentYear
        });
    }

    function handleMonthChange(direction) {
        const date = new Date(currentYear, currentMonth + direction, 1);

        setCurrentMonth(date.getMonth());
        setCurrentYear(date.getFullYear());
        setSelectedDate(null);
        setSlots([]);
    }

    function isDateSelectable(day) {
        const date = new Date(currentYear, currentMonth, day);
        const currentDate = new Date(today.year, today.month, today.day);
		return date >= currentDate;
    }

    function isSelected(day) {
        return selectedDate &&
            selectedDate.day === day &&
            selectedDate.month === currentMonth &&
            selectedDate.year === currentYear;
    }

    function handleNext() {
        if (!selectedDate || !selectedTime) return;

        alert(
            `Вы выбрали:\n${selectedDate.day}.${String(selectedDate.month + 1).padStart(2, "0")}.${selectedDate.year}\nВремя: ${selectedTime}`
        );
    }

    const [selectedTime, setSelectedTime] = useState(null);

    useEffect(() => {
        setSelectedTime(null);
    }, [selectedDate]);

    if (todayLoading) {
        return <div className="main">Загрузка…</div>;
    }

    if (todayError) {
        return (
            <div className="main">
                <p className="time-hint">
                    Ошибка загрузки календаря: {todayError}
                </p>
            </div>
        );
    }

    const weeks = buildCalendarGrid(currentYear, currentMonth);

    const summary = selectedDate && selectedTime
        ? `${daysOfWeek[new Date(selectedDate.year, selectedDate.month, selectedDate.day).getDay()]}, ${selectedDate.day} ${monthsGenitive[selectedDate.month]} ${selectedDate.year} • ${selectedTime}`
        : "Выберите дату и время";

    return (
        <>
            <header className="header">
                <a href="#" className="logo">LAVENDER BEAUTY</a>

                <nav className="navigation">
                    <a href="#">Главная</a>
                    <a href="#">Услуги</a>
                    <a href="#">Мастера</a>
                    <a href="#">Контакты</a>
                </nav>
            </header>

            <main className="main">
                <section className="intro">
                    <h1>Выберите дату и время</h1>
                    <p>
                        Доступные даты и свободные интервалы для выбранного мастера.
                    </p>
                </section>

                <nav className="steps">
                    <span className="step">01 Мастер</span>
                    <span className="step-line"></span>
                    <span className="step">02 Услуга</span>
                    <span className="step-line"></span>
                    <strong className="step active">03 Дата и время</strong>
                    <span className="step-line"></span>
                    <span className="step">04 Контакты</span>
                </nav>

                <section className="booking">
                    <section className="calendar">
                        <div className="calendar-header">
                            <h2>
                                {months[currentMonth]} {currentYear}
                            </h2>

                            <div className="month-arrows">
                                <button
                                    type="button"
                                    onClick={() => handleMonthChange(-1)}
                                >
                                    &lt;
                                </button>

                                <button
                                    type="button"
                                    onClick={() => handleMonthChange(1)}
                                >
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
                                    return (
									<span className="empty-day" key={index}></span>
                                    );
                                }

                                return (
                                    <button
                                        key={index}
                                        type="button"
                                        className={`day ${isSelected(day) ? "selected" : ""}`}
                                        disabled={!isDateSelectable(day)}
                                        onClick={() => handleDayClick(day)}
                                    >
                                        {day}
                                    </button>
                                );
                            })}
                        </div>
                    </section>

                    <section className="time-section">
                        <h2>Свободное время</h2>

                        {!selectedDate && (
                            <p className="time-hint">
                                Сначала выберите дату
                            </p>
                        )}

                        {slotsLoading && (
                            <p className="time-hint">
                                Загрузка слотов…
                            </p>
                        )}

                        {slotsError && (
                            <p className="time-hint">
                                Ошибка загрузки времени: {slotsError}
                            </p>
                        )}

                        {!slotsLoading && !slotsError && selectedDate && (
                            <>
                                <div className="time-slots">
                                    {slots.map((slot) => (
                                        <button
                                            key={slot.time}
                                            type="button"
                                            className={`time-slot ${!slot.available ? "occupied" : ""} ${selectedTime === slot.time ? "selected" : ""}`}
                                            disabled={!slot.available}
                                            onClick={() => setSelectedTime(slot.time)}
                                        >
                                            <span>{slot.time}</span>
                                        </button>
                                    ))}
                                </div>

                                {slots.length === 0 && (
                                    <p className="time-hint">
                                        Нет свободного времени
                                    </p>
                                )}
                            </>
                        )}
                    </section>
                </section>
            </main>

            <footer className="actions">
                <div className="booking-summary">
                    {summary}
                </div>

                <button
                    type="button"
                    className="next-button"
                    disabled={!selectedDate || !selectedTime}
                    onClick={handleNext}
                >
                    Далее
                </button>
            </footer>
        </>
    );
}

export default App;