import { useState } from "react";

import type { ContactFormData } from "./AddContactScreen";
import type { EmergencyContact } from "../../types";
import AppHeader from "../layout/AppHeader";

interface EditContactScreenProps {
  contact: EmergencyContact;
  onBack: () => void;
  onSave: (id: number, data: ContactFormData) => Promise<void>;
  onDelete: (id: number) => Promise<void>;
}

export default function EditContactScreen({
  contact,
  onBack,
  onSave,
  onDelete,
}: EditContactScreenProps) {
  const [form, setForm] = useState<ContactFormData>({
    full_name: contact.full_name,
    relationship: contact.relationship,
    phone: contact.phone,
  });
  const [submitting, setSubmitting] = useState(false);
  const [deleting, setDeleting] = useState(false);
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
      await onSave(contact.id, {
        full_name: form.full_name.trim(),
        relationship: form.relationship.trim(),
        phone: form.phone.trim(),
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : "No se pudo actualizar el contacto");
    } finally {
      setSubmitting(false);
    }
  }

  async function handleDelete() {
    const confirmed = window.confirm("¿Deseas eliminar este contacto?");
    if (!confirmed) return;

    try {
      setDeleting(true);
      await onDelete(contact.id);
    } catch (err) {
      setError(err instanceof Error ? err.message : "No se pudo eliminar el contacto");
    } finally {
      setDeleting(false);
    }
  }

  return (
    <>
      <AppHeader title="Editar contacto" showBack onBack={onBack} />

      <div className="screen-content add-contact-content">
        <form className="add-contact-layout" onSubmit={handleSubmit}>
          <div className="card add-contact-main">
            <div className="form-group">
              <label htmlFor="edit-contact-full-name">Nombre completo</label>
              <input
                id="edit-contact-full-name"
                className="form-input"
                type="text"
                value={form.full_name}
                onChange={(e) => updateField("full_name", e.target.value)}
              />
            </div>

            <div className="form-group">
              <label htmlFor="edit-contact-relationship">Relación</label>
              <input
                id="edit-contact-relationship"
                className="form-input"
                type="text"
                value={form.relationship}
                onChange={(e) => updateField("relationship", e.target.value)}
              />
            </div>

            <div className="form-group">
              <label htmlFor="edit-contact-phone">Teléfono</label>
              <input
                id="edit-contact-phone"
                className="form-input"
                type="text"
                value={form.phone}
                onChange={(e) => updateField("phone", e.target.value)}
              />
            </div>

            {error ? <div className="error-box">{error}</div> : null}
          </div>

          <div className="add-contact-side">
            <div className="card helper-card">
              <span className="helper-label">CONTACTO ACTUAL</span>
              <strong>{contact.full_name}</strong>
              <p>
                Actualiza la relación o el teléfono para mantener la ficha al día.
              </p>
            </div>

            <button type="submit" className="primary-button" disabled={submitting}>
              {submitting ? "Guardando..." : "Guardar cambios"}
            </button>

            <button
              type="button"
              className="danger-button"
              onClick={() => void handleDelete()}
              disabled={deleting}
            >
              {deleting ? "Eliminando..." : "Eliminar contacto"}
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