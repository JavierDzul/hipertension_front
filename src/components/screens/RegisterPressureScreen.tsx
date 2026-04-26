import { useMemo, useState } from "react";
import { createEvaluation } from "../../api/api";
import type { Symptom, RiskFactor, Evaluation } from "../../types";
import AppHeader from "../layout/AppHeader";


interface RegisterPressureScreenProps {
  symptoms: Symptom[];
  riskFactors: RiskFactor[];
  onBack: () => void;
  onCreated: (evaluation: Evaluation) => void;
}

type SelectedField = "systolic" | "diastolic";

function getSymptomGroupLabel(group: string) {
  const labels: Record<string, string> = {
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

  return labels[group] || group;
}

export default function RegisterPressureScreen({
  symptoms,
  riskFactors,
  onBack,
  onCreated,
}: RegisterPressureScreenProps) {
  const [selectedField, setSelectedField] = useState<SelectedField>("systolic");
  const [systolic, setSystolic] = useState("120");
  const [diastolic, setDiastolic] = useState("80");
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);
  const [selectedRiskFactors, setSelectedRiskFactors] = useState<string[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const pulse = 72;

  const groupedSymptoms = useMemo(() => {
    return symptoms.reduce<Record<string, Symptom[]>>((acc, symptom) => {
      const key = symptom.symptom_type;
      if (!acc[key]) acc[key] = [];
      acc[key].push(symptom);
      return acc;
    }, {});
  }, [symptoms]);

  const statusMessage = useMemo(() => {
    const sys = Number(systolic);
    const dia = Number(diastolic);

    if (sys > 180 || dia > 120) {
      return "Estos valores podrían indicar una crisis hipertensiva.";
    }

    if (sys >= 140 || dia >= 90) {
      return "Estos valores sugieren hipertensión etapa 2.";
    }

    if ((sys >= 130 && sys <= 139) || (dia >= 80 && dia <= 89)) {
      return "Estos valores sugieren hipertensión etapa 1.";
    }

    if (sys >= 120 && sys <= 129 && dia < 80) {
      return "Estos valores se encuentran en presión elevada.";
    }

    return "Estos valores se encuentran en el rango normal para su perfil.";
  }, [systolic, diastolic]);

  function setFieldValue(updater: (prev: string) => string) {
    if (selectedField === "systolic") {
      setSystolic(updater);
    } else {
      setDiastolic(updater);
    }
  }

  function appendDigit(digit: string) {
    setFieldValue((prev) => {
      const next = prev === "0" ? digit : `${prev}${digit}`;
      return next.slice(0, 3);
    });
  }

  function removeDigit() {
    setFieldValue((prev) => {
      if (prev.length <= 1) return "0";
      return prev.slice(0, -1);
    });
  }

  function toggleSymptom(code: string) {
    setSelectedSymptoms((prev) =>
      prev.includes(code) ? prev.filter((item) => item !== code) : [...prev, code]
    );
  }

  function toggleRiskFactor(code: string) {
    setSelectedRiskFactors((prev) =>
      prev.includes(code) ? prev.filter((item) => item !== code) : [...prev, code]
    );
  }

  async function handleSave() {
    setError("");

    try {
      setSubmitting(true);

      const response = await createEvaluation({
        systolic: Number(systolic),
        diastolic: Number(diastolic),
        symptoms: selectedSymptoms,
        risk_factors: selectedRiskFactors,
      });

      onCreated(response.evaluation);
      onBack();
    } catch (err) {
      setError(err instanceof Error ? err.message : "No se pudo guardar la medición");
    } finally {
      setSubmitting(false);
    }
  }

  const keypadValues = ["1", "2", "3", "4", "5", "6", "7", "8", "9"];

  return (
    <>
      <AppHeader title="Registrar Presión" showBack onBack={onBack} />

      <div className="screen-content register-screen-content">
        <div className="register-layout">
          <div className="register-main">
            <div className="bp-select-grid">
              <button
                className={selectedField === "systolic" ? "bp-box active" : "bp-box"}
                onClick={() => setSelectedField("systolic")}
                type="button"
              >
                <span>SISTÓLICA</span>
                <strong>{systolic} mmHg</strong>
              </button>

              <button
                className={selectedField === "diastolic" ? "bp-box active" : "bp-box"}
                onClick={() => setSelectedField("diastolic")}
                type="button"
              >
                <span>DIASTÓLICA</span>
                <strong>{diastolic} mmHg</strong>
              </button>
            </div>

            <div className="pulse-line">
              <span>❤ Pulso</span>
              <b>{pulse} LPM</b>
            </div>

            <div className="status-message">✓ {statusMessage}</div>

            <div className="card expert-input-card">
              <div className="mini-title">Síntomas reportados</div>

              {Object.entries(groupedSymptoms).length === 0 ? (
                <div className="empty-state-text">No hay síntomas disponibles.</div>
              ) : (
                <div className="symptom-groups">
                  {Object.entries(groupedSymptoms).map(([group, items]) => (
                    <div key={group} className="symptom-group-block">
                      <h4>{getSymptomGroupLabel(group)}</h4>

                      <div className="chip-grid">
                        {items.map((symptom) => {
                          const active = selectedSymptoms.includes(symptom.code);

                          return (
                            <button
                              key={symptom.code}
                              type="button"
                              className={active ? "selection-chip active" : "selection-chip"}
                              onClick={() => toggleSymptom(symptom.code)}
                            >
                              {symptom.name}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="card expert-input-card">
              <div className="mini-title">Factores de riesgo</div>

              {riskFactors.length === 0 ? (
                <div className="empty-state-text">No hay factores de riesgo disponibles.</div>
              ) : (
                <div className="chip-grid">
                  {riskFactors.map((factor) => {
                    const active = selectedRiskFactors.includes(factor.code);

                    return (
                      <button
                        key={factor.code}
                        type="button"
                        className={active ? "selection-chip active" : "selection-chip"}
                        onClick={() => toggleRiskFactor(factor.code)}
                      >
                        {factor.name}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {error ? <div className="error-box">{error}</div> : null}
          </div>

          <div className="register-side">
            <div className="keypad-card">
              <div className="keypad">
                {keypadValues.map((key) => (
                  <button
                    key={key}
                    className="keypad-btn"
                    onClick={() => appendDigit(key)}
                    type="button"
                  >
                    {key}
                  </button>
                ))}

                <button className="keypad-btn soft" onClick={removeDigit} type="button">
                  ⌫
                </button>

                <button
                  className="keypad-btn"
                  onClick={() => appendDigit("0")}
                  type="button"
                >
                  0
                </button>

                <button
                  className="keypad-btn enter"
                  onClick={handleSave}
                  disabled={submitting}
                  type="button"
                >
                  ↵
                </button>
              </div>
            </div>

            <div className="card helper-card">
              <span className="helper-label">SISTEMA EXPERTO</span>
              <strong>Evaluación orientativa</strong>
              <p>
                La combinación de presión, síntomas y factores de riesgo ayuda a
                generar un prediagnóstico más útil.
              </p>
            </div>

            <button
              className="primary-button register-save-btn"
              onClick={handleSave}
              disabled={submitting}
              type="button"
            >
              ⌂ GUARDAR EVALUACIÓN
            </button>
          </div>
        </div>
      </div>
    </>
  );
}