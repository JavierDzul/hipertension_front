interface AppHeaderProps {
  title?: string;
  subtitle?: string;
  showGreeting?: boolean;
  showBack?: boolean;
  onBack?: () => void;
  userName?: string;
}

export default function AppHeader({
  title,
  subtitle,
  showGreeting = false,
  showBack = false,
  onBack,
  userName = "Usuario",
}: AppHeaderProps) {
  return (
    <header className="app-header">
      <div className="app-header-top">
        {showBack ? (
          <button
            className="icon-btn"
            type="button"
            aria-label="Volver"
            onClick={onBack}
          >
            ←
          </button>
        ) : (
          <div className="profile-mini">
            <div className="avatar">👤</div>
            <span className="profile-name">{userName}</span>
          </div>
        )}

        <button className="icon-btn" type="button" aria-label="Notificaciones">
          ◔
        </button>
      </div>

      {showGreeting ? (
        <div className="app-header-body">
          <h1>Buenos días</h1>
          <p>Monitoreo cardiovascular diario</p>
        </div>
      ) : (
        <div className="app-header-body">
          <h1>{title}</h1>
          {subtitle ? <p>{subtitle}</p> : null}
        </div>
      )}
    </header>
  );
}