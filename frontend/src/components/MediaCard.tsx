import { Star, Plus, Check, Info } from 'lucide-react';
import { getImageUrl, formatRating, getYearFromDate } from '../utils/constants';
import { useWatchlist } from '../hooks/useWatchlist';
import type { Movie, TVShow } from '../types';
import { useState } from 'react';

interface MediaCardProps {
  item: Movie | TVShow;
  mediaType: 'movie' | 'tv';
  onClick?: () => void;
}

export const MediaCard: React.FC<MediaCardProps> = ({ item, mediaType, onClick }) => {
  const { addItem, removeItem, isInWatchlist } = useWatchlist();
  const [isHovered, setIsHovered] = useState(false);

  const title = 'title' in item ? item.title : item.name;
  const releaseDate = 'release_date' in item ? item.release_date : item.first_air_date;
  const inWatchlist = isInWatchlist(mediaType, item.id);

  const handleWatchlistToggle = async (e: React.MouseEvent) => {
    e.stopPropagation();

    if (inWatchlist) {
      await removeItem(mediaType, item.id);
    } else {
      await addItem({
        media_type: mediaType,
        media_id: item.id,
        title,
        poster_path: item.poster_path,
      });
    }
  };

  return (
    <div
      className="relative group cursor-pointer bg-gray-800 rounded-lg overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-2xl"
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Poster Image */}
      <div className="relative aspect-[2/3] overflow-hidden bg-gray-700">
        <img
          src={getImageUrl(item.poster_path)}
          alt={title}
          className="w-full h-full object-cover"
          loading="lazy"
        />

        {/* Hover Overlay */}
        {isHovered && (
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent flex flex-col justify-end p-4 animate-fade-in">
            <div className="space-y-2">
              <h3 className="font-bold text-white text-sm line-clamp-2">{title}</h3>
              <p className="text-xs text-gray-300 line-clamp-3">{item.overview}</p>

              <div className="flex items-center gap-2 pt-2">
                <button
                  onClick={handleWatchlistToggle}
                  className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                    inWatchlist
                      ? 'bg-green-600 hover:bg-green-700'
                      : 'bg-blue-600 hover:bg-blue-700'
                  }`}
                >
                  {inWatchlist ? (
                    <>
                      <Check size={14} />
                      In List
                    </>
                  ) : (
                    <>
                      <Plus size={14} />
                      Add
                    </>
                  )}
                </button>
                <button className="flex items-center gap-1 px-3 py-1.5 bg-gray-700 hover:bg-gray-600 rounded-lg text-xs font-medium transition-colors">
                  <Info size={14} />
                  Details
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Info Bar */}
      <div className="p-3 space-y-1">
        <h3 className="font-semibold text-white text-sm line-clamp-1">{title}</h3>
        <div className="flex items-center justify-between text-xs text-gray-400">
          <span>{getYearFromDate(releaseDate)}</span>
          <div className="flex items-center gap-1">
            <Star size={12} className="fill-yellow-500 text-yellow-500" />
            <span className="text-white font-medium">{formatRating(item.vote_average)}</span>
          </div>
        </div>
      </div>

      {/* Watchlist Badge */}
      {inWatchlist && (
        <div className="absolute top-2 right-2 bg-green-600 rounded-full p-1.5">
          <Check size={14} className="text-white" />
        </div>
      )}
    </div>
  );
};
