import { useState } from "react";
import AppHeader from "../layout/AppHeader";


export interface ContactFormData {
  full_name: string;
  relationship: string;
  phone: string;
}

interface AddContactScreenProps {
  onBack: () => void;
  onSave: (data: ContactFormData) => Promise<void>;
}

export default function AddContactScreen({
  onBack,
  onSave,
}: AddContactScreenProps) {
  const [form, setForm] = useState<ContactFormData>({
    full_name: "",
    relationship: "",
    phone: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  function updateField<K extends keyof ContactFormData>(
    key: K,
    value: ContactFormData[K]
  ) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setError("");

    if (!form.full_name.trim() || !form.relationship.trim() || !form.phone.trim()) {
      setError("Todos los campos son obligatorios.");
      return;
    }

    try {
      setSubmitting(true);
      await onSave({
        full_name: form.full_name.trim(),
        relationship: form.relationship.trim(),
        phone: form.phone.trim(),
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : "No se pudo guardar el contacto");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <AppHeader title="Añadir contacto" showBack onBack={onBack} />

      <div className="screen-content add-contact-content">
        <form className="add-contact-layout" onSubmit={handleSubmit}>
          <div className="card add-contact-main">
            <div className="form-group">
              <label htmlFor="contact-full-name">Nombre completo</label>
              <input
                id="contact-full-name"
                className="form-input"
                type="text"
                placeholder="Ej. Elena López García"
                value={form.full_name}
                onChange={(e) => updateField("full_name", e.target.value)}
              />
            </div>

            <div className="form-group">
              <label htmlFor="contact-relationship">Relación</label>
              <input
                id="contact-relationship"
                className="form-input"
                type="text"
                placeholder="Ej. Esposa, hijo, hermana"
                value={form.relationship}
                onChange={(e) => updateField("relationship", e.target.value)}
              />
            </div>

            <div className="form-group">
              <label htmlFor="contact-phone">Teléfono</label>
              <input
                id="contact-phone"
                className="form-input"
                type="text"
                placeholder="Ej. +52 998 123 4567"
                value={form.phone}
                onChange={(e) => updateField("phone", e.target.value)}
              />
            </div>

            {error ? <div className="error-box">{error}</div> : null}
          </div>

          <div className="add-contact-side">
            <div className="card helper-card">
              <span className="helper-label">EMERGENCIA</span>
              <strong>Agrega a la persona correcta</strong>
              <p>
                Este contacto podrá usarse como referencia rápida en caso de
                urgencia o seguimiento.
              </p>
            </div>

            <button type="submit" className="primary-button" disabled={submitting}>
              {submitting ? "Guardando..." : "Guardar contacto"}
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