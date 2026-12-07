# KONEKTflow — Coming Soon

Landing page premium « Coming Soon » pour **KONEKTflow**, avec liste d’attente email connectée à Supabase.

## Stack

- Next.js (App Router)
- TypeScript
- Tailwind CSS
- Framer Motion
- Lucide React
- Supabase (PostgreSQL)

## Démarrage local

```bash
npm install
cp .env.example .env.local
npm run dev
```

Ouvrez [http://localhost:3000](http://localhost:3000).

## Configuration Supabase (waitlist)

1. Créez un projet sur [supabase.com](https://supabase.com).
2. Dans le SQL Editor, exécutez la migration :

```bash
# contenu : supabase/migrations/001_waitlist.sql
```

3. Renseignez `.env.local` :

```env
NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

4. Optionnel :

```env
NEXT_PUBLIC_CONTACT_EMAIL=hello@example.com
NEXT_PUBLIC_INSTAGRAM_URL=
NEXT_PUBLIC_LINKEDIN_URL=
NEXT_PUBLIC_X_URL=
```

Les liens sociaux et Contact restent masqués tant que les URLs / emails ne sont pas renseignés.

> Sans variables Supabase, le formulaire affiche une erreur claire et **ne simule jamais** une inscription réussie.

## API

`POST /api/waitlist`

- Validation + normalisation email
- Honeypot anti-spam (`website`)
- Rate limiting basique par IP
- Gestion des doublons (`23505`)
- Insertion via `SUPABASE_SERVICE_ROLE_KEY` (jamais exposée au frontend)

## Structure

```text
src/
  app/                 # layout, page, API
  components/          # Navbar, Hero, AuroraBackground, WaitlistForm, Footer
  config/              # site config
  lib/                 # supabase, email, rate-limit
supabase/migrations/   # SQL waitlist
public/                # favicon, OG image
```

## Déploiement Vercel

1. Poussez le dépôt sur GitHub.
2. Importez le projet sur [vercel.com/new](https://vercel.com/new).
3. Ajoutez les variables d’environnement (mêmes clés que `.env.example`).
4. Déployez.

Via CLI :

```bash
npm i -g vercel
vercel
vercel --prod
vercel env add SUPABASE_SERVICE_ROLE_KEY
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
- Utilisez uniquement la service role côté serveur
- RLS activée sur `waitlist` ; pas d’accès public direct
