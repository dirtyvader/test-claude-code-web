import { Film, Tv, Bookmark, Search, Moon, Sun, Server } from 'lucide-react';
import { useStore } from '../store/useStore';
import { useArrStatus } from '../hooks/useArrStatus';
import { Link, useLocation } from 'react-router-dom';

export const Header: React.FC = () => {
  const location = useLocation();
  const { darkMode, toggleDarkMode, searchQuery, setSearchQuery, selectedMediaType, setSelectedMediaType } = useStore();
  const { sonarrStatus, radarrStatus } = useArrStatus();

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="sticky top-0 z-50 bg-gray-900/95 backdrop-blur-sm border-b border-gray-800">
      <div className="container mx-auto px-4 py-4">
        {/* Top Row */}
        <div className="flex items-center justify-between mb-4">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="bg-gradient-to-br from-blue-600 to-purple-600 p-2 rounded-lg">
              <Film size={24} className="text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">Media Discovery Hub</h1>
              <p className="text-xs text-gray-400">Your Arr Stack Companion</p>
            </div>
          </Link>

          {/* Right Controls */}
          <div className="flex items-center gap-4">
            {/* Arr Status */}
            <div className="hidden md:flex items-center gap-2">
              {sonarrStatus?.available && sonarrStatus.connected && (
                <div className="flex items-center gap-1 text-xs bg-green-900/30 text-green-400 px-2 py-1 rounded">
                  <Server size={12} />
                  <span>Sonarr</span>
                </div>
              )}
              {radarrStatus?.available && radarrStatus.connected && (
                <div className="flex items-center gap-1 text-xs bg-green-900/30 text-green-400 px-2 py-1 rounded">
                  <Server size={12} />
                  <span>Radarr</span>
                </div>
              )}
            </div>

            {/* Theme Toggle */}
            <button
              onClick={toggleDarkMode}
              className="p-2 rounded-lg bg-gray-800 hover:bg-gray-700 transition-colors"
              aria-label="Toggle theme"
            >
              {darkMode ? <Sun size={20} className="text-yellow-400" /> : <Moon size={20} className="text-gray-400" />}
            </button>
          </div>
        </div>

        {/* Bottom Row - Navigation and Search */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center gap-4">
          {/* Navigation */}
          <nav className="flex items-center gap-2">
            <Link
              to="/"
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
                isActive('/') ? 'bg-blue-600 text-white' : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
              }`}
            >
              <Film size={18} />
              <span>Discover</span>
            </Link>
            <Link
              to="/news"
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
                isActive('/news') ? 'bg-blue-600 text-white' : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
              }`}
            >
              <Tv size={18} />
              <span>News</span>
            </Link>
            <Link
              to="/watchlist"
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
                isActive('/watchlist') ? 'bg-blue-600 text-white' : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
              }`}
            >
              <Bookmark size={18} />
              <span>Watchlist</span>
            </Link>
          </nav>

          {/* Search Bar */}
          <div className="flex-1 flex items-center gap-2">
            <div className="flex-1 relative">
              <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search movies or TV shows..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-gray-800 text-white pl-10 pr-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Media Type Toggle */}
            <div className="flex bg-gray-800 rounded-lg p-1">
              <button
                onClick={() => setSelectedMediaType('movie')}
                className={`px-3 py-1 rounded text-sm font-medium transition-colors ${
                  selectedMediaType === 'movie' ? 'bg-blue-600 text-white' : 'text-gray-400 hover:text-white'
                }`}
              >
                Movies
              </button>
              <button
                onClick={() => setSelectedMediaType('tv')}
                className={`px-3 py-1 rounded text-sm font-medium transition-colors ${
                  selectedMediaType === 'tv' ? 'bg-blue-600 text-white' : 'text-gray-400 hover:text-white'
                }`}
              >
                TV
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
