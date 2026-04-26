import type { Medication } from "../../types";

interface MedicationTodayCardProps {
  medications: Medication[];
  onOpenMedication: () => void;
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

function formatHour(time: string) {
  const [hourText, minuteText] = time.split(":");
  const hour = Number(hourText || "0");
  const minute = minuteText || "00";

  const suffix = hour >= 12 ? "PM" : "AM";
  const hour12 = hour % 12 === 0 ? 12 : hour % 12;

  return `${hour12}:${minute} ${suffix}`;
}

export default function MedicationTodayCard({
  medications,
  onOpenMedication,
}: MedicationTodayCardProps) {
  const todaysMedications = medications
    .filter((item) => item.is_active)
    .sort((a, b) => a.time.localeCompare(b.time))
    .slice(0, 3);

  return (
    <section className="section-block">
      <h3 className="section-title">Medicamentos de hoy</h3>

      <div className="card soft-card">
        {todaysMedications.length === 0 ? (
          <div className="empty-state-text">
            No hay medicamentos registrados todavía.
          </div>
        ) : (
          todaysMedications.map((item) => {
            const taken = isTakenToday(item.last_taken_at);

            return (
              <div key={item.id} className="med-item">
                <div className="med-item-left">
                  <div className={taken ? "med-check" : "med-check empty"}>
                    {taken ? "✓" : ""}
                  </div>
                  <div>
                    <strong>{item.name}</strong>
                    <span>
                      {formatHour(item.time)} • {item.dose}
                    </span>
                  </div>
                </div>

                {taken ? <b>Tomado</b> : <b className="pending-text">Pendiente</b>}
              </div>
            );
          })
        )}

        <button className="primary-button" onClick={onOpenMedication}>
          Ver medicación
        </button>
      </div>
    </section>
  );
}