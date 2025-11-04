import { useEffect, useState } from 'react';
import { Bookmark, Film, Tv, Trash2 } from 'lucide-react';
import { useWatchlist } from '../hooks/useWatchlist';
import { getImageUrl, formatDate } from '../utils/constants';

export const WatchlistPage: React.FC = () => {
  const { watchlist, removeItem, refresh } = useWatchlist();
  const [filter, setFilter] = useState<'all' | 'movie' | 'tv'>('all');

  useEffect(() => {
    refresh();
  }, []);

  const filteredWatchlist = watchlist.filter((item) => {
    if (filter === 'all') return true;
    return item.media_type === filter;
  });

  const handleRemove = async (mediaType: 'movie' | 'tv', mediaId: number) => {
    if (confirm('Remove this item from your watchlist?')) {
      await removeItem(mediaType, mediaId);
    }
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <Bookmark className="text-blue-500" size={28} />
          <div>
            <h1 className="text-3xl font-bold text-white">My Watchlist</h1>
            <p className="text-gray-400">
              {watchlist.length} item{watchlist.length !== 1 ? 's' : ''} saved
            </p>
          </div>
        </div>

        {/* Filters */}
        <div className="flex gap-2">
          <button
            onClick={() => setFilter('all')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              filter === 'all' ? 'bg-blue-600 text-white' : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
            }`}
          >
            All
          </button>
          <button
            onClick={() => setFilter('movie')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
              filter === 'movie' ? 'bg-blue-600 text-white' : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
            }`}
          >
            <Film size={16} />
            Movies
          </button>
          <button
            onClick={() => setFilter('tv')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
              filter === 'tv' ? 'bg-blue-600 text-white' : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
            }`}
          >
            <Tv size={16} />
            TV Shows
          </button>
        </div>
      </div>

      {/* Watchlist Grid */}
      {filteredWatchlist.length > 0 ? (
        <div className="grid gap-4">
          {filteredWatchlist.map((item) => (
            <div
              key={`${item.media_type}-${item.media_id}`}
              className="bg-gray-800 rounded-lg overflow-hidden hover:bg-gray-750 transition-all duration-300 group"
            >
              <div className="flex gap-4 p-4">
                {/* Poster */}
                <div className="flex-shrink-0 w-24 h-36 rounded-lg overflow-hidden bg-gray-700">
                  <img
                    src={getImageUrl(item.poster_path, 'w185')}
                    alt={item.title}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>

                {/* Content */}
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3 className="font-bold text-white text-lg">{item.title}</h3>
                        <div className="flex items-center gap-2 mt-1">
                          <span
                            className={`inline-flex items-center gap-1 px-2 py-1 rounded text-xs font-medium ${
                              item.media_type === 'movie' ? 'bg-blue-900/30 text-blue-400' : 'bg-purple-900/30 text-purple-400'
                            }`}
                          >
                            {item.media_type === 'movie' ? <Film size={12} /> : <Tv size={12} />}
                            {item.media_type === 'movie' ? 'Movie' : 'TV Show'}
                          </span>
                        </div>
                      </div>

                      {/* Remove Button */}
                      <button
                        onClick={() => handleRemove(item.media_type, item.media_id)}
                        className="p-2 rounded-lg bg-gray-700 hover:bg-red-600 transition-colors group-hover:opacity-100 opacity-0"
                        aria-label="Remove from watchlist"
                      >
                        <Trash2 size={18} className="text-white" />
                      </button>
                    </div>
                  </div>

                  <div className="text-xs text-gray-400">
                    Added {formatDate(item.added_at)}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <Bookmark size={48} className="mx-auto text-gray-600 mb-4" />
          <p className="text-gray-400 mb-2">Your watchlist is empty</p>
          <p className="text-sm text-gray-500">Start adding movies and TV shows to discover!</p>
        </div>
      )}
    </div>
  );
};
