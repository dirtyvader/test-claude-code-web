import { ExternalLink, Calendar } from 'lucide-react';
import { formatDate } from '../utils/constants';
import type { NewsArticle } from '../types';

interface NewsCardProps {
  article: NewsArticle;
}

export const NewsCard: React.FC<NewsCardProps> = ({ article }) => {
  return (
    <a
      href={article.url}
      target="_blank"
      rel="noopener noreferrer"
      className="block bg-gray-800 rounded-lg overflow-hidden hover:bg-gray-750 transition-all duration-300 hover:scale-[1.02] hover:shadow-xl group"
    >
      <div className="flex gap-4 p-4">
        {/* Image */}
        {article.urlToImage && (
          <div className="flex-shrink-0 w-32 h-24 rounded-lg overflow-hidden bg-gray-700">
            <img
              src={article.urlToImage}
              alt={article.title}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
              loading="lazy"
            />
          </div>
        )}

        {/* Content */}
        <div className="flex-1 min-w-0 space-y-2">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-semibold text-white text-sm line-clamp-2 group-hover:text-blue-400 transition-colors">
              {article.title}
            </h3>
            <ExternalLink size={16} className="flex-shrink-0 text-gray-400 group-hover:text-blue-400 transition-colors" />
          </div>

          <p className="text-xs text-gray-400 line-clamp-2">{article.description}</p>

          <div className="flex items-center justify-between text-xs">
            <span className="text-blue-400 font-medium">{article.source.name}</span>
            <div className="flex items-center gap-1 text-gray-500">
              <Calendar size={12} />
              <span>{formatDate(article.publishedAt)}</span>
            </div>
          </div>
        </div>
      </div>
    </a>
  );
};
