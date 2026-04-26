import type { NotificationPreferences } from "../../types";
import AppHeader from "../layout/AppHeader";


interface NotificationsScreenProps {
  preferences: NotificationPreferences;
  onBack?: () => void;
  onChange: (next: NotificationPreferences) => Promise<void>;
}

export default function NotificationsScreen({
  preferences,
  onBack,
  onChange,
}: NotificationsScreenProps) {
  async function toggle<K extends keyof NotificationPreferences>(key: K) {
    await onChange({
      ...preferences,
      [key]: !preferences[key],
    });
  }

  return (
    <>
      <AppHeader title="Notificaciones" showBack={!!onBack} onBack={onBack} />

      <div className="screen-content">
        <div className="hero-blue-card">
          <span>PERSONALIZACIÓN</span>
          <strong>Configura tu tranquilidad</strong>
        </div>

        <div className="settings-stack">
          <div className="card notification-row">
            <div>
              <strong>Alertas críticas</strong>
              <p>Presiones fuera de rango y señales de alarma.</p>
            </div>
            <label className="switch">
              <input
                type="checkbox"
                checked={preferences.critical_alerts}
                onChange={() => void toggle("critical_alerts")}
              />
              <span />
            </label>
          </div>

          <div className="card notification-row">
            <div>
              <strong>Tendencias de IA</strong>
              <p>Patrones preventivos detectados en tus mediciones.</p>
            </div>
            <label className="switch">
              <input
                type="checkbox"
                checked={preferences.ai_trends}
                onChange={() => void toggle("ai_trends")}
              />
              <span />
            </label>
          </div>

          <div className="card notification-row">
            <div>
              <strong>Recordatorios de medicación</strong>
              <p>Avisos para horarios programados.</p>
            </div>
            <label className="switch">
              <input
                type="checkbox"
                checked={preferences.medication_reminders}
                onChange={() => void toggle("medication_reminders")}
              />
              <span />
            </label>
          </div>

          <div className="card notification-row">
            <div>
              <strong>Falta de adherencia</strong>
              <p>Avisos si se omite una toma.</p>
            </div>
            <label className="switch">
              <input
                type="checkbox"
                checked={preferences.missed_doses}
                onChange={() => void toggle("missed_doses")}
              />
              <span />
            </label>
          </div>

          <div className="card notification-row">
            <div>
              <strong>Medición diaria</strong>
              <p>Recordatorio de toma de presión.</p>
            </div>
            <label className="switch">
              <input
                type="checkbox"
                checked={preferences.daily_measurement}
                onChange={() => void toggle("daily_measurement")}
              />
              <span />
            </label>
          </div>

          <div className="card notification-row">
            <div>
              <strong>Consejos de salud</strong>
              <p>Recomendaciones y hábitos saludables.</p>
            </div>
            <label className="switch">
              <input
                type="checkbox"
                checked={preferences.health_tips}
                onChange={() => void toggle("health_tips")}
              />
              <span />
            </label>
          </div>
        </div>
      </div>
    </>
  );
}