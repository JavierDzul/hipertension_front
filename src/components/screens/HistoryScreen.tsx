import { useMemo, useState } from "react";
import type { Evaluation } from "../../types";
import AppHeader from "../layout/AppHeader";
import WeeklyChart from "../shared/WeeklyChart";


interface HistoryScreenProps {
  evaluations: Evaluation[];
  onBack?: () => void;
}

type HistoryRange = "semana" | "mes" | "año";

function translateRiskLevel(level: string) {
  const labels: Record<string, string> = {
    low: "Bajo",
    moderate: "Moderado",
    high: "Alto",
    urgent: "Urgente",
  };

  return labels[level] || level;
}

function getRiskClass(level: string) {
  switch (level) {
    case "low":
      return "risk-low";
    case "moderate":
      return "risk-moderate";
    case "high":
      return "risk-high";
    case "urgent":
      return "risk-urgent";
    default:
      return "";
  }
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

export default function HistoryScreen({
  evaluations,
  onBack,
}: HistoryScreenProps) {
  const [range, setRange] = useState<HistoryRange>("semana");

  const filteredEvaluations = useMemo(() => {
    if (range === "semana") return evaluations.slice(0, 7);
    if (range === "mes") return evaluations.slice(0, 30);
    return evaluations.slice(0, 90);
  }, [evaluations, range]);

  const averages = useMemo(() => {
    if (filteredEvaluations.length === 0) {
      return {
        systolic: 0,
        diastolic: 0,
      };
    }

    const systolic =
      Math.round(
        filteredEvaluations.reduce((sum, item) => sum + item.systolic, 0) /
          filteredEvaluations.length
      ) || 0;

    const diastolic =
      Math.round(
        filteredEvaluations.reduce((sum, item) => sum + item.diastolic, 0) /
          filteredEvaluations.length
      ) || 0;

    return { systolic, diastolic };
  }, [filteredEvaluations]);

  const latest = filteredEvaluations[0] ?? null;

  return (
    <>
      <AppHeader title="Historial" showBack={!!onBack} onBack={onBack} />

      <div className="screen-content history-screen-content">
        <div className="history-layout">
          <div className="history-main">
            <div className="segment-control">
              <button
                className={range === "semana" ? "active" : ""}
                onClick={() => setRange("semana")}
                type="button"
              >
                Semana
              </button>

              <button
                className={range === "mes" ? "active" : ""}
                onClick={() => setRange("mes")}
                type="button"
              >
                Mes
              </button>

              <button
                className={range === "año" ? "active" : ""}
                onClick={() => setRange("año")}
                type="button"
              >
                Año
              </button>
            </div>

            <div className="card history-summary-card">
              <div className="history-summary-top">
                <div>
                  <span>PROMEDIO {range.toUpperCase()}</span>
                  <strong>
                    {averages.systolic}/{averages.diastolic} mmHg
                  </strong>
                </div>

                <div className="history-badge">
                  {latest ? translatePressureCategory(latest.pressure_category) : "SIN DATOS"}
                </div>
              </div>

              <WeeklyChart evaluations={filteredEvaluations} />
            </div>
          </div>

          <div className="history-side">
            <div className="history-list-header">
              <h3 className="section-title">Registros recientes</h3>
              <button className="filter-link" type="button">
                FILTRAR
              </button>
            </div>

            <div className="history-stack">
              {filteredEvaluations.length === 0 ? (
                <div className="card">No hay evaluaciones registradas todavía.</div>
              ) : (
                filteredEvaluations.map((evaluation) => (
                  <div key={evaluation.id} className="history-entry">
                    <div className={`history-bar ${getRiskClass(evaluation.risk_level)}`} />

                    <div className="history-entry-main">
                      <strong>
                        {evaluation.systolic}/{evaluation.diastolic} mmHg
                      </strong>
                      <span>
                        {new Date(evaluation.created_at).toLocaleString()}
                      </span>
                      <small>{translatePressureCategory(evaluation.pressure_category)}</small>
                    </div>

                    <div className="history-entry-side">
                      <div className="history-heart">❤</div>
                      <strong>{translateRiskLevel(evaluation.risk_level)}</strong>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}