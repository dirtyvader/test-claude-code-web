import { Request, Response } from 'express';
import tmdbService from '../services/tmdb.service';

export const getTrendingTVShows = async (req: Request, res: Response) => {
  try {
    const { timeWindow = 'week', page = 1 } = req.query;
    const data = await tmdbService.getTrendingTVShows(
      timeWindow as 'day' | 'week',
      Number(page)
    );
    res.json(data);
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to fetch trending TV shows', message: error.message });
  }
};

export const getPopularTVShows = async (req: Request, res: Response) => {
  try {
    const { page = 1 } = req.query;
    const data = await tmdbService.getPopularTVShows(Number(page));
    res.json(data);
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to fetch popular TV shows', message: error.message });
  }
};

export const getTopRatedTVShows = async (req: Request, res: Response) => {
  try {
    const { page = 1 } = req.query;
    const data = await tmdbService.getTopRatedTVShows(Number(page));
    res.json(data);
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to fetch top rated TV shows', message: error.message });
  }
};

export const getOnTheAirTVShows = async (req: Request, res: Response) => {
  try {
    const { page = 1 } = req.query;
    const data = await tmdbService.getOnTheAirTVShows(Number(page));
    res.json(data);
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to fetch on the air TV shows', message: error.message });
  }
};

export const getAiringTodayTVShows = async (req: Request, res: Response) => {
  try {
    const { page = 1 } = req.query;
    const data = await tmdbService.getAiringTodayTVShows(Number(page));
    res.json(data);
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to fetch airing today TV shows', message: error.message });
  }
};

export const getTVShowDetails = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const data = await tmdbService.getTVShowDetails(Number(id));
    res.json(data);
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to fetch TV show details', message: error.message });
  }
};

export const searchTVShows = async (req: Request, res: Response) => {
  try {
    const { query, page = 1 } = req.query;
    if (!query) {
      return res.status(400).json({ error: 'Query parameter is required' });
    }
    const data = await tmdbService.searchTVShows(String(query), Number(page));
    res.json(data);
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to search TV shows', message: error.message });
  }
};

export const discoverTVShows = async (req: Request, res: Response) => {
  try {
    const params = req.query;
    const data = await tmdbService.discoverTVShows(params as any);
    res.json(data);
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to discover TV shows', message: error.message });
  }
};

export const getTVGenres = async (req: Request, res: Response) => {
  try {
    const data = await tmdbService.getTVGenres();
    res.json(data);
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to fetch TV genres', message: error.message });
  }
};

export const getTVExternalIds = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const data = await tmdbService.getTVExternalIds(Number(id));
    res.json(data);
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to fetch external IDs', message: error.message });
  }
};
