import type { Medication } from "../../types";
import AppHeader from "../layout/AppHeader";


interface MedicationSavedScreenProps {
  onBack: () => void;
  onGoMedication: () => void;
  medication: Medication | null;
}

export default function MedicationSavedScreen({
  onBack,
  onGoMedication,
  medication,
}: MedicationSavedScreenProps) {
  return (
    <>
      <AppHeader title="Medicación" showBack onBack={onBack} />

      <div className="screen-content medication-saved-content">
        <div className="medication-saved-layout">
          <div className="card saved-hero-card">
            <div className="saved-icon-wrap">
              <div className="saved-icon-circle">
                <span>✓</span>
              </div>
            </div>

            <div className="saved-copy">
              <span className="saved-label">REGISTRO EXITOSO</span>
              <h2>Medicamento guardado correctamente</h2>
              <p>
                El medicamento fue agregado al tratamiento diario del paciente.
              </p>
            </div>
          </div>

          <div className="card saved-summary-card">
            <div className="saved-summary-row">
              <span>Medicamento</span>
              <strong>{medication?.name ?? "Sin dato"}</strong>
            </div>

            <div className="saved-summary-row">
              <span>Dosis</span>
              <strong>{medication?.dose ?? "Sin dato"}</strong>
            </div>

            <div className="saved-summary-row">
              <span>Hora</span>
              <strong>{medication?.time ?? "Sin dato"}</strong>
            </div>

            <div className="saved-summary-row">
              <span>Frecuencia</span>
              <strong>{medication?.frequency ?? "Sin dato"}</strong>
            </div>
          </div>

          <div className="saved-actions">
            <button className="primary-button" onClick={onGoMedication}>
              Volver a medicación
            </button>

            <button className="secondary-large-button" onClick={onBack}>
              Ir al inicio
            </button>
          </div>
        </div>
      </div>
    </>
  );
}