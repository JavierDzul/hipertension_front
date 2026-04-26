import type { Evaluation } from "../types";

interface ResultCardProps {
  evaluation: Evaluation | null;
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

export default function ResultCard({ evaluation }: ResultCardProps) {
  if (!evaluation) {
    return (
      <div className="card">
        <h2>Resultado</h2>
        <p>Aún no hay una evaluación realizada.</p>
      </div>
    );
  }

  return (
    <div className="card">
      <h2>Último resultado</h2>
      <p>
        <strong>Nivel de riesgo:</strong> {translateRiskLevel(evaluation.risk_level)}
      </p>
      <p>
        <strong>Categoría de presión:</strong> {evaluation.pressure_category}
      </p>
      <p>
        <strong>Prediagnóstico:</strong> {evaluation.prediagnosis}
      </p>
      <p>
        <strong>Recomendación:</strong> {evaluation.recommendation}
      </p>

      <div>
        <strong>Reglas coincidentes:</strong>
        <ul>
          {evaluation.matched_rules.map((rule) => (
            <li key={rule}>{rule}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}