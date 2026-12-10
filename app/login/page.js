import Link from "next/link";
import { login } from "@/app/actions";

export default function Login({ searchParams }) {
  return (
    <form action={login} className="card form">
      <h1>Connexion</h1>
      {searchParams.msg && <p className="ok">{searchParams.msg}</p>}
      {searchParams.error && <p className="err">{searchParams.error}</p>}
      <label>Adresse mail<input name="email" type="email" required placeholder="prenom.nom@lycee-saintdenis.com" /></label>
      <label>Mot de passe<input name="password" type="password" required /></label>
      <button>Se connecter</button>
      <p className="muted">Pas de compte ? <Link href="/register">Inscrivez-vous</Link></p>
    </form>
  );
}
