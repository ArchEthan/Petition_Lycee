# Pétitions – Lycée Saint-Denis

Next.js 14 + Prisma + Postgres. Connexion uniquement via Microsoft (compte @lycee-saintdenis.com), consultation publique, signature et création réservées aux connectés.

## Variables d'environnement (Vercel)
DATABASE_URL et DATABASE_URL_UNPOOLED (ajoutées par Neon), AUTH_SECRET, APP_URL, ADMIN_EMAILS,
MICROSOFT_CLIENT_ID, MICROSOFT_CLIENT_SECRET, MICROSOFT_TENANT_ID.

## Application Microsoft (portal.azure.com → Microsoft Entra ID → App registrations → New registration)
- Types de comptes : « Comptes de cet annuaire organisationnel uniquement » (locataire unique)
- URI de redirection (Web) : APP_URL + /api/auth/microsoft/callback
- Client ID = « Application (client) ID », Tenant ID = « Directory (tenant) ID »
- Certificates & secrets → New client secret → copier la **Value**
