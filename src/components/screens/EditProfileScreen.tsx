import { useState } from "react";
import type { User, UserProfile, UpdateProfilePayload } from "../../types";
import AppHeader from "../layout/AppHeader";


interface EditProfileScreenProps {
  user: User;
  profile: UserProfile | null;
  onBack: () => void;
  onSave: (data: UpdateProfilePayload) => Promise<void>;
}

export default function EditProfileScreen({
  user,
  profile,
  onBack,
  onSave,
}: EditProfileScreenProps) {
  const [form, setForm] = useState<UpdateProfilePayload>({
    first_name: user.first_name,
    last_name: user.last_name,
    birth_date: profile?.birth_date || "",
    gender: profile?.gender || "",
    weight_kg: profile?.weight_kg || "",
    height_m: profile?.height_m || "",
    blood_type: profile?.blood_type || "",
    diagnosis: profile?.diagnosis || "",
    diagnosis_notes: profile?.diagnosis_notes || "",
  });

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  function updateField<K extends keyof UpdateProfilePayload>(
    key: K,
    value: UpdateProfilePayload[K]
  ) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setError("");

    if (!form.first_name?.trim() || !form.last_name?.trim()) {
      setError("Nombre y apellido son obligatorios.");
      return;
    }

    try {
      setSubmitting(true);
      await onSave({
        first_name: form.first_name.trim(),
        last_name: form.last_name.trim(),
        birth_date: form.birth_date?.trim() || "",
        gender: form.gender?.trim() || "",
        weight_kg: form.weight_kg?.trim() || "",
        height_m: form.height_m?.trim() || "",
        blood_type: form.blood_type?.trim() || "",
        diagnosis: form.diagnosis?.trim() || "",
        diagnosis_notes: form.diagnosis_notes?.trim() || "",
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : "No se pudo actualizar el perfil");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <AppHeader title="Editar perfil" showBack onBack={onBack} />

      <div className="screen-content edit-profile-content">
        <form className="edit-profile-layout" onSubmit={handleSubmit}>
          <div className="card edit-profile-main">
            <div className="form-grid-two">
              <div className="form-group">
                <label htmlFor="profile-first-name">Nombre</label>
                <input
                  id="profile-first-name"
                  className="form-input"
                  type="text"
                  value={form.first_name || ""}
                  onChange={(e) => updateField("first_name", e.target.value)}
                />
              </div>

              <div className="form-group">
                <label htmlFor="profile-last-name">Apellido</label>
                <input
                  id="profile-last-name"
                  className="form-input"
                  type="text"
                  value={form.last_name || ""}
                  onChange={(e) => updateField("last_name", e.target.value)}
                />
              </div>
            </div>

            <div className="form-grid-two">
              <div className="form-group">
                <label htmlFor="profile-birth-date">Fecha de nacimiento</label>
                <input
                  id="profile-birth-date"
                  className="form-input"
                  type="text"
                  placeholder="Ej. 14 de mayo, 1952"
                  value={form.birth_date || ""}
                  onChange={(e) => updateField("birth_date", e.target.value)}
                />
              </div>

              <div className="form-group">
                <label htmlFor="profile-gender">Género</label>
                <input
                  id="profile-gender"
                  className="form-input"
                  type="text"
                  placeholder="Ej. Masculino"
                  value={form.gender || ""}
                  onChange={(e) => updateField("gender", e.target.value)}
                />
              </div>
            </div>

            <div className="form-grid-two">
              <div className="form-group">
                <label htmlFor="profile-weight">Peso</label>
                <input
                  id="profile-weight"
                  className="form-input"
                  type="text"
                  placeholder="Ej. 78.5 kg"
                  value={form.weight_kg || ""}
                  onChange={(e) => updateField("weight_kg", e.target.value)}
                />
              </div>

              <div className="form-group">
                <label htmlFor="profile-height">Altura</label>
                <input
                  id="profile-height"
                  className="form-input"
                  type="text"
                  placeholder="Ej. 1.75 m"
                  value={form.height_m || ""}
                  onChange={(e) => updateField("height_m", e.target.value)}
                />
              </div>
            </div>

            <div className="form-grid-two">
              <div className="form-group">
                <label htmlFor="profile-blood-type">Tipo de sangre</label>
                <input
                  id="profile-blood-type"
                  className="form-input"
                  type="text"
                  placeholder="Ej. O+"
                  value={form.blood_type || ""}
                  onChange={(e) => updateField("blood_type", e.target.value)}
                />
              </div>

              <div className="form-group">
                <label htmlFor="profile-diagnosis">Diagnóstico</label>
                <input
                  id="profile-diagnosis"
                  className="form-input"
                  type="text"
                  placeholder="Ej. Hipertensión Grado 1"
                  value={form.diagnosis || ""}
                  onChange={(e) => updateField("diagnosis", e.target.value)}
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="profile-notes">Notas clínicas</label>
              <textarea
                id="profile-notes"
                className="form-input textarea-input"
                placeholder="Ej. Tratamiento activo con Losartán 50mg diario."
                value={form.diagnosis_notes || ""}
                onChange={(e) => updateField("diagnosis_notes", e.target.value)}
              />
            </div>

            {error ? <div className="error-box">{error}</div> : null}
          </div>

          <div className="edit-profile-side">
            <div className="card helper-card">
              <span className="helper-label">PERFIL CLÍNICO</span>
              <strong>Mantén la información actualizada</strong>
              <p>
                Esto mejora la presentación del perfil y la utilidad de la app
                para seguimiento médico.
              </p>
            </div>

            <button type="submit" className="primary-button" disabled={submitting}>
              {submitting ? "Guardando..." : "Guardar cambios"}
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