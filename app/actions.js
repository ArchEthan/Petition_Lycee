"use server";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { getUser, clearSession, isAdmin } from "@/lib/auth";

const clean = (v) => String(v || "").trim();

export async function logout() { clearSession(); redirect("/"); }

export async function createPetition(formData) {
  const user = await getUser();
  if (!user) redirect("/login?error=" + encodeURIComponent("Connectez-vous pour créer une pétition"));
  const title = clean(formData.get("title")).slice(0, 150);
  const description = clean(formData.get("description")).slice(0, 5000);
  if (title.length < 5 || description.length < 20) redirect("/petitions/new?error=" + encodeURIComponent("Titre (5+) et description (20+ caractères) requis"));
  const p = await prisma.petition.create({ data: { title, description, authorId: user.id } });
  redirect(`/petitions/${p.id}`);
}

export async function sign(formData) {
  const user = await getUser();
  if (!user) redirect("/login?error=" + encodeURIComponent("Connectez-vous pour signer"));
  const petitionId = Number(formData.get("petitionId"));
  await prisma.signature.upsert({
    where: { userId_petitionId: { userId: user.id, petitionId } },
    update: {}, create: { userId: user.id, petitionId },
  });
  revalidatePath(`/petitions/${petitionId}`);
  revalidatePath("/");
}

export async function deletePetition(formData) {
  const user = await getUser();
  if (!user) redirect("/login");
  const id = Number(formData.get("petitionId"));
  const p = await prisma.petition.findUnique({ where: { id } });
  if (p && (isAdmin(user) || p.authorId === user.id)) {
    await prisma.petition.delete({ where: { id } });
  }
  revalidatePath("/");
  redirect("/");
}
