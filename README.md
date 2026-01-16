# 🚀 RepoScope (Git Explorer)

**RepoScope** is an advanced GitHub intelligence platform designed to provide deep insights, visualizations, and comparative analytics for repositories. Built with modern web technologies, it goes beyond simple browsing to offer a "Pro" level analysis of codebases, communities, and development velocity.

![RepoScope Banner](https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=2070&auto=format&fit=crop)

## ✨ Key Features

### 🔍 Deep Insights
- **Advanced Search**: Custom ranking and filtering.
- **Source Explorer**: Browse code with syntax highlighting and file tree navigation.
- **Git Diagrams**: Automatically renders Mermaid.js diagrams found in READMEs.

### 🧠 Intelligence & Analytics
- **AI Health Score**: Algorithmic grading (S to F) based on maintenance, popularity, and community factors.
- **Issue Intelligence**: Heatmaps of activity (Day vs Hour) and velocity metrics (Time-to-Close).
- **Dependency Galaxy**: Interactive force-directed graph visualizing `package.json` dependencies.

### ⚔️ Competitive Analysis
- **Repo Battle Arena**: Compare any two repositories side-by-side to see which wins in stars, forks, and activity.
- **Smart Bookmarks**: Pin your favorite implementations for quick reference (persisted locally).

### 🌍 Global Community
- **Contributor 3D Map**: Interactive globe showing where your top contributors are coding from.
- **User Profiles**: Deep dive into individual developer statistics and portfolio.

## 🛠️ Tech Stack

- **Frontend**: React 18, Vite
- **Styling**: Tailwind CSS, Lucide React (Icons)
- **Visualizations**: 
  - `recharts` (Charts)
  - `react-force-graph-2d` (Dependency Network)
  - `react-globe.gl` (3D Contributor Map)
  - `mermaid.js` (Diagrams)
- **State/Routing**: React Router DOM, Custom Hooks
- **API**: GitHub REST API

## 🚀 Getting Started

### Prerequisites
- Node.js (v18+)
- pnpm (recommended) or npm

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/HamsavardhanS/Git-Explorer.git
   cd Git-Explorer
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   ```

3. **Start the development server**
   ```bash
   pnpm run dev
   ```

## ⚙️ Configuration (Rate Limits)

This app works out-of-the-box with the public GitHub API, which has a rate limit of **60 requests per hour**.

To increase this to **5,000 requests per hour**:
1. Generate a **Personal Access Token (Classic)** on GitHub (No scopes needed for public data).
2. Click the **Settings Gear (⚙️)** in the app's top navigation bar.
3. Paste your token and click **Save**.
4. The token is stored securely in your browser's `localStorage`.

## 📂 Project Structure

```
src/
├── api/            # GitHub REST API wrappers
├── components/     # Reusable UI components (StatsCard, Charts, Maps)
├── hooks/          # Custom hooks (useBookmarks, useDebounce)
├── pages/          # Main application views (Home, RepoInsights, Compare)
├── utils/          # Helper functions (Formatters, Health Algorithms)
└── App.jsx         # Routing and Layout
```

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---
*Built with ❤️ by Hamsha Vardhan*
