# 🚀 ValidateAI

**Validez votre idée business avec l'IA en quelques minutes.**

ValidateAI est une plateforme SaaS qui permet aux entrepreneurs d'analyser le potentiel de leurs projets business grâce à l'intelligence artificielle et aux données de marché en temps réel.

![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)
![React](https://img.shields.io/badge/React-19-blue?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)
![Supabase](https://img.shields.io/badge/Supabase-Database-green?logo=supabase)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-38B2AC?logo=tailwind-css)

## ✨ Fonctionnalités

### Analyse IA
- **Analyse de marché** - Taille, croissance, tendances et opportunités
- **Étude concurrentielle** - Forces, faiblesses et avantages compétitifs
- **Score de viabilité** - Évaluation basée sur 50+ critères
- **Plan d'action** - Roadmap personnalisée pour votre projet

### Dashboard
- Gestion des idées business
- Suivi des analyses concurrentielles
- Rapports PDF exportables
- Historique des analyses

### Autres
- Authentification sécurisée (Supabase Auth)
- Système d'abonnements (Starter, Pro, Enterprise)
- Interface responsive et moderne
- Support multilingue (FR)

## 🛠️ Stack Technique

| Catégorie | Technologies |
|-----------|-------------|
| **Frontend** | Next.js 16, React 19, TypeScript |
| **Styling** | Tailwind CSS 4, Radix UI, Framer Motion |
| **Backend** | Next.js API Routes, Supabase Edge Functions |
| **Base de données** | Supabase (PostgreSQL) |
| **IA** | Perplexity API (sonar-pro), Groq SDK |
| **Scraping** | Firecrawl API |
| **Auth** | Supabase Auth |
| **Déploiement** | Vercel |

## 📁 Structure du Projet

```
├── app/
│   ├── api/              # Routes API (analyze, firecrawl, support)
│   ├── auth/             # Callback d'authentification
│   ├── dashboard/        # Pages du dashboard
│   │   ├── analyses/     # Historique des analyses
│   │   ├── billing/      # Facturation et abonnements
│   │   ├── competitors/  # Analyse concurrentielle
│   │   ├── ideas/        # Gestion des idées
│   │   ├── profile/      # Profil utilisateur
│   │   ├── reports/      # Rapports générés
│   │   ├── settings/     # Paramètres
│   │   └── support/      # Support client
│   ├── login/            # Page de connexion
│   ├── signup/           # Page d'inscription
│   └── onboarding/       # Onboarding utilisateur
├── components/           # Composants React réutilisables
│   ├── analysis/         # Composants d'analyse (charts, grids)
│   └── ui/               # Composants UI (shadcn/ui)
├── context/              # Contextes React (UserContext)
├── hooks/                # Hooks personnalisés
├── lib/                  # Utilitaires et services
│   └── supabase/         # Client Supabase
├── supabase/
│   ├── functions/        # Edge Functions (analyze-ai, firecrawl-ai)
│   └── migrations/       # Migrations SQL
└── public/               # Assets statiques
```

## 🚀 Installation

### Prérequis
- Node.js 18+
- pnpm (recommandé) ou npm
- Compte Supabase
- Clés API : Perplexity, Firecrawl

### 1. Cloner le repository

```bash
git clone https://github.com/ballek12/VALIDATE-AI.git
cd VALIDATE-AI
```

### 2. Installer les dépendances

```bash
pnpm install
```

### 3. Configuration des variables d'environnement

Créer un fichier `.env.local` à la racine :

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key

# APIs IA
PERPLEXITY_API_KEY=your_perplexity_api_key
FIRECRAWL_API_KEY=your_firecrawl_api_key

# Optionnel
GROQ_API_KEY=your_groq_api_key
```

### 4. Configuration Supabase

Appliquer les migrations :

```bash
npx supabase db push
```

Ou exécuter manuellement les fichiers SQL dans `supabase/migrations/`.

### 5. Lancer le serveur de développement

```bash
pnpm dev
```

L'application sera accessible sur [http://localhost:3000](http://localhost:3000).

## 📊 Base de Données

### Tables principales

- **profiles** - Informations utilisateur et préférences
- **subscriptions** - Abonnements et facturation
- **ideas** - Idées business des utilisateurs
- **competitors** - Analyses concurrentielles
- **notifications** - Système de notifications
- **support_tickets** - Tickets de support

### Sécurité

- Row Level Security (RLS) activé sur toutes les tables
- Politiques d'accès basées sur l'utilisateur authentifié
- Triggers automatiques pour la création de profils

## 🔌 APIs

### POST /api/analyze

Analyse une idée, un concurrent ou un marché.

```typescript
// Request
{
  "type": "idea" | "competitor" | "market" | "due-diligence",
  "query": "Description de l'idée ou nom du concurrent",
  "details": { /* Détails optionnels */ }
}

// Response
{
  "success": true,
  "data": {
    "type": "idea",
    "query": "...",
    "analysis": "Analyse complète en markdown...",
    "metadata": { "model": "sonar-pro", "timestamp": "..." }
  }
}
```

### POST /api/firecrawl

Recherche d'informations en temps réel sur le web.

### POST /api/support

Envoi de tickets de support.

## 💳 Plans Tarifaires

| Plan | Prix | Fonctionnalités |
|------|------|-----------------|
| **Starter** | 29€/mois | 3 analyses/mois, Score de viabilité, PDF basique |
| **Pro** | 79€/mois | Analyses illimitées, Étude concurrentielle, API access |
| **Enterprise** | 199€/mois | Tout Pro + 5 membres, White-label, Account manager |

## 🤝 Contribution

Les contributions sont les bienvenues ! 

1. Fork le projet
2. Créer une branche (`git checkout -b feature/nouvelle-fonctionnalite`)
3. Commit les changements (`git commit -m 'Ajout nouvelle fonctionnalité'`)
4. Push sur la branche (`git push origin feature/nouvelle-fonctionnalite`)
5. Ouvrir une Pull Request

## 📄 Licence

Ce projet est sous licence privée. Tous droits réservés.

## 📞 Support

- Email : support@validateai.com
- Documentation : [docs.validateai.com](https://docs.validateai.com)

---

Développé avec ❤️ par l'équipe ValidateAI
