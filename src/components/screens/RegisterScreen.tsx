import { useState } from "react";

interface RegisterScreenProps {
  onSubmit: (data: {
    first_name: string;
    last_name: string;
    email: string;
    password: string;
  }) => Promise<void>;
  onGoLogin: () => void;
}

export default function RegisterScreen({
  onSubmit,
  onGoLogin,
}: RegisterScreenProps) {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setError("");

    if (!firstName.trim() || !lastName.trim() || !email.trim() || !password.trim()) {
      setError("Todos los campos son obligatorios.");
      return;
    }

    try {
      setSubmitting(true);
      await onSubmit({
        first_name: firstName.trim(),
        last_name: lastName.trim(),
        email: email.trim(),
        password: password.trim(),
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : "No se pudo registrar");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="auth-screen">
      <div className="auth-card">
        <div className="auth-brand">
          <h1>Crear cuenta</h1>
          <p>Configura tu perfil para iniciar el seguimiento clínico.</p>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="form-grid-two">
            <div className="form-group">
              <label htmlFor="register-first-name">Nombre</label>
              <input
                id="register-first-name"
                className="form-input"
                type="text"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                placeholder="Ricardo"
              />
            </div>

            <div className="form-group">
              <label htmlFor="register-last-name">Apellido</label>
              <input
                id="register-last-name"
                className="form-input"
                type="text"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                placeholder="García"
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="register-email">Correo</label>
            <input
              id="register-email"
              className="form-input"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="ejemplo@correo.com"
            />
          </div>

          <div className="form-group">
            <label htmlFor="register-password">Contraseña</label>
            <input
              id="register-password"
              className="form-input"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="******"
            />
          </div>

          {error ? <div className="error-box">{error}</div> : null}

          <button type="submit" className="primary-button" disabled={submitting}>
            {submitting ? "Creando..." : "Registrarme"}
          </button>

          <button
            type="button"
            className="secondary-large-button"
            onClick={onGoLogin}
          >
            Ya tengo cuenta
          </button>
        </form>
      </div>
    </div>
  );
}