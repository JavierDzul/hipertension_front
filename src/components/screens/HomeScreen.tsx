import type { ScreenKey } from "../../App";
import type { User, UserProfile, Evaluation, Medication } from "../../types";
import AppHeader from "../layout/AppHeader";
import ActionGrid from "../shared/ActionGrid";
import MedicationTodayCard from "../shared/MedicationTodayCard";
import PressureGauge from "../shared/PressureGauge";
import WeeklyChart from "../shared/WeeklyChart";


interface HomeScreenProps {
  user: User;
  profile: UserProfile | null;
  evaluations: Evaluation[];
  medications: Medication[];
  onNavigate: (screen: ScreenKey) => void;
}

function translatePressureCategory(category: string) {
  const labels: Record<string, string> = {
    normal: "Normal",
    elevated: "Presión elevada",
    stage_1: "Hipertensión etapa 1",
    stage_2: "Hipertensión etapa 2",
    crisis: "Crisis hipertensiva",
  };

  return labels[category] || category;
}

function getWeeklyStatus(evaluations: Evaluation[]) {
  const recent = evaluations.slice(0, 7);

  if (recent.length === 0) {
    return "Sin registros esta semana";
  }

  const urgentOrHigh = recent.filter(
    (item) => item.risk_level === "urgent" || item.risk_level === "high"
  ).length;

  if (urgentOrHigh >= 2) {
    return "Se detectaron mediciones elevadas esta semana";
  }

  return "Presión controlada esta semana";
}

function getAiInsight(evaluations: Evaluation[], medications: Medication[]) {
  const latestEvaluation = evaluations[0] ?? null;

  const pendingMedications = medications.filter(
    (item) => item.is_active && !item.last_taken_at
  );

  if (latestEvaluation?.risk_level === "urgent") {
    return "Se detectó una medición reciente de riesgo urgente. Se recomienda atención médica inmediata.";
  }

  if (latestEvaluation?.risk_level === "high") {
    return "Tu última medición mostró riesgo alto. Conviene reforzar monitoreo y adherencia al tratamiento.";
  }

  if (pendingMedications.length > 0) {
    return "Hay medicamentos activos sin registro de toma reciente. Conviene revisar la adherencia.";
  }

  return "Tus registros recientes muestran una evolución estable. Mantén el seguimiento diario.";
}

function getHealthMessage(evaluations: Evaluation[]) {
  const latest = evaluations[0];

  if (!latest) {
    return "Aún no hay mediciones registradas.";
  }

  return `Último estado: ${translatePressureCategory(latest.pressure_category)}.`;
}

function getLatestMeasurementLabel(evaluations: Evaluation[]) {
  const latest = evaluations[0];

  if (!latest) {
    return "Sin medición reciente";
  }

  return `Última medición ${new Date(latest.created_at).toLocaleString()}`;
}

export default function HomeScreen({
  user,
  profile,
  evaluations,
  medications,
  onNavigate,
}: HomeScreenProps) {
  const latestEvaluation = evaluations[0] ?? null;

  const systolic = latestEvaluation?.systolic ?? 120;
  const diastolic = latestEvaluation?.diastolic ?? 80;

  return (
    <>
      <AppHeader showGreeting userName={user.first_name} />

      <div className="screen-content">
        <div className="status-pill success">
          ● {getWeeklyStatus(evaluations)}
        </div>

        <div className="home-grid">
          <div className="home-main-column">
            <div className="card hero-card">
              <div className="card-caption">
                {getLatestMeasurementLabel(evaluations)}
              </div>

              <PressureGauge systolic={systolic} diastolic={diastolic} />

              <div className="pulse-text">
                {profile?.diagnosis || "Seguimiento cardiovascular activo"}
              </div>

              <div className="health-message">
                {getHealthMessage(evaluations)}
              </div>
            </div>

            <div className="card ai-card">
              <div className="mini-title">Análisis de IA</div>
              <p>{getAiInsight(evaluations, medications)}</p>
            </div>

            <MedicationTodayCard
              medications={medications}
              onOpenMedication={() => onNavigate("medication")}
            />
          </div>

          <div className="home-side-column">
            <section className="section-block">
              <h3 className="section-title">Tendencia semanal</h3>

              <div className="card soft-card">
                <WeeklyChart evaluations={evaluations} />
              </div>
            </section>

            <div className="card diagnosis-summary-card">
              <span className="summary-label">DIAGNÓSTICO ACTUAL</span>
              <strong>{profile?.diagnosis || "No definido"}</strong>
              <p>{profile?.diagnosis_notes || "Sin notas clínicas registradas."}</p>
            </div>

            <ActionGrid onNavigate={onNavigate} />

            <div className="tip-card">
              Mantener mediciones frecuentes y adherencia al tratamiento mejora el control de la presión arterial.
            </div>
          </div>
        </div>
      </div>
    </>
  );
}