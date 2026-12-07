# KONEKTflow — Coming Soon

Landing page premium « Coming Soon » pour **KONEKTflow**, avec liste d’attente email connectée à **Neon Postgres**.

## Stack

- Next.js (App Router)
- TypeScript
- Tailwind CSS
- Framer Motion
- Lucide React
- Neon Postgres (`@neondatabase/serverless`)

## Démarrage local

```bash
npm install
cp .env.example .env.local
npm run dev
```

Ouvrez [http://localhost:3000](http://localhost:3000).

## Configuration Neon (waitlist)

### Option A — Marketplace Vercel (recommandé)

```bash
vercel integration add neon
```

Cela provisionne Neon et injecte `DATABASE_URL` dans le projet Vercel.

### Option B — Manuel

1. Créez un projet sur [console.neon.tech](https://console.neon.tech).
2. Copiez la connection string **pooled** (`DATABASE_URL`).
3. Dans le SQL Editor Neon, exécutez :

```sql
-- fichier : neon/migrations/001_waitlist.sql
```

4. Renseignez `.env.local` :

```env
DATABASE_URL=postgresql://user:pass@ep-xxxx.neon.tech/neondb?sslmode=require
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

5. Optionnel :

```env
NEXT_PUBLIC_CONTACT_EMAIL=hello@example.com
NEXT_PUBLIC_INSTAGRAM_URL=
NEXT_PUBLIC_LINKEDIN_URL=
NEXT_PUBLIC_X_URL=
```

Les liens sociaux et Contact restent masqués tant que les URLs / emails ne sont pas renseignés.

> Sans `DATABASE_URL`, le formulaire affiche une erreur claire et **ne simule jamais** une inscription réussie.

## API

`POST /api/waitlist`

- Validation + normalisation email
- Honeypot anti-spam (`website`)
- Rate limiting basique par IP
- Gestion des doublons (`23505`)
- Insertion côté serveur via Neon (`DATABASE_URL` jamais exposée au frontend)

## Structure

```text
src/
  app/                 # layout, page, API
  components/          # Navbar, Hero, AuroraBackground, WaitlistForm, Footer
  config/              # site config
  lib/                 # db (Neon), email, rate-limit
neon/migrations/       # SQL waitlist
public/                # favicon, OG image
```

## Déploiement Vercel

Le projet est déjà connecté à GitHub. Pour activer la waitlist en production :

1. Ajoutez Neon (`vercel integration add neon` ou dashboard Storage).
2. Exécutez `neon/migrations/001_waitlist.sql` dans le SQL Editor Neon.
3. Vérifiez que `DATABASE_URL` est présent en Production / Preview / Development.
4. Redeployez.

```bash
vercel env pull .env.local
vercel deploy --prod
```

## Scripts

```bash
npm run dev      # développement
npm run build    # build production
npm run start    # serveur production
npm run lint     # eslint
```

## Sécurité

- Ne committez jamais `.env.local`
- `DATABASE_URL` reste côté serveur uniquement
- Contrainte UNIQUE sur `email` pour empêcher les doublons
