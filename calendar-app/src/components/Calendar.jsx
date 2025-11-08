import React, { useState } from "react";
import dayjs from "dayjs";
import "./Calendar.css";
import EventModal from "./EventModal";

const Calendar = ({ currentDate, events }) => {
  const [selectedDay, setSelectedDay] = useState(null);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const startOfMonth = currentDate.startOf("month");
  const endOfMonth = currentDate.endOf("month");
  const startDay = startOfMonth.day(); // 0 (Sun) - 6 (Sat)
  const daysInMonth = endOfMonth.date();
  const today = dayjs();

  const days = [];
  for (let i = 0; i < startDay; i++) days.push(null);
  for (let d = 1; d <= daysInMonth; d++) days.push(d);

  const getEventsForDay = (day) => {
    const dateStr = currentDate.date(day).format("YYYY-MM-DD");
    return events.filter((e) => e.date === dateStr);
  };

  const handleEventClick = (event) => {
    setSelectedEvent(event);
  };

  const handleCloseModal = () => {
    setSelectedEvent(null);
  };

  return (
    <div className="calendar-container">
      <div className="calendar-grid fade-in">
        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d, i) => (
          <div key={d} className={`day-name ${i === 0 ? "sunday" : i === 6 ? "saturday" : ""}`}>
            {d}
          </div>
        ))}

        {days.map((day, i) => {
          const isToday = today.isSame(currentDate.date(day), "day");
          const isSelected = selectedDay === day;

          return (
            <div
              key={i}
              className={`day-cell 
                ${isToday ? "today" : ""} 
                ${isSelected ? "selected" : ""}
                ${i % 7 === 0 ? "sunday" : i % 7 === 6 ? "saturday" : ""}
              `}
              onClick={() => setSelectedDay(day)}
            >
              {day && (
                <>
                  <div className="date-number">{day}</div>
                  <div className="events">
                    {getEventsForDay(day).map((ev, idx) => (
                      <div
                        key={idx}
                        className="event"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleEventClick(ev);
                        }}
                      >
                        📅 {ev.title}
                      </div>
                    ))}
                  </div>
                </>
              )}
            </div>
          );
        })}
      </div>

      {selectedEvent && (
        <EventModal event={selectedEvent} onClose={handleCloseModal} />
      )}
    </div>
  );
};

export default Calendar;
