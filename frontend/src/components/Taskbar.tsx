import { useEffect, useState } from "react";

interface TaskbarProps {
  username: string;
  onLogout: () => void;
}

export default function Taskbar({ username, onLogout }: TaskbarProps) {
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

  return (
    <div
      style={{
        position: "fixed",
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: 20,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: "12px",
        padding: "8px 14px",
        background: "rgba(11, 19, 43, 0.78)",
        backdropFilter: "blur(12px)",
        borderTop: "1px solid rgba(255, 255, 255, 0.18)",
        color: "#f8fafc",
      }}
    >
      <button
        type="button"
        onClick={() => console.log("Start clicked")}
        style={{ width: "auto", margin: 0, padding: "6px 12px" }}
      >
        Start
      </button>

      <div style={{ flex: 1, textAlign: "center", fontSize: "13px", opacity: 0.7 }}>
        {/* Open app tabs will go here */}
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: "10px", fontSize: "14px" }}>
        <span>{time}</span>
        <span>{username}</span>
        <button
          type="button"
          onClick={onLogout}
          style={{ width: "auto", margin: 0, padding: "6px 12px" }}
        >
          Logout
        </button>
      </div>
    </div>
  );
}