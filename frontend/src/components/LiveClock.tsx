import { useEffect, useState } from "react";

export default function LiveClock() {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const timer = window.setInterval(() => {
      setNow(new Date());
    }, 1000);

    return () => window.clearInterval(timer);
  }, []);

  const time = now.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });

  const date = now.toLocaleDateString([], {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

  return (
    <div style={{ textAlign: "center", marginBottom: "20px", position: "relative", zIndex: 1 }}>
      <div style={{ fontSize: "52px", fontWeight: 600, letterSpacing: "0.02em", lineHeight: 1.1 }}>
        {time}
      </div>
      <div style={{ fontSize: "15px", color: "rgba(240, 244, 248, 0.8)", marginTop: "6px" }}>
        {date}
      </div>
    </div>
  );
}