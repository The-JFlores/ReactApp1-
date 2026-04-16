import { useState, useEffect } from "react";
import "./App.css";

function App() {
  // State variables
  const [task, setTask] = useState("");
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [sessions, setSessions] = useState<{ task: string; duration: number }[]>([]);

  // Timer effect
  useEffect(() => {
    let interval: number;

    if (isRunning) {
      interval = setInterval(() => {
        setSeconds((prev) => prev + 1);
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [isRunning]);

  // Start session
  const startSession = () => {
    if (!task) return;
    setIsRunning(true);
  };

  // Stop session
  const stopSession = () => {
    setIsRunning(false);

    setSessions([...sessions, { task, duration: seconds }]);

    setSeconds(0);
    setTask("");
  };

  return (
    <div>
      <h1>Focus Tracker</h1>

      {/* Input field for task name */}
      <input
        type="text"
        value={task}
        onChange={(e) => setTask(e.target.value)}
        placeholder="Enter task..."
      />

      {/* Control buttons */}
      <div className="buttons">
        <button onClick={startSession}>Start</button>
        <button onClick={stopSession}>Stop</button>
      </div>

      {/* Display current time */}
      <h2>Time: {seconds}s</h2>

      {/* Display completed sessions */}
      <h3>Sessions</h3>
      <ul>
        {sessions.map((s, index) => (
          <li key={index}>
            {s.task} - {s.duration}s
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;