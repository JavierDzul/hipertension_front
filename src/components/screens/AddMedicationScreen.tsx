import { useState } from "react";
import AppHeader from "../layout/AppHeader";


export interface NewMedicationForm {
  name: string;
  dose: string;
  time: string;
  frequency: string;
  notes: string;
}

interface AddMedicationScreenProps {
  onBack: () => void;
  onSave: (data: NewMedicationForm) => void;
}

const frequencyOptions = [
  "Diario",
  "Cada 12 horas",
  "Cada 24 horas",
  "Solo por indicación médica",
];

export default function AddMedicationScreen({
  onBack,
  onSave,
}: AddMedicationScreenProps) {
  const [form, setForm] = useState<NewMedicationForm>({
    name: "",
    dose: "",
    time: "08:00",
    frequency: "Diario",
    notes: "",
  });

  const [error, setError] = useState("");

  function updateField<K extends keyof NewMedicationForm>(
    key: K,
    value: NewMedicationForm[K]
  ) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setError("");

    if (!form.name.trim()) {
      setError("Debes ingresar el nombre del medicamento.");
      return;
    }

    if (!form.dose.trim()) {
      setError("Debes ingresar la dosis.");
      return;
    }

    if (!form.time.trim()) {
      setError("Debes seleccionar una hora.");
      return;
    }

    onSave({
      name: form.name.trim(),
      dose: form.dose.trim(),
      time: form.time,
      frequency: form.frequency,
      notes: form.notes.trim(),
    });
  }

  return (
    <>
      <AppHeader title="Añadir medicación" showBack onBack={onBack} />

      <div className="screen-content add-medication-content">
        <form className="add-medication-layout" onSubmit={handleSubmit}>
          <div className="card add-medication-main">
            <div className="form-group">
              <label htmlFor="med-name">Nombre del medicamento</label>
              <input
                id="med-name"
                className="form-input"
                type="text"
                placeholder="Ej. Amlodipino"
                value={form.name}
                onChange={(e) => updateField("name", e.target.value)}
              />
            </div>

            <div className="form-grid-two">
              <div className="form-group">
                <label htmlFor="med-dose">Dosis</label>
                <input
                  id="med-dose"
                  className="form-input"
                  type="text"
                  placeholder="Ej. 5mg"
                  value={form.dose}
                  onChange={(e) => updateField("dose", e.target.value)}
                />
              </div>

              <div className="form-group">
                <label htmlFor="med-time">Hora</label>
                <input
                  id="med-time"
                  className="form-input"
                  type="time"
                  value={form.time}
                  onChange={(e) => updateField("time", e.target.value)}
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="med-frequency">Frecuencia</label>
              <select
                id="med-frequency"
                className="form-input"
                value={form.frequency}
                onChange={(e) => updateField("frequency", e.target.value)}
              >
                {frequencyOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="med-notes">Indicaciones adicionales</label>
              <textarea
                id="med-notes"
                className="form-input textarea-input"
                placeholder="Ej. Tomar con o sin alimentos"
                value={form.notes}
                onChange={(e) => updateField("notes", e.target.value)}
              />
            </div>

            {error ? <div className="error-box">{error}</div> : null}
          </div>

          <div className="add-medication-side">
            <div className="card helper-card">
              <span className="helper-label">RECOMENDACIÓN</span>
              <strong>Registra el horario exacto</strong>
              <p>
                Esto permite mostrar recordatorios más útiles y mejorar el
                seguimiento diario.
              </p>
            </div>

            <button type="submit" className="primary-button">
              Guardar medicamento
            </button>

            <button
              type="button"
              className="secondary-large-button"
              onClick={onBack}
            >
              Cancelar
            </button>
          </div>
        </form>
      </div>
    </>
  );
}