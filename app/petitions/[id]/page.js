import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getUser, isAdmin } from "@/lib/auth";
import DeleteButton from "@/components/DeleteButton";
import { sign, deletePetition } from "@/app/actions";
export const dynamic = "force-dynamic";

export default async function PetitionPage({ params }) {
  const id = Number(params.id);
  if (!Number.isInteger(id)) notFound();
  const p = await prisma.petition.findUnique({ where: { id }, include: { _count: { select: { signatures: true } } } });
  if (!p) notFound();
  const user = await getUser();
  const signed = user && (await prisma.signature.findUnique({ where: { userId_petitionId: { userId: user.id, petitionId: id } } }));
  const canDelete = user && (isAdmin(user) || p.authorId === user.id);
  return (
    <article className="card">
      <h1>{p.title}</h1>
      <p className="muted">Créée le {p.createdAt.toLocaleDateString("fr-FR")}</p>
      <p style={{ whiteSpace: "pre-wrap" }}>{p.description}</p>
      <p><strong>{p._count.signatures} signature{p._count.signatures > 1 ? "s" : ""}</strong></p>
      {!user && <p>🔒 <Link href="/login">Connectez-vous</Link> avec votre adresse du lycée pour signer.</p>}
      {user && signed && <p className="ok">✅ Vous avez signé cette pétition.</p>}
      {user && !signed && (
        <form action={sign}>
          <input type="hidden" name="petitionId" value={id} />
          <button>Signer la pétition</button>
        </form>
      )}
      {canDelete && (
        <form action={deletePetition} style={{ marginTop: 16 }}>
          <input type="hidden" name="petitionId" value={id} />
          <DeleteButton />
        </form>
      )}
    </article>
  );
}
