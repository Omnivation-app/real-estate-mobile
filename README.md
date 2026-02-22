# Real Estate Scraper - Application Mobile

Application mobile React Native avec Expo pour la recherche d'annonces immobilières.

## Installation

```bash
npm install
```

## Démarrage

### iOS
```bash
npm run ios
```

### Android
```bash
npm run android
```

### Web
```bash
npm run web
```

## Fonctionnalités

- 🏠 Affichage des annonces immobilières
- 🔍 Recherche avancée
- ❤️ Gestion des favoris
- 👤 Profil utilisateur
- 📍 Géolocalisation
- 🗺️ Affichage sur carte
- 🔔 Notifications push

## Structure du projet

```
app/
├── _layout.tsx          ← Layout principal
└── (tabs)/
    ├── _layout.tsx      ← Layout des tabs
    ├── index.tsx        ← Écran d'accueil
    ├── search.tsx       ← Recherche
    ├── favorites.tsx    ← Favoris
    └── profile.tsx      ← Profil
```

## API

L'application se connecte à l'API Heroku :
- Base URL: `https://omnivation-api-81002a93597c.herokuapp.com`
- Endpoints: `/api/listings`, `/api/agencies`, etc.

## Technologies

- React Native 0.84
- Expo 54
- TypeScript
- Expo Router
- React Navigation
