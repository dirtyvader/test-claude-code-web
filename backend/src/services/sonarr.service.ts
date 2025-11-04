import axios, { AxiosInstance } from 'axios';
import { SonarrSeries } from '../types';

class SonarrService {
  private client: AxiosInstance | null = null;
  private isConfigured: boolean = false;

  constructor() {
    const url = process.env.SONARR_URL;
    const apiKey = process.env.SONARR_API_KEY;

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
      console.error('Sonarr connection test failed:', error);
      return false;
    }
  }

  async getSeries(): Promise<SonarrSeries[]> {
    if (!this.isAvailable()) {
      throw new Error('Sonarr is not configured');
    }

    const response = await this.client!.get('/api/v3/series');
    return response.data;
  }

  async getSeriesById(id: number): Promise<SonarrSeries> {
    if (!this.isAvailable()) {
      throw new Error('Sonarr is not configured');
    }

    const response = await this.client!.get(`/api/v3/series/${id}`);
    return response.data;
  }

  async searchSeries(term: string) {
    if (!this.isAvailable()) {
      throw new Error('Sonarr is not configured');
    }

    const response = await this.client!.get('/api/v3/series/lookup', {
      params: { term }
    });
    return response.data;
  }

  async addSeries(series: {
    tvdbId: number;
    title: string;
    qualityProfileId: number;
    rootFolderPath: string;
    seasonFolder?: boolean;
    monitored?: boolean;
    addOptions?: {
      searchForMissingEpisodes?: boolean;
    };
  }) {
    if (!this.isAvailable()) {
      throw new Error('Sonarr is not configured');
    }

    const lookupResult = await this.client!.get('/api/v3/series/lookup', {
      params: { term: `tvdb:${series.tvdbId}` }
    });

    if (!lookupResult.data || lookupResult.data.length === 0) {
      throw new Error('Series not found in Sonarr lookup');
    }

    const seriesData = lookupResult.data[0];

    const payload = {
      ...seriesData,
      qualityProfileId: series.qualityProfileId,
      rootFolderPath: series.rootFolderPath,
      seasonFolder: series.seasonFolder ?? true,
      monitored: series.monitored ?? true,
      addOptions: series.addOptions || {
        searchForMissingEpisodes: true
      }
    };

    const response = await this.client!.post('/api/v3/series', payload);
    return response.data;
  }

  async getQualityProfiles() {
    if (!this.isAvailable()) {
      throw new Error('Sonarr is not configured');
    }

    const response = await this.client!.get('/api/v3/qualityprofile');
    return response.data;
  }

  async getRootFolders() {
    if (!this.isAvailable()) {
      throw new Error('Sonarr is not configured');
    }

    const response = await this.client!.get('/api/v3/rootfolder');
    return response.data;
  }

  async deleteSeries(id: number, deleteFiles = false) {
    if (!this.isAvailable()) {
      throw new Error('Sonarr is not configured');
    }

    const response = await this.client!.delete(`/api/v3/series/${id}`, {
      params: { deleteFiles }
    });
    return response.data;
  }

  async getQueue() {
    if (!this.isAvailable()) {
      throw new Error('Sonarr is not configured');
    }

    const response = await this.client!.get('/api/v3/queue');
    return response.data;
  }
}

export default new SonarrService();
