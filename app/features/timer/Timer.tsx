import { useState, useEffect, useRef } from "react";
import "./Timer.css";

export function Timer() {
  const [time, setTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (isRunning) {
      // Set up the interval to increment time every second (1000ms)
      timerRef.current = setInterval(() => {
        setTime((prevTime) => prevTime + 1);
      }, 1000);
    } else {
      // Clear interval when paused
      clearInterval(timerRef.current as NodeJS.Timeout);
    }

    // Cleanup: clear the interval if the component unmounts
    return () => clearInterval(timerRef.current as NodeJS.Timeout);
  }, [isRunning]);

  const handleStartPause = () => {
    setIsRunning(!isRunning);
  };

  const handleReset = () => {
    setIsRunning(false);
    setTime(0);
  };

  // Helper to format raw seconds into MM:SS format
  const formatTime = (totalSeconds: number) => {
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
  };

  return (
    <div className="container">
      <h1 className="title">React Timer</h1>
      <div className="timeDisplay">{formatTime(time)}</div>
      <div className="buttonContainer">
        <button
          onClick={handleStartPause}
          className={`button ${isRunning ? "pauseBtn" : "startBtn"}`}
        >
          {isRunning ? "Pause" : "Start"}
        </button>
        <button onClick={handleReset} className="button resetBtn">
          Reset
        </button>
      </div>
    </div>
  );
}
