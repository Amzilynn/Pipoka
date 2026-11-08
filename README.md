<div align="center">

# Boblii

### Apprendre, communiquer et grandir à son rythme.

**Une plateforme éducative inclusive qui rapproche l’enfant, sa famille et les professionnels qui l’accompagnent.**

Projet présenté par **Team 95** au **Challenge Projets d’Entreprendre · IMT Starter**.

[Découvrir le pitch](Boblii_Slides/Boblii_Pitch_Canva.pptx) · [Voir la solution en PDF](Boblii_Slides/Boblii_Solution_Slides.pdf) · [Lancer le prototype](#essayer-boblii)

</div>

![Aperçu de la solution Boblii](Boblii_Slides/Preview.png)

## L’idée : faire de chaque petit pas une occasion d’apprendre

Reconnaître une quantité, exprimer un besoin, reproduire un geste ou préparer sa routine du matin : ces apprentissages prennent du temps et se construisent par la pratique. Pour un enfant avec trisomie 21, des supports visuels, des consignes simples et la possibilité de répéter à son rythme peuvent aider à rendre ces moments plus accessibles.

Mais les familles et les professionnels doivent souvent chercher des ressources dans plusieurs outils, adapter les exercices et faire le lien entre la maison et les séances d’accompagnement.

**Boblii part d’une idée simple : réunir des activités ludiques et des outils d’accompagnement dans un même environnement.** L’enfant joue et s’exerce ; les adultes disposent d’espaces pour préparer les activités, organiser le quotidien et mieux connaître ses besoins.

Notre ambition : aider l’enfant à participer davantage, à s’exprimer et à gagner en autonomie, tout en facilitant le travail de ceux qui l’accompagnent.

## Quatre façons de progresser

| Univers | Ce que l’enfant peut pratiquer | L’objectif |
| --- | --- | --- |
| **Apprendre** | Compter, associer des images, reconnaître des formes et construire des mots | Travailler les premiers apprentissages avec des supports concrets |
| **Communiquer** | Choisir des images, exprimer un besoin et construire des phrases simples | Donner à l’enfant des moyens de s’exprimer |
| **Bouger** | Reproduire des gestes et suivre des séquences dans certaines activités avec caméra | Faire du mouvement une manière de participer au jeu |
| **Grandir au quotidien** | Suivre les étapes d’une routine, le matin ou le soir | Pratiquer les gestes du quotidien et développer l’autonomie |

Les activités s’appuient sur des images, des interactions simples et des consignes audio en français ou en arabe selon les contenus disponibles. Les adultes peuvent régler les niveaux, les aides et les choix proposés. Certaines activités adaptent aussi leur difficulté à partir de règles de progression.

## Une même idée, trois espaces

### Pour l’enfant : apprendre en faisant

L’enfant retrouve des activités courtes et visuelles. Selon le jeu, il sélectionne, déplace, associe ou reproduit un mouvement. L’objectif est de lui permettre d’essayer, de recommencer et d’avancer progressivement.

### Pour les parents : accompagner le quotidien

Le parent dispose d’un espace pour son enfant : profil, calendrier et routines découpées en petites étapes. Il peut renseigner ses intérêts, ses points forts et ses besoins afin de mieux préparer son accompagnement.

### Pour les spécialistes : préparer un accompagnement individuel

Le spécialiste retrouve plusieurs enfants dans un répertoire, ouvre leurs dossiers et utilise les outils d’activités et d’observation. Un code d’association permet de relier un parent et un spécialiste au même profil et d’en partager les informations.

**Exemple de parcours :** un parent prépare une routine du matin avec des étapes simples. L’enfant retrouve ces étapes dans son espace et les coche au fur et à mesure. Le spécialiste associé peut consulter les informations partagées du profil pour mieux connaître l’enfant. Les routines et historiques d’activités restent toutefois locaux au navigateur dans cette version du prototype.

## Ce que nous voulons apporter

- **Un apprentissage relié à la vie quotidienne.** Les nombres et les mots côtoient la communication, le mouvement et les routines.
- **Plusieurs manières de participer.** Images, audio, interactions tactiles et gestes dans les activités compatibles permettent de varier les expériences.
- **Une place pour les adultes.** Les parents et les spécialistes peuvent ajuster l’accompagnement autour des besoins de l’enfant.
- **Une progression respectueuse du rythme de chacun.** Répétition, aides et niveaux réglables sont au cœur de l’expérience.

La caméra sert au suivi de posture et de gestes dans certains jeux. Une reconnaissance faciale locale facilite aussi l’accès à l’espace enfant. L’adaptation actuelle repose sur des règles explicites ; le prototype ne réalise pas d’évaluation clinique automatisée.

## Aujourd’hui et demain

**Aujourd’hui : un prototype de démonstration** avec des activités interactives, trois parcours utilisateurs, des comptes adultes, des profils partagés et des routines. Des données représentatives peuvent être initialisées pour présenter les espaces adultes.

**Notre premier public visé :** les enfants de 5 à 15 ans avec trisomie 21, leurs familles et les structures qui les accompagnent. Le prototype comprend aussi des premiers apprentissages organisés en niveaux 3/4/5 ; cette organisation ne constitue pas une validation pour tous les âges ou besoins visés.

**La prochaine étape envisagée :** confronter l’expérience aux usages réels lors de pilotes supervisés, avec des familles et des professionnels, pour évaluer l’accessibilité, la pertinence des activités et leur utilité au quotidien.

Le modèle économique présenté dans le pitch envisage une offre gratuite pour les familles, une offre Premium et des licences pour les établissements. Les prix, les objectifs de déploiement et les projections financières sont des hypothèses à valider.

## La présentation du projet

Le pitch développe le besoin, les publics visés, la solution, le modèle économique, la stratégie de lancement et l’impact envisagé.

| Support | Accès |
| --- | --- |
| Pitch complet | [PowerPoint](Boblii_Slides/Boblii_Pitch_Canva.pptx) |
| Présentation de la solution | [PDF](Boblii_Slides/Boblii_Solution_Slides.pdf) · [PowerPoint modifiable](Boblii_Slides/Boblii_Solution_Slides.pptx) |
| Synthèse en une diapositive | [PDF](Boblii_Slides/Boblii_One_Slide.pdf) |
| Notes pour la présentation | [Notes](Boblii_Slides/Presenter_Notes.txt) |

## Essayer Boblii

Prérequis : **Node.js 22.13 ou plus récent** et **npm**.

Depuis la racine du dépôt :

```bash
cd EduApp-main
npm ci
npm run dev
```

Ouvrir **http://localhost:5173** ou l’adresse indiquée dans le terminal. Depuis l’accueil, choisir un parcours enfant, parent ou spécialiste. Les adultes peuvent créer un compte pour découvrir leur espace.

Les enregistrements audio ne sont pas inclus dans Git. Pour activer les consignes enregistrées, suivre la [documentation audio](EduApp-main/docs/audio-pipeline.md).

Pour compiler et lancer la version de production en local :

```bash
npm run build
npm start
```

Ouvrir ensuite **http://localhost:5174**. Le serveur Node est nécessaire au fonctionnement des comptes ; le dossier `dist` seul ne suffit pas.

## Repères pour les développeurs

| Emplacement | Contenu |
| --- | --- |
| `EduApp-main/` | Application React, serveur Node et scripts |
| `Boblii_Slides/` | Présentations, exports, visuels et notes |
| [README technique](EduApp-main/README.md) | Architecture, comptes, profils et déploiement |
| [Pipeline audio](EduApp-main/docs/audio-pipeline.md) | Génération et installation des enregistrements |

**Technologies :** React 18, Vite 6, React Router, Tailwind CSS, Framer Motion, dnd-kit, MediaPipe et SQLite pour les comptes et profils.

Vérifications disponibles depuis `EduApp-main/` :

```bash
npm run build
npm run test:auth
```

## Ce qu’il faut savoir sur cette version

Les comptes et les informations des profils partagés sont enregistrés côté serveur. Les historiques d’activités, routines et observations restent principalement locaux au navigateur et au compte : l’association de deux adultes ne les synchronise pas entre appareils.

Les descripteurs de reconnaissance faciale restent sur l’appareil. Cet accès enfant est une facilité d’usage sans détection de présence réelle. La vérification des adresses e-mail et la récupération de mot de passe ne sont pas encore implémentées.

L’efficacité pédagogique et l’impact de Boblii restent à évaluer lors de pilotes supervisés. Les résultats d’un jeu ne constituent pas une mesure clinique du développement de l’enfant.