import axios from 'axios';
import type {
  Movie,
  TVShow,
  NewsArticle,
  WatchlistItem,
  ArrStatus,
  QualityProfile,
  RootFolder,
  Genre
} from '../types';

const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
});

// Movies
export const moviesApi = {
  getTrending: (timeWindow: 'day' | 'week' = 'week', page = 1) =>
    api.get(`/movies/trending`, { params: { timeWindow, page } }),

  getPopular: (page = 1) =>
    api.get(`/movies/popular`, { params: { page } }),

  getUpcoming: (page = 1) =>
    api.get(`/movies/upcoming`, { params: { page } }),

  getNowPlaying: (page = 1) =>
    api.get(`/movies/now-playing`, { params: { page } }),

  getTopRated: (page = 1) =>
    api.get(`/movies/top-rated`, { params: { page } }),

  getDetails: (id: number) =>
    api.get(`/movies/${id}`),

  search: (query: string, page = 1) =>
    api.get(`/movies/search`, { params: { query, page } }),

  discover: (params: any) =>
    api.get(`/movies/discover`, { params }),

  getGenres: () =>
    api.get<Genre[]>(`/movies/genres`),

  getExternalIds: (id: number) =>
    api.get(`/movies/${id}/external-ids`),
};

// TV Shows
export const tvApi = {
  getTrending: (timeWindow: 'day' | 'week' = 'week', page = 1) =>
    api.get(`/tv/trending`, { params: { timeWindow, page } }),

  getPopular: (page = 1) =>
    api.get(`/tv/popular`, { params: { page } }),

  getTopRated: (page = 1) =>
    api.get(`/tv/top-rated`, { params: { page } }),

  getOnTheAir: (page = 1) =>
    api.get(`/tv/on-the-air`, { params: { page } }),

  getAiringToday: (page = 1) =>
    api.get(`/tv/airing-today`, { params: { page } }),

  getDetails: (id: number) =>
    api.get(`/tv/${id}`),

  search: (query: string, page = 1) =>
    api.get(`/tv/search`, { params: { query, page } }),

  discover: (params: any) =>
    api.get(`/tv/discover`, { params }),

  getGenres: () =>
    api.get<Genre[]>(`/tv/genres`),

  getExternalIds: (id: number) =>
    api.get(`/tv/${id}/external-ids`),
};

// News
export const newsApi = {
  getEntertainment: () =>
    api.get<NewsArticle[]>(`/news/entertainment`),

  getMovies: () =>
    api.get<NewsArticle[]>(`/news/movies`),

  getTV: () =>
    api.get<NewsArticle[]>(`/news/tv`),
};

// Watchlist
export const watchlistApi = {
  getAll: (type?: 'movie' | 'tv') =>
    api.get<WatchlistItem[]>(`/watchlist`, { params: { type } }),

  add: (item: Omit<WatchlistItem, 'id' | 'added_at'>) =>
    api.post<WatchlistItem>(`/watchlist`, item),

  remove: (mediaType: 'movie' | 'tv', mediaId: number) =>
    api.delete(`/watchlist/${mediaType}/${mediaId}`),

  checkStatus: (mediaType: 'movie' | 'tv', mediaId: number) =>
    api.get<{ in_watchlist: boolean; item: WatchlistItem | null }>(
      `/watchlist/${mediaType}/${mediaId}/status`
    ),
};

// Arr Stack Integration
export const arrApi = {
  // Sonarr
  sonarr: {
    getStatus: () =>
      api.get<ArrStatus>(`/arr/sonarr/status`),

    getSeries: () =>
      api.get(`/arr/sonarr/series`),

    search: (term: string) =>
      api.get(`/arr/sonarr/series/search`, { params: { term } }),

    add: (series: any) =>
      api.post(`/arr/sonarr/series`, series),

    getQualityProfiles: () =>
      api.get<QualityProfile[]>(`/arr/sonarr/quality-profiles`),

    getRootFolders: () =>
      api.get<RootFolder[]>(`/arr/sonarr/root-folders`),

    getQueue: () =>
      api.get(`/arr/sonarr/queue`),
  },

  // Radarr
  radarr: {
    getStatus: () =>
      api.get<ArrStatus>(`/arr/radarr/status`),

    getMovies: () =>
      api.get(`/arr/radarr/movies`),

    search: (term: string) =>
      api.get(`/arr/radarr/movies/search`, { params: { term } }),

    add: (movie: any) =>
      api.post(`/arr/radarr/movies`, movie),

    getQualityProfiles: () =>
      api.get<QualityProfile[]>(`/arr/radarr/quality-profiles`),

    getRootFolders: () =>
      api.get<RootFolder[]>(`/arr/radarr/root-folders`),

    getQueue: () =>
      api.get(`/arr/radarr/queue`),

    getCalendar: (start?: string, end?: string) =>
      api.get(`/arr/radarr/calendar`, { params: { start, end } }),
  },
};

export default api;
