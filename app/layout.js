import "./globals.css";
import Link from "next/link";
import { getUser } from "@/lib/auth";
import { logout } from "./actions";

export const metadata = { title: "Pétitions – Lycée Saint-Denis" };

export default async function RootLayout({ children }) {
  const user = await getUser();
  return (
    <html lang="fr">
      <body>
        <header>
          <Link href="/" className="logo">✊ Pétitions du lycée</Link>
          <nav>
            {user ? (
              <>
                <Link href="/petitions/new">Créer une pétition</Link>
                <span className="muted">{user.email}</span>
                <form action={logout}><button className="ghost">Déconnexion</button></form>
              </>
            ) : (
              <>
                <Link href="/login">Connexion</Link>
                <Link href="/register">Inscription</Link>
              </>
            )}
          </nav>
        </header>
        <main>{children}</main>
      </body>
    </html>
  );
}
