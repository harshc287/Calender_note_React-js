import "../styles/Calender.css";

export default function DayCell({ day, isToday, inactive, hasNote, onClick }) {
  return (
    <div
      className={`cell 
        ${inactive ? "inactive" : ""} 
        ${isToday ? "today" : ""}`}
      onClick={onClick}
    >
      <div className="number">{day}</div>
      {hasNote && <span className="dot"></span>}
    </div>
  );
}
