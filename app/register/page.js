import Link from "next/link";
import { register } from "@/app/actions";

export default function Register({ searchParams }) {
  return (
    <form action={register} className="card form">
      <h1>Inscription</h1>
      {searchParams.error && <p className="err">{searchParams.error}</p>}
      <label>Adresse mail du lycée<input name="email" type="email" required pattern=".+@lycee-saintdenis\.com" placeholder="prenom.nom@lycee-saintdenis.com" /></label>
      <label>Choisissez un mot de passe pour ce site<input name="password" type="password" required minLength={8} /></label>
      <p className="muted">⚠️ Ne saisissez surtout pas le mot de passe de votre messagerie : créez-en un nouveau, propre à ce site. Un mail de confirmation vous sera envoyé.</p>
      <button>Créer mon compte</button>
      <p className="muted">Déjà inscrit ? <Link href="/login">Connexion</Link></p>
    </form>
  );
}
