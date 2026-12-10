import Link from "next/link";
import { prisma } from "@/lib/prisma";
export const dynamic = "force-dynamic";

export default async function Home() {
  const petitions = await prisma.petition.findMany({
    orderBy: { createdAt: "desc" },
    include: { _count: { select: { signatures: true } } },
  });
  return (
    <>
      <h1>Pétitions en cours</h1>
      {petitions.length === 0 && <p className="muted">Aucune pétition pour le moment.</p>}
      <div className="list">
        {petitions.map((p) => (
          <Link key={p.id} href={`/petitions/${p.id}`} className="card">
            <h2>{p.title}</h2>
            <p className="muted">{p.description.slice(0, 160)}{p.description.length > 160 ? "…" : ""}</p>
            <strong>{p._count.signatures} signature{p._count.signatures > 1 ? "s" : ""}</strong>
          </Link>
        ))}
      </div>
    </>
  );
}
