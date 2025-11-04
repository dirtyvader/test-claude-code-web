import axios, { AxiosInstance } from 'axios';
import NodeCache from 'node-cache';
import { TMDBMovie, TMDBTVShow, TMDBMovieDetails, TMDBTVShowDetails } from '../types';

const TMDB_BASE_URL = 'https://api.themoviedb.org/3';
const CACHE_TTL = parseInt(process.env.CACHE_TTL || '3600');

class TMDBService {
  private client: AxiosInstance;
  private cache: NodeCache;

  constructor() {
    const apiKey = process.env.TMDB_API_KEY;
    if (!apiKey) {
      throw new Error('TMDB_API_KEY is not configured');
    }

    this.client = axios.create({
      baseURL: TMDB_BASE_URL,
      params: {
        api_key: apiKey
      }
    });

    this.cache = new NodeCache({ stdTTL: CACHE_TTL });
  }

  private async fetchWithCache<T>(key: string, fetcher: () => Promise<T>): Promise<T> {
    const cached = this.cache.get<T>(key);
    if (cached) {
      return cached;
    }

    const data = await fetcher();
    this.cache.set(key, data);
    return data;
  }

  // Movies
  async getTrendingMovies(timeWindow: 'day' | 'week' = 'week', page = 1) {
    const cacheKey = `trending_movies_${timeWindow}_${page}`;
    return this.fetchWithCache(cacheKey, async () => {
      const response = await this.client.get(`/trending/movie/${timeWindow}`, {
        params: { page }
      });
      return response.data;
    });
  }

  async getPopularMovies(page = 1) {
    const cacheKey = `popular_movies_${page}`;
    return this.fetchWithCache(cacheKey, async () => {
      const response = await this.client.get('/movie/popular', {
        params: { page }
      });
      return response.data;
    });
  }

  async getUpcomingMovies(page = 1) {
    const cacheKey = `upcoming_movies_${page}`;
    return this.fetchWithCache(cacheKey, async () => {
      const response = await this.client.get('/movie/upcoming', {
        params: { page }
      });
      return response.data;
    });
  }

  async getNowPlayingMovies(page = 1) {
    const cacheKey = `now_playing_movies_${page}`;
    return this.fetchWithCache(cacheKey, async () => {
      const response = await this.client.get('/movie/now_playing', {
        params: { page }
      });
      return response.data;
    });
  }

  async getTopRatedMovies(page = 1) {
    const cacheKey = `top_rated_movies_${page}`;
    return this.fetchWithCache(cacheKey, async () => {
      const response = await this.client.get('/movie/top_rated', {
        params: { page }
      });
      return response.data;
    });
  }

  async getMovieDetails(movieId: number): Promise<TMDBMovieDetails> {
    const cacheKey = `movie_details_${movieId}`;
    return this.fetchWithCache(cacheKey, async () => {
      const response = await this.client.get(`/movie/${movieId}`, {
        params: {
          append_to_response: 'credits,videos,recommendations,similar'
        }
      });
      return response.data;
    });
  }

  async searchMovies(query: string, page = 1) {
    const response = await this.client.get('/search/movie', {
      params: { query, page }
    });
    return response.data;
  }

  // TV Shows
  async getTrendingTVShows(timeWindow: 'day' | 'week' = 'week', page = 1) {
    const cacheKey = `trending_tv_${timeWindow}_${page}`;
    return this.fetchWithCache(cacheKey, async () => {
      const response = await this.client.get(`/trending/tv/${timeWindow}`, {
        params: { page }
      });
      return response.data;
    });
  }

  async getPopularTVShows(page = 1) {
    const cacheKey = `popular_tv_${page}`;
    return this.fetchWithCache(cacheKey, async () => {
      const response = await this.client.get('/tv/popular', {
        params: { page }
      });
      return response.data;
    });
  }

  async getTopRatedTVShows(page = 1) {
    const cacheKey = `top_rated_tv_${page}`;
    return this.fetchWithCache(cacheKey, async () => {
      const response = await this.client.get('/tv/top_rated', {
        params: { page }
      });
      return response.data;
    });
  }

  async getOnTheAirTVShows(page = 1) {
    const cacheKey = `on_the_air_tv_${page}`;
    return this.fetchWithCache(cacheKey, async () => {
      const response = await this.client.get('/tv/on_the_air', {
        params: { page }
      });
      return response.data;
    });
  }

  async getAiringTodayTVShows(page = 1) {
    const cacheKey = `airing_today_tv_${page}`;
    return this.fetchWithCache(cacheKey, async () => {
      const response = await this.client.get('/tv/airing_today', {
        params: { page }
      });
      return response.data;
    });
  }

  async getTVShowDetails(tvId: number): Promise<TMDBTVShowDetails> {
    const cacheKey = `tv_details_${tvId}`;
    return this.fetchWithCache(cacheKey, async () => {
      const response = await this.client.get(`/tv/${tvId}`, {
        params: {
          append_to_response: 'credits,videos,recommendations,similar'
        }
      });
      return response.data;
    });
  }

  async searchTVShows(query: string, page = 1) {
    const response = await this.client.get('/search/tv', {
      params: { query, page }
    });
    return response.data;
  }

  // Genres
  async getMovieGenres() {
    const cacheKey = 'movie_genres';
    return this.fetchWithCache(cacheKey, async () => {
      const response = await this.client.get('/genre/movie/list');
      return response.data.genres;
    });
  }

  async getTVGenres() {
    const cacheKey = 'tv_genres';
    return this.fetchWithCache(cacheKey, async () => {
      const response = await this.client.get('/genre/tv/list');
      return response.data.genres;
    });
  }

  // Discover with filters
  async discoverMovies(params: {
    page?: number;
    sort_by?: string;
    with_genres?: string;
    'vote_average.gte'?: number;
    'vote_count.gte'?: number;
    year?: number;
    'release_date.gte'?: string;
    'release_date.lte'?: string;
  }) {
    const response = await this.client.get('/discover/movie', { params });
    return response.data;
  }

  async discoverTVShows(params: {
    page?: number;
    sort_by?: string;
    with_genres?: string;
    'vote_average.gte'?: number;
    'vote_count.gte'?: number;
    'first_air_date.gte'?: string;
    'first_air_date.lte'?: string;
  }) {
    const response = await this.client.get('/discover/tv', { params });
    return response.data;
  }

  // Get external IDs
  async getMovieExternalIds(movieId: number) {
    const cacheKey = `movie_external_${movieId}`;
    return this.fetchWithCache(cacheKey, async () => {
      const response = await this.client.get(`/movie/${movieId}/external_ids`);
      return response.data;
    });
  }

  async getTVExternalIds(tvId: number) {
    const cacheKey = `tv_external_${tvId}`;
    return this.fetchWithCache(cacheKey, async () => {
      const response = await this.client.get(`/tv/${tvId}/external_ids`);
      return response.data;
    });
  }
}

export default new TMDBService();
