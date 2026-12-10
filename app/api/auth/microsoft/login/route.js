import { NextResponse } from "next/server";
import crypto from "crypto";
import { tenant, clientId, base, redirectUri, configured, cookieOpts } from "@/lib/microsoft";
export const dynamic = "force-dynamic";

export async function GET() {
  if (!configured()) return NextResponse.redirect(new URL("/login?error=Connexion%20Microsoft%20non%20configur%C3%A9e", base()));
  const state = crypto.randomBytes(16).toString("hex");
  const nonce = crypto.randomBytes(16).toString("hex");
  const url = new URL(`https://login.microsoftonline.com/${tenant()}/oauth2/v2.0/authorize`);
  url.search = new URLSearchParams({
    client_id: clientId(), response_type: "code", redirect_uri: redirectUri(),
    response_mode: "query", scope: "openid profile email", state, nonce, prompt: "select_account",
  }).toString();
  const res = NextResponse.redirect(url);
  res.cookies.set("ms_state", state, cookieOpts());
  res.cookies.set("ms_nonce", nonce, cookieOpts());
  return res;
}
