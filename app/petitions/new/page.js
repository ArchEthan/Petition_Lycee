import { redirect } from "next/navigation";
import { getUser } from "@/lib/auth";
import { createPetition } from "@/app/actions";

export default async function NewPetition({ searchParams }) {
  if (!(await getUser())) redirect("/login?error=Connectez-vous%20pour%20cr%C3%A9er%20une%20p%C3%A9tition");
  return (
    <form action={createPetition} className="card form">
      <h1>Nouvelle pétition</h1>
      {searchParams.error && <p className="err">{searchParams.error}</p>}
      <label>Titre<input name="title" required maxLength={150} /></label>
      <label>Description<textarea name="description" required rows={8} maxLength={5000} /></label>
      <button>Publier</button>
    </form>
  );
}
