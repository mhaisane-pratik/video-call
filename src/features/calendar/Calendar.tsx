import { useState } from "react";

export default function Calendar() {
  const today = new Date();
  const [currentDate, setCurrentDate] = useState(today);
  const [events, setEvents] = useState<{ date: string; title: string }[]>([]);
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [eventText, setEventText] = useState("");

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const addEvent = () => {
    if (!eventText || !selectedDate) return;
    setEvents([...events, { date: selectedDate, title: eventText }]);
    setEventText("");
  };

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        {/* HEADER */}
        <div style={styles.header}>
          <button
            style={styles.navBtn}
            onClick={() => setCurrentDate(new Date(year, month - 1))}
          >
            ◀
          </button>

          <h2 style={styles.title}>
            {currentDate.toLocaleString("default", { month: "long" })} {year}
          </h2>

          <button
            style={styles.navBtn}
            onClick={() => setCurrentDate(new Date(year, month + 1))}
          >
            ▶
          </button>
        </div>

        {/* WEEKDAYS */}
        <div style={styles.weekdays}>
          {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
            <div key={d} style={styles.weekday}>
              {d}
            </div>
          ))}
        </div>

        {/* DAYS GRID */}
        <div style={styles.days}>
          {Array(firstDay)
            .fill(null)
            .map((_, i) => (
              <div key={i} />
            ))}

          {Array(daysInMonth)
            .fill(null)
            .map((_, i) => {
              const date = new Date(year, month, i + 1);
              const dateKey = date.toDateString();
              const isToday = dateKey === today.toDateString();
              const isSelected = dateKey === selectedDate;

              return (
                <div
                  key={i}
                  style={{
                    ...styles.day,
                    background: isSelected
                      ? "#1d4ed8"
                      : isToday
                      ? "#2563eb"
                      : "#ffffff",
                    color: isSelected || isToday ? "#ffffff" : "#0f172a",
                  }}
                  onClick={() => setSelectedDate(dateKey)}
                >
                  {i + 1}
                  {events.some((e) => e.date === dateKey) && (
                    <span style={styles.dot} />
                  )}
                </div>
              );
            })}
        </div>

        {/* EVENT PANEL */}
        {selectedDate && (
          <div style={styles.eventPanel}>
            <h3 style={styles.eventTitle}>📌 Events on {selectedDate}</h3>

            <input
              value={eventText}
              onChange={(e) => setEventText(e.target.value)}
              placeholder="Add new event..."
              style={styles.input}
            />

            <button onClick={addEvent} style={styles.addBtn}>
              Add Event
            </button>

            {events
              .filter((e) => e.date === selectedDate)
              .map((e, i) => (
                <div key={i} style={styles.eventItem}>
                  {e.title}
                </div>
              ))}
          </div>
        )}
      </div>
    </div>
  );
}

/* ================= STYLES ================= */

const styles: Record<string, React.CSSProperties> = {
  page: {
    background: "#f8fafc", // ✅ default white page
    minHeight: "100vh",
    padding: 20,
  },

  container: {
    maxWidth: 900,
    margin: "0 auto",
    padding: 24,
    background: "#ffffff",
    borderRadius: 16,
    border: "1px solid #e5e7eb",
    fontFamily: "system-ui",
  },

  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },

  title: {
    fontWeight: 700,
    color: "#0f172a",
  },

  navBtn: {
    background: "#ffffff",
    border: "1px solid #e5e7eb",
    borderRadius: 8,
    padding: "6px 12px",
    cursor: "pointer",
    fontSize: 16,
  },

  weekdays: {
    display: "grid",
    gridTemplateColumns: "repeat(7, 1fr)",
    marginBottom: 10,
    textAlign: "center",
    fontWeight: 600,
    color: "#475569",
  },

  weekday: {
    padding: 10,
  },

  days: {
    display: "grid",
    gridTemplateColumns: "repeat(7, 1fr)",
    gap: 10,
  },

  day: {
    height: 70,
    borderRadius: 12,
    border: "1px solid #e5e7eb",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    cursor: "pointer",
    position: "relative",
    fontWeight: 600,
    transition: "0.2s",
  },

  dot: {
    position: "absolute",
    bottom: 8,
    width: 6,
    height: 6,
    borderRadius: "50%",
    background: "#22c55e",
  },

  eventPanel: {
    marginTop: 30,
    padding: 20,
    background: "#ffffff",
    borderRadius: 12,
    border: "1px solid #e5e7eb",
  },

  eventTitle: {
    marginBottom: 10,
    color: "#0f172a",
  },

  input: {
    width: "100%",
    padding: 10,
    borderRadius: 8,
    border: "1px solid #cbd5e1",
    marginBottom: 10,
  },

  addBtn: {
    padding: "10px 16px",
    background: "#2563eb",
    color: "#ffffff",
    border: "none",
    borderRadius: 8,
    cursor: "pointer",
    fontWeight: 600,
  },

  eventItem: {
    marginTop: 10,
    padding: 10,
    background: "#f1f5f9",
    borderRadius: 6,
    fontSize: 14,
  },
};
