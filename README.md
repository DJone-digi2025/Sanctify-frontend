# Sanctify

**Sanctify** is an enterprise-grade administrative and monitoring platform built for modern religious congregations and community administrations. Powered by React, Vite, and Material UI v6, Sanctify delivers a high-end, responsive, glassmorphic SaaS dashboard experience designed to streamline member coordination, media asset registries, educational classes, and financial monitoring.

---

## 🌟 Key Features

- **Premium Glassmorphic Design**: Sleek SaaS UI utilizing transparent layers, backdrop blurs, soft card borders, and smooth hover animations.
- **Domain-Driven Modular Architecture**: Organized into decoupled domain folders under `src/modules/` (Members, Media, Gallery, Announcements, Sacraments, Sunday School, Assets, Finance) for maximum long-term scalability.
- **Integrated BaseModal Registry**: Unified responsive modals using standard Material UI Dialog elements instead of native browser popups:
  - **Sacraments**: Matrimonial, baptismal, communion, and confirmation registries.
  - **Sunday School**: Student headcounts, class allocations, locations, and lead teachers.
  - **Asset Manager**: Campus equipment, conditions, and locations tracker.
  - **Financial Registry**: Transaction logging, tithing intake, and facilities expenditures.
- **Real-Time Notification Systems**: Non-blocking form validation Alerts and saving feedback using Mui Snackbar notifications.
- **Command Navbar & Navigation**: Advanced command-style search palettes, glass date widgets, and interactive active highlighting systems.

---

## 🛠️ Technology Stack

- **Framework**: [React 19](https://react.dev/) + [Vite](https://vite.dev/)
- **Programming Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling & UI Library**: [Material UI (MUI) v6](https://mui.com/material-ui/) + [Emotion](https://emotion.sh/)
- **Routing**: [React Router DOM v7](https://reactrouter.com/)
- **Server State**: [React Query v5](https://tanstack.com/query)
- **Code Linter**: [Oxlint](https://oxc.rs/docs/guide/usage/linter/rules)

---

## 🚀 Getting Started

### Prerequisites

Ensure you have [Node.js](https://nodejs.org/) installed (version 18 or above recommended) along with `npm`.

### Installation

1. Clone or download the repository contents.
2. Open your terminal in the project directory.
3. Install dependencies:
   ```bash
   npm install
   ```

### Running Locally

To run the Vite development server in hot-reload mode:
```bash
npm run dev
```
The application will default to running on `http://localhost:5173/`.

### Building for Production

Compile TypeScript and build the optimized production-ready bundle files inside the `dist` directory:
```bash
npm run build
```

To preview the built production bundle locally:
```bash
npm run preview
```

---

## ☁️ Deployment

### GitHub & Vercel Setup

Sanctify is configured to be deployment-ready for cloud hosts such as **Vercel** or **Netlify**:

1. Initialize git and push the source files to a **GitHub** repository:
   ```bash
   git init
   git add .
   git commit -m "Initialize Sanctify Deployment"
   ```
2. Connect your GitHub repository to your Vercel/Netlify account.
3. Use the following build settings:
   - **Framework Preset**: `Vite`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. Set up environment variables via Vercel's console settings if integrating external APIs or backend services.
