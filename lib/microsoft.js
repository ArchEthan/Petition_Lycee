export const tenant = () => process.env.MICROSOFT_TENANT_ID;
export const clientId = () => process.env.MICROSOFT_CLIENT_ID;
export const base = () => (process.env.APP_URL || "http://localhost:3000").replace(/\/$/, "");
export const redirectUri = () => `${base()}/api/auth/microsoft/callback`;
export const configured = () => !!(tenant() && clientId() && process.env.MICROSOFT_CLIENT_SECRET);
export const cookieOpts = () => ({
  httpOnly: true, secure: process.env.NODE_ENV === "production",
  sameSite: "lax", path: "/api/auth/microsoft", maxAge: 600,
});
