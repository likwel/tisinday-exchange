# Tisinday Exchange 🔴

Plateforme d'échange de crypto-monnaies sécurisée avec authentification 2FA.

## Technologies

- **Frontend**: React 18 + Vite + TypeScript
- **Backend**: Node.js + Express + TypeScript
- **Database**: PostgreSQL + Prisma ORM
- **Security**: JWT + 2FA (TOTP) + bcrypt
- **UI**: Tailwind CSS + Theme rouge

## Installation

```bash
# Installer les dépendances
npm install

# Configurer la base de données
cd packages/backend
cp .env.example .env
# Éditer .env avec vos credentials PostgreSQL

# Générer le client Prisma
npm run prisma:generate

# Exécuter les migrations
npm run prisma:migrate

# Lancer le projet en mode développement
cd ../..
npm run dev
```

## Structure du projet

```
tisinday-exchange/
├── packages/
│   ├── frontend/     # Application React
│   ├── backend/      # API Node.js
│   └── shared/       # Code partagé
└── package.json
```

## Fonctionnalités

- ✅ Inscription / Connexion sécurisée
- ✅ Authentification 2FA (TOTP)
- ✅ Portefeuille multi-crypto
- ✅ Échange de crypto-monnaies
- ✅ Historique des transactions
- ✅ Dashboard responsive
- ✅ Gestion des ordres (limit/market)
- ✅ Graphiques en temps réel

## Sécurité

- Hashage des mots de passe avec bcrypt
- JWT pour l'authentification
- 2FA avec Google Authenticator
- Protection CORS
- Rate limiting
- Validation des données
- Helmet.js pour la sécurité HTTP

## License

MIT
