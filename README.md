# 🎬 Media Discovery Hub

A powerful, modern web application for discovering movies and TV shows, designed specifically for **Arr stack** users (Sonarr, Radarr). Built with React, TypeScript, Node.js, and Express.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?logo=typescript&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?logo=react&logoColor=61DAFB)
![Node.js](https://img.shields.io/badge/Node.js-339933?logo=node.js&logoColor=white)

## ✨ Features

### 🎯 Core Features
- **Real-time Trending Content** - Discover what's hot in movies and TV shows
- **Multi-source News Aggregation** - Entertainment news from Variety, Hollywood Reporter, Deadline, and more
- **Smart Watchlist** - Save items to review later with SQLite persistence
- **Advanced Search & Filtering** - Find exactly what you're looking for
- **Responsive Dark UI** - Beautiful, modern interface optimized for dark mode

### 🔗 Arr Stack Integration
- **Direct Sonarr Integration** - Add TV shows directly to your library
- **Direct Radarr Integration** - Add movies with one click
- **Quality Profile Selection** - Choose your preferred quality settings
- **Root Folder Management** - Select where content should be stored
- **Status Monitoring** - See connection status at a glance

### 📊 Content Discovery
- Trending movies and TV shows (daily/weekly)
- Popular content right now
- Top-rated classics
- Upcoming releases
- Currently airing TV shows
- Now playing in theaters
- Genre-based filtering
- TMDB ratings and metadata

### 📰 Entertainment News
- Latest entertainment industry news
- Movie-specific news feed
- TV show announcements and updates
- Curated content from trusted sources

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- npm or yarn
- TMDB API Key ([Get one here](https://www.themoviedb.org/settings/api))
- (Optional) Sonarr instance with API access
- (Optional) Radarr instance with API access

### Installation

#### Option 1: Docker Compose (Recommended)

1. Clone the repository:
```bash
git clone https://github.com/yourusername/media-discovery-hub.git
cd media-discovery-hub
```

2. Create environment file:
```bash
cp backend/.env.example backend/.env
```

3. Edit `backend/.env` and add your API keys:
```env
TMDB_API_KEY=your_tmdb_api_key_here
SONARR_URL=http://your-sonarr:8989
SONARR_API_KEY=your_sonarr_api_key
RADARR_URL=http://your-radarr:7878
RADARR_API_KEY=your_radarr_api_key
```

4. Start with Docker Compose:
```bash
docker-compose up -d
```

5. Access the application:
- Frontend: http://localhost
- Backend API: http://localhost:3001/api

#### Option 2: Manual Setup

**Backend Setup:**

```bash
# Navigate to backend
cd backend

# Install dependencies
npm install

# Copy environment file
cp .env.example .env

# Edit .env with your API keys
nano .env

# Run in development mode
npm run dev

# Or build and run in production
npm run build
npm start
```

**Frontend Setup:**

```bash
# Navigate to frontend
cd frontend

# Install dependencies
npm install

# Copy environment file
cp .env.example .env

# Run in development mode
npm run dev

# Or build for production
npm run build
npm run preview
```

## 🔧 Configuration

### Backend Environment Variables

| Variable | Description | Required | Default |
|----------|-------------|----------|---------|
| `PORT` | Backend server port | No | `3001` |
| `NODE_ENV` | Environment (development/production) | No | `development` |
| `TMDB_API_KEY` | The Movie Database API key | **Yes** | - |
| `SONARR_URL` | Sonarr instance URL | No | - |
| `SONARR_API_KEY` | Sonarr API key | No | - |
| `RADARR_URL` | Radarr instance URL | No | - |
| `RADARR_API_KEY` | Radarr API key | No | - |
| `CACHE_TTL` | Cache duration in seconds | No | `3600` |
| `CORS_ORIGINS` | Allowed CORS origins | No | `http://localhost:5173` |

### Getting API Keys

#### TMDB API Key (Required)
1. Create an account at [themoviedb.org](https://www.themoviedb.org/)
2. Go to Settings → API
3. Request an API key
4. Copy the API Key (v3 auth)

#### Sonarr API Key (Optional)
1. Open Sonarr web interface
2. Go to Settings → General
3. Copy the API Key

#### Radarr API Key (Optional)
1. Open Radarr web interface
2. Go to Settings → General
3. Copy the API Key

## 📁 Project Structure

```
media-discovery-hub/
├── backend/                # Node.js/Express backend
│   ├── src/
│   │   ├── controllers/   # Request handlers
│   │   ├── services/      # Business logic (TMDB, Sonarr, Radarr, News)
│   │   ├── models/        # Database models and queries
│   │   ├── routes/        # API routes
│   │   ├── types/         # TypeScript type definitions
│   │   └── index.ts       # Server entry point
│   ├── data/              # SQLite database storage
│   └── package.json
├── frontend/              # React/TypeScript frontend
│   ├── src/
│   │   ├── components/    # Reusable UI components
│   │   ├── pages/         # Page components
│   │   ├── services/      # API client
│   │   ├── hooks/         # Custom React hooks
│   │   ├── store/         # Zustand state management
│   │   ├── types/         # TypeScript interfaces
│   │   └── utils/         # Helper functions
│   └── package.json
├── docker-compose.yml     # Docker composition
├── Dockerfile.backend     # Backend container
├── Dockerfile.frontend    # Frontend container
└── README.md
```

## 🎨 Tech Stack

### Frontend
- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool
- **TailwindCSS** - Styling
- **Zustand** - State management
- **React Router** - Navigation
- **Axios** - HTTP client
- **Lucide React** - Icons

### Backend
- **Node.js** - Runtime
- **Express** - Web framework
- **TypeScript** - Type safety
- **better-sqlite3** - Database
- **Axios** - HTTP client
- **node-cache** - Caching layer

## 🌐 API Endpoints

### Movies
- `GET /api/movies/trending` - Trending movies
- `GET /api/movies/popular` - Popular movies
- `GET /api/movies/upcoming` - Upcoming releases
- `GET /api/movies/now-playing` - Now in theaters
- `GET /api/movies/top-rated` - Top rated movies
- `GET /api/movies/:id` - Movie details
- `GET /api/movies/search?query=` - Search movies
- `GET /api/movies/discover` - Advanced movie discovery
- `GET /api/movies/genres` - Movie genres

### TV Shows
- `GET /api/tv/trending` - Trending TV shows
- `GET /api/tv/popular` - Popular TV shows
- `GET /api/tv/top-rated` - Top rated TV shows
- `GET /api/tv/on-the-air` - Currently airing
- `GET /api/tv/airing-today` - Airing today
- `GET /api/tv/:id` - TV show details
- `GET /api/tv/search?query=` - Search TV shows
- `GET /api/tv/discover` - Advanced TV discovery
- `GET /api/tv/genres` - TV genres

### News
- `GET /api/news/entertainment` - All entertainment news
- `GET /api/news/movies` - Movie news
- `GET /api/news/tv` - TV show news

### Watchlist
- `GET /api/watchlist` - Get watchlist
- `POST /api/watchlist` - Add to watchlist
- `DELETE /api/watchlist/:type/:id` - Remove from watchlist
- `GET /api/watchlist/:type/:id/status` - Check watchlist status

### Arr Integration
- `GET /api/arr/sonarr/status` - Sonarr connection status
- `GET /api/arr/sonarr/series` - Get all series
- `POST /api/arr/sonarr/series` - Add series to Sonarr
- `GET /api/arr/radarr/status` - Radarr connection status
- `GET /api/arr/radarr/movies` - Get all movies
- `POST /api/arr/radarr/movies` - Add movie to Radarr

## 🐳 Docker Deployment

The application includes production-ready Docker containers:

```bash
# Build and start
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down

# Rebuild after changes
docker-compose up -d --build
```

## 🛠️ Development

```bash
# Backend development
cd backend
npm run dev

# Frontend development
cd frontend
npm run dev

# Run both concurrently (from root)
npm run dev  # if you add a dev script to root package.json
```

## 📝 License

MIT License - see LICENSE file for details

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 🙏 Acknowledgments

- [The Movie Database (TMDB)](https://www.themoviedb.org/) for their excellent API
- [Sonarr](https://sonarr.tv/) and [Radarr](https://radarr.video/) for their APIs
- Entertainment news sources: Variety, Hollywood Reporter, Deadline

## 📧 Support

If you encounter any issues or have questions, please open an issue on GitHub.

---

**Built with ❤️ for the Arr community**
