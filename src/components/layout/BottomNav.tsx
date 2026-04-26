import type { ScreenKey } from "../../App";

interface BottomNavProps {
  current: ScreenKey;
  onNavigate: (screen: ScreenKey) => void;
}

export default function BottomNav({ current, onNavigate }: BottomNavProps) {
  return (
    <nav className="bottom-nav">
      <button
        className={current === "home" ? "nav-item active" : "nav-item"}
        onClick={() => onNavigate("home")}
      >
        <span>⌂</span>
        <small>INICIO</small>
      </button>

      <button
        className={current === "history" ? "nav-item active" : "nav-item"}
        onClick={() => onNavigate("history")}
      >
        <span>↺</span>
        <small>HISTORIAL</small>
      </button>

      <button
        className={current === "alerts" ? "nav-item active" : "nav-item"}
        onClick={() => onNavigate("alerts")}
      >
        <span>✦</span>
        <small>ALERTAS</small>
      </button>

      <button
        className={current === "medication" ? "nav-item active" : "nav-item"}
        onClick={() => onNavigate("medication")}
      >
        <span>⌘</span>
        <small>MEDICACIÓN</small>
      </button>
    </nav>
  );
}