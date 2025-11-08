import React, { useState } from "react";
import dayjs from "dayjs";
import Calendar from "./components/Calendar";
import Header from "./components/Header";
import events from "./data/events.json";
import "./App.css";

function App() {
  const [currentDate, setCurrentDate] = useState(dayjs());

  const handlePrev = () => setCurrentDate(currentDate.subtract(1, "month"));
  const handleNext = () => setCurrentDate(currentDate.add(1, "month"));

  return (
    <div className="app">
      <Header
        currentMonth={currentDate.format("MMMM")}
        currentYear={currentDate.year()}
        onPrev={handlePrev}
        onNext={handleNext}
      />
      <Calendar currentDate={currentDate} events={events} />
    </div>
  );
}

export default App;
