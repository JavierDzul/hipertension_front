import { useMemo } from "react";
import type { Medication } from "../../types";
import AppHeader from "../layout/AppHeader";


interface MedicationScreenProps {
  medications: Medication[];
  onBack?: () => void;
  onNavigate?: (screen: "add-medication") => void;
  onMarkTaken: (medicationId: number) => Promise<void>;
}

function isTakenToday(lastTakenAt: string | null) {
  if (!lastTakenAt) return false;

  const takenDate = new Date(lastTakenAt);
  const now = new Date();

  return (
    takenDate.getFullYear() === now.getFullYear() &&
    takenDate.getMonth() === now.getMonth() &&
    takenDate.getDate() === now.getDate()
  );
}

function splitMedicationsByTime(medications: Medication[]) {
  const morning: Medication[] = [];
  const night: Medication[] = [];

  for (const medication of medications) {
    const hour = Number(medication.time.split(":")[0] || "0");
    if (hour < 12) {
      morning.push(medication);
    } else {
      night.push(medication);
    }
  }

  return { morning, night };
}

export default function MedicationScreen({
  medications,
  onBack,
  onNavigate,
  onMarkTaken,
}: MedicationScreenProps) {
  const { morning, night } = useMemo(
    () => splitMedicationsByTime(medications),
    [medications]
  );

  const { takenCount, totalCount, progress } = useMemo(() => {
    const taken = medications.filter((item) => isTakenToday(item.last_taken_at)).length;
    const total = medications.length;
    const percentage = total === 0 ? 0 : Math.round((taken / total) * 100);

    return {
      takenCount: taken,
      totalCount: total,
      progress: percentage,
    };
  }, [medications]);

  return (
    <>
      <AppHeader title="Medicación" showBack={!!onBack} onBack={onBack} />

      <div className="screen-content medication-screen-content">
        <div className="medication-layout">
          <div className="medication-main">
            <div className="card medication-progress-card">
              <div className="progress-ring">
                <div className="progress-ring-inner">{progress}%</div>
              </div>

              <div className="progress-copy">
                <span>ESTADO ACTUAL</span>
                <strong>Progreso del día</strong>
                <p>
                  {takenCount} de {totalCount} tomas realizadas
                </p>
              </div>
            </div>

            <section className="section-block">
              <h3 className="section-title subtle">☀ MAÑANA</h3>

              <div className="medication-stack">
                {morning.length === 0 ? (
                  <div className="card">No hay medicamentos programados por la mañana.</div>
                ) : (
                  morning.map((item) => {
                    const taken = isTakenToday(item.last_taken_at);

                    return (
                      <div key={item.id} className="card medication-night-card">
                        <div className="medication-item-card simple">
                          <div className="medication-item-left">
                            <div className={taken ? "medication-icon success" : "medication-icon info"}>
                              {taken ? "⌘" : "◌"}
                            </div>

                            <div className="medication-item-copy">
                              <strong>{item.name}</strong>
                              <span>
                                {item.dose} • {item.time}
                              </span>
                            </div>
                          </div>

                          <div className={taken ? "status-pill-small taken" : "status-pill-small pending"}>
                            {taken ? "✓ Tomado" : "Pendiente"}
                          </div>
                        </div>

                        <div className="medication-note">
                          ◷ {item.notes ?? item.frequency}
                        </div>

                        {!taken ? (
                          <button
                            className="primary-button"
                            onClick={() => void onMarkTaken(item.id)}
                          >
                            ⌂ MARCAR COMO TOMADO
                          </button>
                        ) : null}
                      </div>
                    );
                  })
                )}
              </div>
            </section>

            <section className="section-block">
              <h3 className="section-title subtle">☾ TARDE / NOCHE</h3>

              <div className="medication-stack">
                {night.length === 0 ? (
                  <div className="card">No hay medicamentos programados por la tarde o noche.</div>
                ) : (
                  night.map((item) => {
                    const taken = isTakenToday(item.last_taken_at);

                    return (
                      <div key={item.id} className="card medication-night-card">
                        <div className="medication-item-card simple">
                          <div className="medication-item-left">
                            <div className={taken ? "medication-icon success" : "medication-icon info"}>
                              {taken ? "⌘" : "◌"}
                            </div>

                            <div className="medication-item-copy">
                              <strong>{item.name}</strong>
                              <span>
                                {item.dose} • {item.time}
                              </span>
                            </div>
                          </div>

                          <div className={taken ? "status-pill-small taken" : "status-pill-small pending"}>
                            {taken ? "✓ Tomado" : "Pendiente"}
                          </div>
                        </div>

                        <div className="medication-note">
                          ◷ {item.notes ?? item.frequency}
                        </div>

                        {!taken ? (
                          <button
                            className="primary-button"
                            onClick={() => void onMarkTaken(item.id)}
                          >
                            ⌂ MARCAR COMO TOMADO
                          </button>
                        ) : null}
                      </div>
                    );
                  })
                )}
              </div>
            </section>
          </div>

          <div className="medication-side">
            <div className="warning-card">
              “Mantener un horario constante ayuda a que su presión arterial se
              mantenga estable durante todo el día.”
            </div>

            <button
              className="secondary-large-button"
              onClick={() => onNavigate?.("add-medication")}
            >
              + Añadir medicación
            </button>
          </div>
        </div>
      </div>
    </>
  );
}