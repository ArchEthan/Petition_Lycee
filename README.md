# Pétitions – Lycée Saint-Denis

Next.js 14 + Prisma + Postgres. Inscription réservée aux adresses `@lycee-saintdenis.com` (confirmation par mail), consultation publique, signature et création réservées aux comptes confirmés.

## Déploiement sur Vercel
1. Poussez ce dossier sur GitHub et importez le dépôt dans Vercel.
2. Onglet **Storage** → ajoutez une base **Neon (Postgres)** : `DATABASE_URL` et `DATABASE_URL_UNPOOLED` sont ajoutées automatiquement.
3. Ajoutez dans **Settings → Environment Variables** :
   - `AUTH_SECRET` : chaîne aléatoire (`openssl rand -base64 32`)
   - `APP_URL` : l'URL du site (ex. `https://petitions-lycee.vercel.app`)
   - `ADMIN_EMAILS` : adresses des modérateurs, séparées par des virgules (elles peuvent supprimer n'importe quelle pétition)
   - `RESEND_API_KEY` et `MAIL_FROM` : compte gratuit sur resend.com (domaine vérifié nécessaire pour écrire à d'autres adresses que la vôtre)
4. Déployez : le build crée les tables automatiquement (`prisma db push`).

## En local
`cp .env.example .env` puis `npm install && npm run dev`.
Sans `RESEND_API_KEY`, le lien de confirmation s'affiche dans la console du serveur.
