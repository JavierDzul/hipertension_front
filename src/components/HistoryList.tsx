import type { Evaluation } from "../types";

interface HistoryListProps {
  evaluations: Evaluation[];
}

function translateRiskLevel(level: string) {
  const labels: Record<string, string> = {
    low: "Bajo",
    moderate: "Moderado",
    high: "Alto",
    urgent: "Urgente",
  };

  return labels[level] || level;
}

export default function HistoryList({ evaluations }: HistoryListProps) {
  return (
    <div className="card">
      <h2>Historial de evaluaciones</h2>

      {evaluations.length === 0 ? (
        <p>No hay evaluaciones registradas todavía.</p>
      ) : (
        <div className="history-list">
          {evaluations.map((evaluation) => (
            <div key={evaluation.id} className="history-item">
              <p>
                <strong>ID:</strong> {evaluation.id}
              </p>
              <p>
                <strong>Fecha:</strong>{" "}
                {new Date(evaluation.created_at).toLocaleString()}
              </p>
              <p>
                <strong>Presión:</strong> {evaluation.systolic}/{evaluation.diastolic}
              </p>
              <p>
                <strong>Riesgo:</strong> {translateRiskLevel(evaluation.risk_level)}
              </p>
              <p>
                <strong>Prediagnóstico:</strong> {evaluation.prediagnosis}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}