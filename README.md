# Boblii — Challenge Projets d’Entreprendre · IMT Starter

**Team 95 — « Every child. Its own way to shine. »**

Boblii est un prototype de plateforme éducative inclusive présenté pour le Challenge Projets d’Entreprendre IMT Starter. Le projet vise à accompagner les enfants avec trisomie 21, leurs familles et les professionnels, grâce à des activités visuelles et ludiques autour de l’apprentissage, de la communication, du mouvement et de l’autonomie quotidienne.

## Présentation pour le jury

- [Pitch complet — PowerPoint](Boblii_Slides/Boblii_Pitch_Canva.pptx)
- [Présentation de la solution — PDF](Boblii_Slides/Boblii_Solution_Slides.pdf)
- [Présentation de la solution — PowerPoint modifiable](Boblii_Slides/Boblii_Solution_Slides.pptx)
- [Synthèse en une diapositive — PDF](Boblii_Slides/Boblii_One_Slide.pdf)
- [Notes de présentation](Boblii_Slides/Presenter_Notes.txt)

![Aperçu de la solution Boblii](Boblii_Slides/Preview.png)

Le pitch présente le besoin, les publics visés, le prototype, le modèle économique, la stratégie de lancement, les projections et l’impact envisagé. Les tarifs, objectifs commerciaux et projections décrits dans la présentation restent des hypothèses à valider.

## Le prototype

- **Enfant :** activités pour apprendre, communiquer, bouger et suivre des routines, avec supports visuels et audio en français et en arabe selon les contenus disponibles.
- **Parent :** espace dédié au suivi de son enfant, à son profil, au calendrier et aux routines.
- **Spécialiste :** répertoire de plusieurs enfants, dossiers individuels, préparation des activités et observations.
- **Profils partagés :** association parent–spécialiste par code et partage des informations du profil.
- **Interaction par caméra :** suivi de posture et de gestes dans certaines activités, et reconnaissance faciale locale pour faciliter l’accès enfant.
- **Difficulté :** réglages par l’adulte et adaptation fondée sur des règles dans certaines activités.

Le positionnement présenté dans le pitch vise les enfants de 5 à 15 ans avec trisomie 21. Le prototype contient aussi des activités de premiers apprentissages organisées par niveaux 3/4/5 ; ces niveaux ne constituent pas une validation pour l’ensemble du public visé.

## Lancer l’application

Prérequis : **Node.js 22.13 ou plus récent** et npm.

Depuis la racine du dépôt :

```bash
cd EduApp-main
npm ci
npm run dev
```

Ouvrir l’adresse affichée dans le terminal, par défaut **http://localhost:5173**. Depuis l’accueil, accéder aux parcours enfant, parent ou spécialiste. Les adultes peuvent créer un compte pour accéder à leur espace.

Pour compiler et lancer la version de production en local :

```bash
npm run build
npm start
```

L’application est alors accessible sur **http://localhost:5174**. Le serveur Node est nécessaire pour l’API des comptes ; un hébergement statique du seul dossier `dist` ne suffit pas.

## Organisation du dépôt

| Dossier / fichier | Contenu |
| --- | --- |
| `Boblii_Slides/` | Pitch complet, supports de présentation, exports, visuels et notes |
| `EduApp-main/` | Application React, serveur Node et scripts |
| [Documentation technique](EduApp-main/README.md) | Architecture, audio, comptes, profils et déploiement |
| [Documentation audio](EduApp-main/docs/audio-pipeline.md) | Génération et installation des enregistrements |

Technologies principales : React 18, Vite 6, React Router, Tailwind CSS, Framer Motion, dnd-kit, MediaPipe et SQLite pour les comptes et profils.

## État et limites

Boblii est un prototype de démonstration. Des données représentatives peuvent être initialisées pour présenter les espaces adultes. L’efficacité pédagogique et l’impact doivent être évalués lors de pilotes supervisés ; terminer une activité ne constitue pas une mesure clinique.

Les comptes et informations des profils partagés sont conservés côté serveur. Les historiques d’activités, routines et observations restent principalement locaux au navigateur et au compte : l’association de deux adultes ne synchronise pas ces données entre appareils. Les descripteurs de reconnaissance faciale restent sur l’appareil ; cet accès enfant est une facilité d’usage sans détection de présence réelle.

Les enregistrements audio ne sont pas inclus dans Git. Consulter la documentation audio pour les générer ou les installer. La vérification des adresses e-mail et la récupération de mot de passe ne sont pas encore implémentées.

## Vérification technique

Depuis `EduApp-main/` :

```bash
npm run build
npm run test:auth
```