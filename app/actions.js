"use server";
import bcrypt from "bcryptjs";
import crypto from "crypto";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { getUser, setSession, clearSession, isAdmin } from "@/lib/auth";
import { sendMail } from "@/lib/mail";

const EMAIL_RE = /^[^\s@]+@lycee-saintdenis\.com$/;
const clean = (v) => String(v || "").trim();

export async function register(formData) {
  const email = clean(formData.get("email")).toLowerCase();
  const password = String(formData.get("password") || "");
  if (!EMAIL_RE.test(email)) redirect("/register?error=" + encodeURIComponent("Utilisez votre adresse @lycee-saintdenis.com"));
  if (password.length < 8) redirect("/register?error=" + encodeURIComponent("Mot de passe : 8 caractères minimum"));
  if (await prisma.user.findUnique({ where: { email } })) redirect("/register?error=" + encodeURIComponent("Un compte existe déjà avec cette adresse"));

  const verifyToken = crypto.randomBytes(32).toString("hex");
  await prisma.user.create({ data: { email, passwordHash: await bcrypt.hash(password, 10), verifyToken } });
  const link = `${process.env.APP_URL || "http://localhost:3000"}/verify?token=${verifyToken}`;
  await sendMail(email, "Confirmez votre inscription", `<p>Bienvenue ! Confirmez votre adresse :</p><p><a href="${link}">${link}</a></p>`);
  redirect("/login?msg=" + encodeURIComponent("Compte créé : cliquez sur le lien reçu par mail pour l'activer."));
}

export async function login(formData) {
  const email = clean(formData.get("email")).toLowerCase();
  const user = await prisma.user.findUnique({ where: { email } });
  const ok = user && (await bcrypt.compare(String(formData.get("password") || ""), user.passwordHash));
  if (!ok) redirect("/login?error=" + encodeURIComponent("Identifiants incorrects"));
  if (!user.verified) redirect("/login?error=" + encodeURIComponent("Adresse non confirmée : vérifiez vos mails"));
  await setSession(user.id);
  redirect("/");
}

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
    await prisma.petition.delete({ where: { id } }); // les signatures sont supprimées en cascade
  }
  revalidatePath("/");
  redirect("/");
}
