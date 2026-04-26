import { useMemo, useState } from "react";
import type { Evaluation, RiskFactor, Symptom } from "../types";
import { createEvaluation } from "../api/api";

interface EvaluationFormProps {
  symptoms: Symptom[];
  riskFactors: RiskFactor[];
  onEvaluationCreated: (evaluation: Evaluation) => void;
}

export default function EvaluationForm({
  symptoms,
  riskFactors,
  onEvaluationCreated,
}: EvaluationFormProps) {
  const [systolic, setSystolic] = useState<string>("");
  const [diastolic, setDiastolic] = useState<string>("");
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);
  const [selectedRiskFactors, setSelectedRiskFactors] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string>("");
  const [result, setResult] = useState<Evaluation | null>(null);

  const groupedSymptoms = useMemo(() => {
    return symptoms.reduce<Record<string, Symptom[]>>((acc, symptom) => {
      const key = symptom.symptom_type;
      if (!acc[key]) acc[key] = [];
      acc[key].push(symptom);
      return acc;
    }, {});
  }, [symptoms]);

  function toggleItem(value: string, list: string[], setList: (list: string[]) => void) {
    if (list.includes(value)) {
      setList(list.filter((item) => item !== value));
    } else {
      setList([...list, value]);
    }
  }

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setError("");

    const systolicNumber = Number(systolic);
    const diastolicNumber = Number(diastolic);

    if (!systolicNumber || !diastolicNumber) {
      setError("Debes ingresar valores válidos de presión arterial.");
      return;
    }

    try {
      setLoading(true);

      const response = await createEvaluation({
        systolic: systolicNumber,
        diastolic: diastolicNumber,
        symptoms: selectedSymptoms,
        risk_factors: selectedRiskFactors,
      });

      setResult(response.evaluation);
      onEvaluationCreated(response.evaluation);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Error desconocido";
      setError(message);
    } finally {
      setLoading(false);
    }
  }

  function getGroupTitle(group: string) {
    const titles: Record<string, string> = {
      alarma_cardiaca: "Alarmas cardíacas",
      alerta_cardiaca: "Alertas cardíacas",
      alerta_hipertensiva: "Alertas hipertensivas",
      alerta_general: "Alertas generales",
      alarma_neurologica: "Alarmas neurológicas",
      cardiac_alarm: "Alarmas cardíacas",
      cardiac_warning: "Alertas cardíacas",
      hypertensive_warning: "Alertas hipertensivas",
      general_warning: "Alertas generales",
      neuro_alarm: "Alarmas neurológicas",
    };

    return titles[group] || group;
  }

  return (
    <div className="card">
      <h2>Evaluación cardiovascular</h2>

      <form onSubmit={handleSubmit} className="form">
        <div className="grid-two">
          <div>
            <label htmlFor="systolic">Presión sistólica</label>
            <input
              id="systolic"
              type="number"
              value={systolic}
              onChange={(e) => setSystolic(e.target.value)}
              placeholder="Ej. 140"
            />
          </div>

          <div>
            <label htmlFor="diastolic">Presión diastólica</label>
            <input
              id="diastolic"
              type="number"
              value={diastolic}
              onChange={(e) => setDiastolic(e.target.value)}
              placeholder="Ej. 90"
            />
          </div>
        </div>

        <div className="section">
          <h3>Síntomas</h3>
          {Object.entries(groupedSymptoms).map(([group, items]) => (
            <div key={group} className="group-block">
              <h4>{getGroupTitle(group)}</h4>
              <div className="checkbox-grid">
                {items.map((symptom) => (
                  <label key={symptom.code} className="checkbox-item">
                    <input
                      type="checkbox"
                      checked={selectedSymptoms.includes(symptom.code)}
                      onChange={() =>
                        toggleItem(
                          symptom.code,
                          selectedSymptoms,
                          setSelectedSymptoms
                        )
                      }
                    />
                    <span>{symptom.name}</span>
                  </label>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="section">
          <h3>Factores de riesgo</h3>
          <div className="checkbox-grid">
            {riskFactors.map((factor) => (
              <label key={factor.code} className="checkbox-item">
                <input
                  type="checkbox"
                  checked={selectedRiskFactors.includes(factor.code)}
                  onChange={() =>
                    toggleItem(
                      factor.code,
                      selectedRiskFactors,
                      setSelectedRiskFactors
                    )
                  }
                />
                <span>{factor.name}</span>
              </label>
            ))}
          </div>
        </div>

        {error && <p className="error-text">{error}</p>}

        <button type="submit" disabled={loading}>
          {loading ? "Evaluando..." : "Evaluar"}
        </button>
      </form>

      {result && (
        <div className="result-inline">
          <h3>Resultado actual</h3>
          <p><strong>Nivel:</strong> {result.risk_level}</p>
          <p><strong>Categoría de presión:</strong> {result.pressure_category}</p>
          <p><strong>Prediagnóstico:</strong> {result.prediagnosis}</p>
          <p><strong>Recomendación:</strong> {result.recommendation}</p>
        </div>
      )}
    </div>
  );
}