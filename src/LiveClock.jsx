import { useState, useEffect } from "react";

export default function LiveClock() {
  // state untuk masa & untuk check sama ada clock berjalan
  const [time, setTime] = useState(new Date().toLocaleTimeString());
  const [running, setRunning] = useState(false);

  useEffect(() => {
    let intervalId;

    if (running) {
      // bila running = true → start interval update masa setiap 1s
      intervalId = setInterval(() => {
        setTime(new Date().toLocaleTimeString());
      }, 1000);
    }

    // cleanup bila running berubah atau component unmount
    return () => clearInterval(intervalId);
  }, [running]);

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
        <h1>Live Clock</h1>
      <p style={{ fontSize: "24px" }}>
        Current Time: <strong>{time}</strong>
      </p>

      <button onClick={() => setRunning(true)}>Start</button>
      <button onClick={() => setRunning(false)} style={{ marginLeft: "10px" }}>
        Stop
      </button>
    </div>
  );
}
