import axios, { AxiosInstance } from 'axios';
import { RadarrMovie } from '../types';

class RadarrService {
  private client: AxiosInstance | null = null;
  private isConfigured: boolean = false;

  constructor() {
    const url = process.env.RADARR_URL;
    const apiKey = process.env.RADARR_API_KEY;

    if (url && apiKey) {
      this.client = axios.create({
        baseURL: url,
        headers: {
          'X-Api-Key': apiKey
        }
      });
      this.isConfigured = true;
    }
  }

  isAvailable(): boolean {
    return this.isConfigured && this.client !== null;
  }

  async testConnection(): Promise<boolean> {
    if (!this.isAvailable()) return false;

    try {
      await this.client!.get('/api/v3/system/status');
      return true;
    } catch (error) {
      console.error('Radarr connection test failed:', error);
      return false;
    }
  }

  async getMovies(): Promise<RadarrMovie[]> {
    if (!this.isAvailable()) {
      throw new Error('Radarr is not configured');
    }

    const response = await this.client!.get('/api/v3/movie');
    return response.data;
  }

  async getMovieById(id: number): Promise<RadarrMovie> {
    if (!this.isAvailable()) {
      throw new Error('Radarr is not configured');
    }

    const response = await this.client!.get(`/api/v3/movie/${id}`);
    return response.data;
  }

  async searchMovies(term: string) {
    if (!this.isAvailable()) {
      throw new Error('Radarr is not configured');
    }

    const response = await this.client!.get('/api/v3/movie/lookup', {
      params: { term }
    });
    return response.data;
  }

  async addMovie(movie: {
    tmdbId: number;
    title: string;
    year: number;
    qualityProfileId: number;
    rootFolderPath: string;
    monitored?: boolean;
    minimumAvailability?: string;
    addOptions?: {
      searchForMovie?: boolean;
    };
  }) {
    if (!this.isAvailable()) {
      throw new Error('Radarr is not configured');
    }

    const lookupResult = await this.client!.get('/api/v3/movie/lookup', {
      params: { term: `tmdb:${movie.tmdbId}` }
    });

    if (!lookupResult.data || lookupResult.data.length === 0) {
      throw new Error('Movie not found in Radarr lookup');
    }

    const movieData = lookupResult.data[0];

    const payload = {
      ...movieData,
      qualityProfileId: movie.qualityProfileId,
      rootFolderPath: movie.rootFolderPath,
      monitored: movie.monitored ?? true,
      minimumAvailability: movie.minimumAvailability || 'announced',
      addOptions: movie.addOptions || {
        searchForMovie: true
      }
    };

    const response = await this.client!.post('/api/v3/movie', payload);
    return response.data;
  }

  async getQualityProfiles() {
    if (!this.isAvailable()) {
      throw new Error('Radarr is not configured');
    }

    const response = await this.client!.get('/api/v3/qualityprofile');
    return response.data;
  }

  async getRootFolders() {
    if (!this.isAvailable()) {
      throw new Error('Radarr is not configured');
    }

    const response = await this.client!.get('/api/v3/rootfolder');
    return response.data;
  }

  async deleteMovie(id: number, deleteFiles = false, addExclusion = false) {
    if (!this.isAvailable()) {
      throw new Error('Radarr is not configured');
    }

    const response = await this.client!.delete(`/api/v3/movie/${id}`, {
      params: { deleteFiles, addExclusion }
    });
    return response.data;
  }

  async getQueue() {
    if (!this.isAvailable()) {
      throw new Error('Radarr is not configured');
    }

    const response = await this.client!.get('/api/v3/queue');
    return response.data;
  }

  async getCalendar(start?: string, end?: string) {
    if (!this.isAvailable()) {
      throw new Error('Radarr is not configured');
    }

    const params: any = {};
    if (start) params.start = start;
    if (end) params.end = end;

    const response = await this.client!.get('/api/v3/calendar', { params });
    return response.data;
  }
}

export default new RadarrService();
