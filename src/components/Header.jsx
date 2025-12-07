import "../styles/Calender.css";

export default function Header({ month, year, next, prev, today }) {
  return (
    <div className="header">
      <button className="btn btn-outline-secondary" onClick={today}>
        Today
      </button>

      <h2 className="title">
        {month} {year}
      </h2>

      <div className="nav">
        <button onClick={prev} className="btn btn-outline-primary">‹</button>
        <button onClick={next} className="btn btn-outline-primary">›</button>
      </div>
    </div>
  );
}

