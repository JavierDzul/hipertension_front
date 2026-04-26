import type { ScreenKey } from "../../App";

interface ActionGridProps {
  onNavigate: (screen: ScreenKey) => void;
}

export default function ActionGrid({ onNavigate }: ActionGridProps) {
  return (
    <div className="action-grid">
      <button
        className="action-card action-primary"
        onClick={() => onNavigate("register-pressure")}
      >
        <span>▣</span>
        <strong>Registrar presión</strong>
      </button>

      <button className="action-card action-secondary">
        <span>⌘</span>
        <strong>Registrar síntomas</strong>
      </button>

      <button
        className="action-card action-secondary"
        onClick={() => onNavigate("history")}
      >
        <span>↺</span>
        <strong>Ver historial</strong>
      </button>

      <button
        className="action-card action-accent"
        onClick={() => onNavigate("profile")}
      >
        <span>?</span>
        <strong>Contactar cuidador</strong>
      </button>
    </div>
  );
}