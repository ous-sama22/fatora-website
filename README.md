# Fatora — Site marketing

Site public de **Fatora**, le logiciel de facturation Windows hors-ligne pour
auto-entrepreneurs et TPE au Maroc, prêt pour la facture électronique DGI 2026.

Construit avec **Next.js (App Router, TypeScript)** et **Tailwind CSS**, conçu
pour un déploiement statique-friendly sur **Vercel**.

## Pages

- `/` — Landing : hero, proposition de valeur, bannière DGI 2026, bouton de téléchargement.
- `/pricing` — Tableau des tarifs (Gratuit, Pro Mensuel, Pro Annuel, À Vie) + essai 30 jours.

## Démarrage

```bash
npm install
npm run dev      # http://localhost:3000
```

## Scripts

| Commande         | Description                                  |
| ---------------- | -------------------------------------------- |
| `npm run dev`    | Serveur de développement                     |
| `npm run build`  | Build de production                          |
| `npm start`      | Démarre le build de production               |
| `npm test`       | Tests unitaires (Vitest + fast-check)        |

## Configuration

Copiez `.env.example` vers `.env.local` et renseignez vos valeurs :

| Variable                | Rôle                                                              |
| ----------------------- | ----------------------------------------------------------------- |
| `NEXT_PUBLIC_WHATSAPP`  | Numéro WhatsApp (format international, chiffres uniquement).       |
| `NEXT_PUBLIC_GH_OWNER`  | Propriétaire du dépôt GitHub hébergeant la release `.exe`.         |
| `NEXT_PUBLIC_GH_REPO`   | Nom du dépôt GitHub hébergeant la release `.exe`.                  |

> ⚠️ `NEXT_PUBLIC_WHATSAPP` n'a **aucune valeur par défaut** dans le code. Tant
> qu'elle n'est pas définie (en local dans `.env.local`, ou en production dans
> les variables d'environnement du projet Vercel), tous les liens/CTA WhatsApp
> du site sont simplement masqués — jamais un faux numéro affiché.

## Téléchargement

Le bouton de téléchargement résout automatiquement le dernier asset `.exe`
publié via l'API GitHub Releases (`releases/latest`, qui exclut les brouillons
et préversions). En l'absence de release publiée, le bouton affiche un état
désactivé « Téléchargement bientôt disponible » — jamais de lien cassé.

## Tests

La logique de sélection de release (`selectLatestRelease`) est une fonction
pure couverte par des tests unitaires et property-based (fast-check) :

```bash
npm test
```

## Déploiement

Compatible Vercel sans configuration particulière. Définissez les variables
d'environnement `NEXT_PUBLIC_*` dans le tableau de bord Vercel.

---

© Fatora
