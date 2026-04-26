import type { User, UserProfile, EmergencyContact, NotificationPreferences } from "../../types";
import AppHeader from "../layout/AppHeader";


interface ProfileScreenProps {
  user: User;
  profile: UserProfile | null;
  contacts: EmergencyContact[];
  notifications: NotificationPreferences | null;
  onBack?: () => void;
  onLogout: () => void;
  onAddContact: () => void;
  onEditContact: (contact: EmergencyContact) => void;
  onGoNotifications: () => void;
  onEditProfile: () => void;
}

export default function ProfileScreen({
  user,
  profile,
  contacts,
  notifications,
  onBack,
  onLogout,
  onAddContact,
  onEditContact,
  onGoNotifications,
  onEditProfile,
}: ProfileScreenProps) {
  return (
    <>
      <AppHeader title="Perfil" showBack={!!onBack} onBack={onBack} />

      <div className="screen-content">
        <div className="card profile-card">
          <div className="profile-avatar-large">👤</div>
          <h2>{user.full_name}</h2>
          <p>{user.email}</p>

          <div className="profile-mini-stats">
            <div>
              <span>Diagnóstico</span>
              <strong>{profile?.diagnosis || "No definido"}</strong>
            </div>

            <div>
              <span>Grupo sanguíneo</span>
              <strong>{profile?.blood_type || "No definido"}</strong>
            </div>
          </div>

          <button className="secondary-large-button profile-edit-btn" onClick={onEditProfile}>
            Editar perfil
          </button>
        </div>

        <div className="section-title">Información personal</div>
        <div className="card data-list">
          <div className="data-row">
            <span>NOMBRE</span>
            <strong>{user.full_name}</strong>
          </div>
          <div className="data-row">
            <span>FECHA DE NACIMIENTO</span>
            <strong>{profile?.birth_date || "No definida"}</strong>
          </div>
          <div className="data-row">
            <span>GÉNERO</span>
            <strong>{profile?.gender || "No definido"}</strong>
          </div>
        </div>

        <div className="section-title">Datos médicos</div>
        <div className="stats-two-grid">
          <div className="card center">
            <span>PESO</span>
            <strong>{profile?.weight_kg || "No definido"}</strong>
          </div>
          <div className="card center">
            <span>ALTURA</span>
            <strong>{profile?.height_m || "No definida"}</strong>
          </div>
        </div>

        <div className="diagnosis-card">
          <span>DIAGNÓSTICO PRINCIPAL</span>
          <strong>{profile?.diagnosis || "No definido"}</strong>
          <p>{profile?.diagnosis_notes || "Sin notas registradas."}</p>
        </div>

        <div className="profile-section-header">
          <div className="section-title">Contactos de emergencia</div>
          <button className="filter-link" onClick={onAddContact}>
            AÑADIR
          </button>
        </div>

        <div className="contact-stack">
          {contacts.length === 0 ? (
            <div className="card">No hay contactos registrados.</div>
          ) : (
            contacts.map((contact) => (
              <div key={contact.id} className="contact-card">
                <div className="contact-left">
                  <div className="contact-avatar">
                    {contact.full_name
                      .split(" ")
                      .slice(0, 2)
                      .map((part) => part[0]?.toUpperCase() || "")
                      .join("")}
                  </div>

                  <div>
                    <strong>{contact.full_name}</strong>
                    <span>
                      {contact.relationship} • {contact.phone}
                    </span>
                  </div>
                </div>

                <button
                  className="phone-btn"
                  onClick={() => onEditContact(contact)}
                >
                  ✎
                </button>
              </div>
            ))
          )}
        </div>

        <div className="section-title">Configuración actual</div>
        <div className="card settings-list">
          <div className="setting-row">
            <span>Alertas críticas</span>
            <b>{notifications?.critical_alerts ? "Activas" : "Desactivadas"}</b>
          </div>
          <div className="setting-row">
            <span>Recordatorios de medicación</span>
            <b>{notifications?.medication_reminders ? "Activos" : "Desactivados"}</b>
          </div>
          <div className="setting-row">
            <span>Medición diaria</span>
            <b>{notifications?.daily_measurement ? "Activa" : "Desactivada"}</b>
          </div>
        </div>

        <button className="secondary-large-button" onClick={onGoNotifications}>
          Configurar notificaciones
        </button>

        <button className="logout-button" onClick={onLogout}>
          Cerrar sesión
        </button>
      </div>
    </>
  );
}