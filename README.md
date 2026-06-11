# Mysoleas.org

Site institutionnel, narratif et communautaire de Mysoleas. Il ne remplace pas `mysoleas.com`, qui reste le domaine commercial pour les produits et services.

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- Markdown pour le journal
- Donnees centralisees dans `src/data`

## Structure

- `app/` : routes, pages, metadonnees SEO, sitemap, robots et 404.
- `src/components/` : composants reutilisables comme `Header`, `Hero`, `Timeline`, `InitiativeCard`, `CountryPresenceCard`, `ValueCard`, `CTASection` et `BlogCard`.
- `src/data/` : contenus repetitifs modifiables sans toucher aux pages.
- `content/journal/` : articles Markdown du journal.
- `public/images/` : assets publics, dont le visuel hero.

## Modifier les contenus

Les donnees principales se trouvent dans :

- `src/data/site.ts` pour les emails, URLs, description et reseaux sociaux.
- `src/data/navigation.ts` pour la navigation.
- `src/data/values.ts` pour les valeurs.
- `src/data/countries.ts` pour les pays.
- `src/data/initiatives.ts` pour les realisations.
- `src/data/timeline.ts` pour les jalons.
- `src/data/impact.ts` pour les publics d'impact et zones a completer.
- `src/data/join.ts` pour les profils et raisons de rejoindre.

## Ajouter un article

Creer un fichier `.md` dans `content/journal/`, par exemple :

```md
---
title: "Titre de l'article"
date: "2026-03-01"
excerpt: "Resume court utilise sur les cartes et en SEO."
readingTime: "4 min"
---

## Premier intertitre

Votre contenu ici.
```

Le slug de l'article correspond au nom du fichier, sans `.md`.

## Developpement

Installer les dependances puis lancer le serveur local :

```bash
npm install
npm run dev
```

Build de production :

```bash
npm run build
```

Lint :

```bash
npm run lint
```

## Lancer avec Docker

Le projet peut etre construit et lance en production avec Docker Compose :

```bash
docker-compose up -d
```

Le site sera disponible sur `http://localhost:3000`.

Pour reconstruire l'image apres modification :

```bash
docker-compose up -d --build
```

## Deploiement

Le projet est compatible avec Vercel ou toute plateforme supportant Next.js. Le fichier `next.config.ts` active `output: "standalone"` pour faciliter un deploiement Node autonome si necessaire.

## Future integration CMS

La structure actuelle separe les pages, composants, donnees et articles. Elle peut etre branchee plus tard a un CMS headless sans changer le design system : les fichiers `src/data` et `content/journal` deviendraient alors la couche de contenu a remplacer.
