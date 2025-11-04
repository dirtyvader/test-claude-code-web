import { useEffect, useState } from 'react';
import { TrendingUp, Star, Clock, Calendar } from 'lucide-react';
import { MediaCard } from '../components/MediaCard';
import { moviesApi, tvApi } from '../services/api';
import { useStore } from '../store/useStore';
import type { Movie, TVShow } from '../types';

export const DiscoverPage: React.FC = () => {
  const { selectedMediaType } = useStore();
  const [trending, setTrending] = useState<(Movie | TVShow)[]>([]);
  const [popular, setPopular] = useState<(Movie | TVShow)[]>([]);
  const [topRated, setTopRated] = useState<(Movie | TVShow)[]>([]);
  const [upcoming, setUpcoming] = useState<(Movie | TVShow)[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadContent();
  }, [selectedMediaType]);

  const loadContent = async () => {
    setLoading(true);
    try {
      if (selectedMediaType === 'movie') {
        const [trendingRes, popularRes, topRatedRes, upcomingRes] = await Promise.all([
          moviesApi.getTrending('week'),
          moviesApi.getPopular(),
          moviesApi.getTopRated(),
          moviesApi.getUpcoming(),
        ]);

        setTrending(trendingRes.data.results.slice(0, 10));
        setPopular(popularRes.data.results.slice(0, 10));
        setTopRated(topRatedRes.data.results.slice(0, 10));
        setUpcoming(upcomingRes.data.results.slice(0, 10));
      } else {
        const [trendingRes, popularRes, topRatedRes, onAirRes] = await Promise.all([
          tvApi.getTrending('week'),
          tvApi.getPopular(),
          tvApi.getTopRated(),
          tvApi.getOnTheAir(),
        ]);

        setTrending(trendingRes.data.results.slice(0, 10));
        setPopular(popularRes.data.results.slice(0, 10));
        setTopRated(topRatedRes.data.results.slice(0, 10));
        setUpcoming(onAirRes.data.results.slice(0, 10));
      }
    } catch (error) {
      console.error('Failed to load content:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-12 pb-12">
      {/* Hero Section - Trending */}
      <section>
        <div className="flex items-center gap-2 mb-6">
          <TrendingUp className="text-red-500" size={24} />
          <h2 className="text-2xl font-bold text-white">Trending This Week</h2>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
          {trending.map((item) => (
            <MediaCard key={item.id} item={item} mediaType={selectedMediaType} />
          ))}
        </div>
      </section>

      {/* Popular */}
      <section>
        <div className="flex items-center gap-2 mb-6">
          <Star className="text-yellow-500" size={24} />
          <h2 className="text-2xl font-bold text-white">Popular Right Now</h2>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
          {popular.map((item) => (
            <MediaCard key={item.id} item={item} mediaType={selectedMediaType} />
          ))}
        </div>
      </section>

      {/* Top Rated */}
      <section>
        <div className="flex items-center gap-2 mb-6">
          <Star className="text-blue-500 fill-blue-500" size={24} />
          <h2 className="text-2xl font-bold text-white">Top Rated</h2>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
          {topRated.map((item) => (
            <MediaCard key={item.id} item={item} mediaType={selectedMediaType} />
          ))}
        </div>
      </section>

      {/* Upcoming / On Air */}
      <section>
        <div className="flex items-center gap-2 mb-6">
          {selectedMediaType === 'movie' ? (
            <>
              <Calendar className="text-green-500" size={24} />
              <h2 className="text-2xl font-bold text-white">Coming Soon</h2>
            </>
          ) : (
            <>
              <Clock className="text-purple-500" size={24} />
              <h2 className="text-2xl font-bold text-white">On The Air</h2>
            </>
          )}
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
          {upcoming.map((item) => (
            <MediaCard key={item.id} item={item} mediaType={selectedMediaType} />
          ))}
        </div>
      </section>
    </div>
  );
};
