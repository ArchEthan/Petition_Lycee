import { NextResponse } from "next/server";
import { createRemoteJWKSet, jwtVerify } from "jose";
import { prisma } from "@/lib/prisma";
import { sessionToken, sessionOptions } from "@/lib/auth";
import { tenant, clientId, base, redirectUri, configured, cookieOpts } from "@/lib/microsoft";
export const dynamic = "force-dynamic";

const EMAIL_RE = /^[^\s@]+@lycee-saintdenis\.com$/;
const fail = (msg) => NextResponse.redirect(new URL("/login?error=" + encodeURIComponent(msg), base()));

export async function GET(req) {
  if (!configured()) return fail("Connexion Microsoft non configurée");
  const sp = new URL(req.url).searchParams;
  if (sp.get("error")) return fail("Connexion Microsoft annulée ou refusée");

  const code = sp.get("code");
  const state = req.cookies.get("ms_state")?.value;
  const nonce = req.cookies.get("ms_nonce")?.value;
  if (!code || !state || state !== sp.get("state")) return fail("Session de connexion invalide, réessayez");

  const tokenRes = await fetch(`https://login.microsoftonline.com/${tenant()}/oauth2/v2.0/token`, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      client_id: clientId(), client_secret: process.env.MICROSOFT_CLIENT_SECRET,
      grant_type: "authorization_code", code, redirect_uri: redirectUri(),
    }),
  });
  if (!tokenRes.ok) { console.error("Microsoft token error", await tokenRes.text()); return fail("Échec de la connexion Microsoft"); }
  const { id_token } = await tokenRes.json();

  let claims;
  try {
    const jwks = createRemoteJWKSet(new URL(`https://login.microsoftonline.com/${tenant()}/discovery/v2.0/keys`));
    ({ payload: claims } = await jwtVerify(id_token, jwks, {
      audience: clientId(), issuer: `https://login.microsoftonline.com/${tenant()}/v2.0`,
    }));
  } catch (e) { console.error(e); return fail("Jeton Microsoft invalide"); }

  if (claims.nonce !== nonce || claims.tid !== tenant()) return fail("Compte non autorisé");
  const email = String(claims.email || claims.preferred_username || "").trim().toLowerCase();
  if (!EMAIL_RE.test(email)) return fail("Utilisez votre compte @lycee-saintdenis.com");

  const name = claims.name ? String(claims.name).slice(0, 100) : null;
  const user = await prisma.user.upsert({ where: { email }, update: { name }, create: { email, name } });

  const res = NextResponse.redirect(new URL("/", base()));
  res.cookies.set("session", await sessionToken(user.id), sessionOptions());
  res.cookies.set("ms_state", "", { ...cookieOpts(), maxAge: 0 });
  res.cookies.set("ms_nonce", "", { ...cookieOpts(), maxAge: 0 });
  return res;
}
