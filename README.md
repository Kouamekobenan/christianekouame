# CHRISTIANE KOUAME — CK Global (`ckpayroll.com`)

Site vitrine premium bilingue (FR/EN) pour **CHRISTIANE KOUAME – International Payroll & Compensation Strategic Consultant**.

## Stack technique

- **Framework** : Next.js 15 (App Router), React 19, TypeScript strict
- **Styling** : Tailwind CSS v4 + design tokens CSS (`src/styles/tokens.css`)
- **Motion Design** : Motion (`motion/react`), GSAP + ScrollTrigger (import dynamique), Lenis smooth scroll
- **Internationalisation** : `next-intl` (`/fr` et `/en`, `hreflang`, `canonical`)
- **Insights** : MDX local type-safe (`src/content/insights/{fr,en}/*.mdx`)
- **Formulaires & Email** : React Hook Form + Zod + Resend (honeypot + rate limiting)
- **Prise de rendez-vous** : Embed Cal.com ou Calendly configurable via variables d'environnement
- **Analytics** : Vercel Analytics (sans cookies publicitaires)

## Installation & scripts

```bash
npm install --legacy-peer-deps
cp .env.example .env.local
npm run dev
```

| Script | Description |
| --- | --- |
| `npm run dev` | Lance le serveur de développement Turbopack |
| `npm run build` | Build de production Next.js |
| `npm run start` | Démarre le build de production |
| `npm run typecheck` | Vérification TypeScript stricte (`tsc --noEmit`) |
| `npm run lint` | Vérification ESLint |
| `npm test` | Tests unitaires Vitest |
| `npm run test:e2e` | Parcours critiques Playwright |

## Variables d'environnement

Copiez `.env.example` en `.env.local` et renseignez :

- `NEXT_PUBLIC_SITE_URL` : URL de production (`https://ckpayroll.com`)
- `NEXT_PUBLIC_BOOKING_PROVIDER` : `cal` ou `calendly`
- `NEXT_PUBLIC_BOOKING_URL` : lien public de réservation
- `NEXT_PUBLIC_ENABLE_REFERENCES` : `true` pour afficher le slider de références clients une fois validées
- `NEXT_PUBLIC_ENABLE_CUSTOM_CURSOR` : `true` ou `false`
- `RESEND_API_KEY`, `CONTACT_FROM_EMAIL`, `CONTACT_TO_EMAIL` : envoi des emails du formulaire de contact

## Éditer les contenus (FR/EN)

- **Textes UI & pages** : `src/messages/fr.json` et `src/messages/en.json`
- **Coordonnées & placeholders centralisés** : `src/config/site.ts`
- **Services (5 offres)** : `src/content/services.ts`
- **Expertises (5 domaines)** : `src/content/expertise.ts`
- **Secteurs (Industries)** : `src/content/industries.ts`
- **Global Reach (Afrique / Europe / USA)** : `src/content/global-reach.ts`
- **Références clients** : `src/content/references.ts` (puis activer `NEXT_PUBLIC_ENABLE_REFERENCES=true`)
- **Articles Insights (MDX)** : ajouter un fichier `.mdx` dans `src/content/insights/fr/` et son équivalent dans `src/content/insights/en/`.

## Remplacer le portrait et le CV

1. **Portrait exécutif** : déposez votre photo haute définition dans `public/images/portrait.jpg` (format recommandé 4:5, ex. 1200×1500 px) et mettez à jour `siteConfig.assets.portrait` dans `src/config/site.ts`.
2. **CV PDF** : remplacez `public/docs/Christiane-Kouame-CV-FR.pdf` et `public/docs/Christiane-Kouame-CV-EN.pdf`.

## Déploiement sur Vercel

1. Importez le dépôt GitHub sur Vercel.
2. Ajoutez les variables d'environnement issues de `.env.example`.
3. Connectez le domaine `ckpayroll.com` dans les paramètres Vercel.
