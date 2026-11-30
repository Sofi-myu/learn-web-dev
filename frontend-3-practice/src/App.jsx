import { useState } from "react";

import Header from "./components/Header";
import Steps from "./components/Steps";
import Calendar from "./components/Calendar";
import TimeSlots from "./components/TimeSlots";
import BottomBar from "./components/BottomBar";

const TIME_SLOTS = [
    { time: "10:00", occupied: true },
    { time: "11:30", occupied: false },
    { time: "13:00", occupied: false },
    { time: "14:30", occupied: true },
    { time: "15:30", occupied: false },
    { time: "17:00", occupied: false }
];

const today = new Date(2026, 9, 12);

function getSlotsForDate(day, month, year) {
    if (day === 13 && month === 9 && year === 2026) {
        return [];
    }

    return TIME_SLOTS.map((slot) => ({ ...slot }));
}

function App() {
    const [currentMonth, setCurrentMonth] = useState(9);
    const [currentYear, setCurrentYear] = useState(2026);
    const [selectedDay, setSelectedDay] = useState(14);
    const [selectedTime, setSelectedTime] = useState("15:30");
    const [slots, setSlots] = useState(() => getSlotsForDate(14, 9, 2026));

    function handleDayClick(day) {
        setSelectedDay(day);
        setSelectedTime(null);

        setSlots(
            getSlotsForDate(day, currentMonth, currentYear)
        );
    }

    function handleTimeClick(time) {
        setSelectedTime(time);
    }

    function handleMonthChange(direction) {
        let newMonth = currentMonth + direction;
        let newYear = currentYear;

        if (newMonth < 0) {
            newMonth = 11;
            newYear--;
        }

        if (newMonth > 11) {
            newMonth = 0;
            newYear++;
        }

        setCurrentMonth(newMonth);
        setCurrentYear(newYear);
        setSelectedDay(null);
        setSelectedTime(null);
        setSlots([]);
    }

    function handleNext() {
        if (!selectedDay || !selectedTime) {
            return;
        }

        alert(
            `Вы выбрали:\n${selectedDay}.${String(currentMonth + 1).padStart(2, "0")}.${currentYear}\nВремя: ${selectedTime}`
        );
    }

    return (
        <>
            <Header />

            <main className="main">
                <section className="intro">
                    <h1>Выберите дату и время</h1>
                    <p>
                        Доступные даты и свободные интервалы для выбранного мастера.
                    </p>
                </section>

                <Steps />

                <section className="booking">
                    <Calendar
                        currentMonth={currentMonth}
                        currentYear={currentYear}
                        selectedDay={selectedDay}
                        today={today}
                        onDayClick={handleDayClick}
                        onMonthChange={handleMonthChange}
                    />

                    <TimeSlots
                        slots={slots}
                        selectedTime={selectedTime}
                        selectedDay={selectedDay}
                        onTimeClick={handleTimeClick}
                    />
                </section>
            </main>

            <BottomBar
                selectedDay={selectedDay}
                currentMonth={currentMonth}
                currentYear={currentYear}
                selectedTime={selectedTime}
                onNext={handleNext}
            />
        </>
    );
}

export default App;
