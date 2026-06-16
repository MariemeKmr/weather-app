# MySkyMoment

Application météo moderne au design **liquid glass**, avec un fond qui évolue selon l'heure de la journée et des cartes en verre qui réagissent en 3D au survol de la souris.

> React + Vite + TypeScript · OpenWeatherMap · CSS glassmorphisme

## Aperçu

L'interface affiche la météo en temps réel pour votre position (géolocalisation automatique) ou pour n'importe quelle ville recherchée. Le fond passe du bleu ciel au matin au bleu marine en journée, puis au violet aubergine au coucher et au noir profond la nuit.


## Fonctionnalités

- Météo actuelle : température, ressenti, humidité, vent, visibilité, pression
- Prévisions sur 5 jours (voir « Limites connues » plus bas)
- Qualité de l'air : indice AQI et concentrations PM2.5, PM10, NO2, O3
- Lever et coucher du soleil avec une barre de progression de la journée
- Géolocalisation automatique au chargement, avec repli sur une ville par défaut si elle est refusée
- Recherche par ville
- Fond dynamique qui change de couleur selon l'heure
- Design liquid glass : bord lumineux, reflet animé et effet 3D au survol

## Stack technique

| Domaine       | Choix                                      |
| ------------- | ------------------------------------------ |
| Framework     | React 19                                   |
| Build         | Vite                                       |
| Langage       | TypeScript                                 |
| Requêtes HTTP | axios                                      |
| Style         | CSS pur (glassmorphisme, sans librairie UI)|
| Données météo | API OpenWeatherMap                         |

## Prérequis

- Node.js 18 ou plus récent
- Un compte OpenWeatherMap et une clé API gratuite (https://openweathermap.org/api)

## Installation

```bash
git clone https://github.com/MariemeKmr/MySkyMoment.git
cd MySkyMoment
npm install
```

## Configuration

Créez un fichier `.env` à la racine du projet, en vous basant sur `.env.example` :

```env
VITE_OPENWEATHER_API_KEY=votre_cle_api
```

La clé met environ 10 minutes à s'activer après la création du compte. Le fichier `.env` est ignoré par Git et ne doit jamais être poussé sur le dépôt.

## Lancement

```bash
npm run dev
```

L'application est ensuite accessible sur l'adresse locale affichée dans le terminal (par défaut http://localhost:5173).

## Build de production

```bash
npm run build
npm run preview
```

## Structure du projet

```
MySkyMoment/
├── public/
├── src/
│   ├── components/
│   │   ├── AirQuality.tsx       Qualité de l'air (AQI et polluants)
│   │   ├── CurrentWeather.tsx   Météo actuelle et statistiques
│   │   ├── Forecast.tsx         Prévisions par jour
│   │   ├── GlassCard.tsx        Carte en verre avec effet 3D au survol
│   │   ├── SearchBar.tsx        Recherche de ville et géolocalisation
│   │   └── SunInfo.tsx          Lever et coucher du soleil
│   ├── hooks/
│   │   ├── useGeolocation.ts    Récupère la position de l'appareil
│   │   └── useWeather.ts        Charge météo, prévisions et qualité de l'air
│   ├── services/
│   │   └── weatherApi.ts        Appels à l'API OpenWeatherMap
│   ├── types/
│   │   └── weather.ts           Types des données météo
│   ├── App.tsx                  Composant principal et fond dynamique
│   ├── App.css                  Styles de l'application
│   ├── index.css                Styles globaux et effet liquid glass
│   └── main.tsx
├── .env.example
├── index.html
└── package.json
```

## API utilisée

OpenWeatherMap, via quatre points d'accès :

- `/data/2.5/weather` : météo actuelle
- `/data/2.5/forecast` : prévisions sur 5 jours par tranches de 3 heures
- `/data/2.5/air_pollution` : qualité de l'air
- `/geo/1.0/direct` : conversion d'un nom de ville en coordonnées

## Limites connues

L'offre gratuite d'OpenWeatherMap ne fournit que 5 jours de prévisions (par tranches de 3 heures), et non 7. Pour obtenir des prévisions sur 7 ou 8 jours, il faut passer à l'API One Call 3.0, qui devient payante au-delà d'un certain quota.

## Auteur

Marième KAMARA

## Licence

Projet personnel à but pédagogique et de démonstration.

© 2026 MySkyMoment - Marième KAMARA
