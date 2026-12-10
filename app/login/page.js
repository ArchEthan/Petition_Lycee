export default function Login({ searchParams }) {
  return (
    <div className="card form">
      <h1>Connexion</h1>
      {searchParams.error && <p className="err">{searchParams.error}</p>}
      <p className="muted">Connectez-vous avec votre compte Microsoft du lycée (@lycee-saintdenis.com) pour créer ou signer une pétition.</p>
      <a href="/api/auth/microsoft/login" className="btn">
        <svg width="20" height="20" viewBox="0 0 21 21" aria-hidden="true">
          <rect x="1" y="1" width="9" height="9" fill="#f25022" /><rect x="11" y="1" width="9" height="9" fill="#7fba00" />
          <rect x="1" y="11" width="9" height="9" fill="#00a4ef" /><rect x="11" y="11" width="9" height="9" fill="#ffb900" />
        </svg>
        Se connecter avec Microsoft
      </a>
    </div>
  );
}
