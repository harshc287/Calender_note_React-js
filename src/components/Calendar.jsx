import { useState } from "react";
import Header from "./Header";
import DayCell from "./DayCell";
import NoteModal from "./NoteModal";
import "../styles/Calender.css";

export default function Calendar() {
  const [date, setDate] = useState(new Date());
  const [selectedDay, setSelectedDay] = useState(null);

  const month = date.getMonth();
  const year = date.getFullYear();
  const monthName = date.toLocaleString("default", { month: "long" });

  const today = new Date();
  const firstDay = new Date(year, month, 1).getDay();
  const totalDays = new Date(year, month + 1, 0).getDate();
  const prevMonthDays = new Date(year, month, 0).getDate();

  const notes = JSON.parse(localStorage.getItem("notes")) || {};

  const openNote = (day) => setSelectedDay(day);

  const nextMonth = () => setDate(new Date(year, month + 1, 1));
  const prevMonth = () => setDate(new Date(year, month - 1, 1));
  const goToday = () => setDate(new Date());

  let grid = [];

  for (let i = 0; i < firstDay; i++) {
    grid.push(
      <DayCell key={"prev" + i} day={prevMonthDays - firstDay + i + 1} inactive />
    );
  }

  for (let d = 1; d <= totalDays; d++) {
    const isToday =
      d === today.getDate() &&
      month === today.getMonth() &&
      year === today.getFullYear();

    grid.push(
      <DayCell
        key={d}
        day={d}
        isToday={isToday}
        hasNote={notes[monthName]?.[d]}
        onClick={() => openNote(d)}
      />
    );
  }

  return (
    <div className="wrapper">
      <Header
        month={monthName}
        year={year}
        today={goToday}
        next={nextMonth}
        prev={prevMonth}
      />

      <div className="grid">
        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
          <div className="dayName" key={day}>
            {day}
          </div>
        ))}
      </div>

      <div className="grid">{grid}</div>

      {selectedDay && (
        <NoteModal
          day={selectedDay}
          monthName={monthName}
          close={() => setSelectedDay(null)}
        />
      )}
    </div>
  );
}
