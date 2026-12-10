import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(req) {
  const token = new URL(req.url).searchParams.get("token");
  const user = token && (await prisma.user.findUnique({ where: { verifyToken: token } }));
  if (!user) return NextResponse.redirect(new URL("/login?error=Lien%20invalide%20ou%20expir%C3%A9", req.url));
  await prisma.user.update({ where: { id: user.id }, data: { verified: true, verifyToken: null } });
  return NextResponse.redirect(new URL("/login?msg=Adresse%20confirm%C3%A9e%2C%20connectez-vous", req.url));
}
