import { useState } from "react";

interface LoginScreenProps {
  onSubmit: (data: { email: string; password: string }) => Promise<void>;
  onGoRegister: () => void;
}

export default function LoginScreen({
  onSubmit,
  onGoRegister,
}: LoginScreenProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setError("");

    if (!email.trim() || !password.trim()) {
      setError("Debes completar correo y contraseña.");
      return;
    }

    try {
      setSubmitting(true);
      await onSubmit({
        email: email.trim(),
        password: password.trim(),
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : "No se pudo iniciar sesión");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="auth-screen">
      <div className="auth-card">
        <div className="auth-brand">
          <h1>CardioCare</h1>
          <p>Monitoreo cardiovascular y adherencia al tratamiento.</p>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="login-email">Correo</label>
            <input
              id="login-email"
              className="form-input"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="ejemplo@correo.com"
            />
          </div>

          <div className="form-group">
            <label htmlFor="login-password">Contraseña</label>
            <input
              id="login-password"
              className="form-input"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="******"
            />
          </div>

          {error ? <div className="error-box">{error}</div> : null}

          <button type="submit" className="primary-button" disabled={submitting}>
            {submitting ? "Ingresando..." : "Iniciar sesión"}
          </button>

          <button
            type="button"
            className="secondary-large-button"
            onClick={onGoRegister}
          >
            Crear cuenta
          </button>
        </form>
      </div>
    </div>
  );
}