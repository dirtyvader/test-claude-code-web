import { useEffect, useState } from 'react';
import { Newspaper, Film, Tv } from 'lucide-react';
import { NewsCard } from '../components/NewsCard';
import { newsApi } from '../services/api';
import type { NewsArticle } from '../types';

export const NewsPage: React.FC = () => {
  const [news, setNews] = useState<NewsArticle[]>([]);
  const [filter, setFilter] = useState<'all' | 'movie' | 'tv'>('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadNews();
  }, []);

  const loadNews = async () => {
    setLoading(true);
    try {
      const response = await newsApi.getEntertainment();
      setNews(response.data);
    } catch (error) {
      console.error('Failed to load news:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredNews = news.filter((article) => {
    if (filter === 'all') return true;
    return article.category === filter;
  });

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <Newspaper className="text-blue-500" size={28} />
          <div>
            <h1 className="text-3xl font-bold text-white">Entertainment News</h1>
            <p className="text-gray-400">Latest updates from the world of entertainment</p>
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

      {/* News Grid */}
      <div className="grid gap-4">
        {filteredNews.length > 0 ? (
          filteredNews.map((article) => <NewsCard key={article.id} article={article} />)
        ) : (
          <div className="text-center py-12">
            <Newspaper size={48} className="mx-auto text-gray-600 mb-4" />
            <p className="text-gray-400">No news articles found</p>
          </div>
        )}
      </div>
    </div>
  );
};
