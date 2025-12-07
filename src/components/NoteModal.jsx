import { useState, useEffect } from "react";
import "../styles/Calender.css";

export default function NoteModal({ day, close, monthName }) {
  const [text, setText] = useState("");

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("notes")) || {};
    if (saved[monthName]?.[day]) {
      setText(saved[monthName][day]);
    }
  }, [day]);

  const save = () => {
    const saved = JSON.parse(localStorage.getItem("notes")) || {};

    if (!saved[monthName]) saved[monthName] = {};
    saved[monthName][day] = text;

    localStorage.setItem("notes", JSON.stringify(saved));
    close();
  };

  return (
    <div className="overlay">
      <div className="modalBox">
        <h4>Notes for {monthName} {day}</h4>

        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
        />

        <div className="mt-3 d-flex justify-content-between">
          <button className="btn btn-secondary" onClick={close}>Close</button>
          <button className="btn btn-primary" onClick={save}>Save</button>
        </div>
      </div>
    </div>
  );
}
