import { Request, Response } from 'express';
import tmdbService from '../services/tmdb.service';

export const getTrendingMovies = async (req: Request, res: Response) => {
  try {
    const { timeWindow = 'week', page = 1 } = req.query;
    const data = await tmdbService.getTrendingMovies(
      timeWindow as 'day' | 'week',
      Number(page)
    );
    res.json(data);
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to fetch trending movies', message: error.message });
  }
};

export const getPopularMovies = async (req: Request, res: Response) => {
  try {
    const { page = 1 } = req.query;
    const data = await tmdbService.getPopularMovies(Number(page));
    res.json(data);
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to fetch popular movies', message: error.message });
  }
};

export const getUpcomingMovies = async (req: Request, res: Response) => {
  try {
    const { page = 1 } = req.query;
    const data = await tmdbService.getUpcomingMovies(Number(page));
    res.json(data);
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to fetch upcoming movies', message: error.message });
  }
};

export const getNowPlayingMovies = async (req: Request, res: Response) => {
  try {
    const { page = 1 } = req.query;
    const data = await tmdbService.getNowPlayingMovies(Number(page));
    res.json(data);
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to fetch now playing movies', message: error.message });
  }
};

export const getTopRatedMovies = async (req: Request, res: Response) => {
  try {
    const { page = 1 } = req.query;
    const data = await tmdbService.getTopRatedMovies(Number(page));
    res.json(data);
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to fetch top rated movies', message: error.message });
  }
};

export const getMovieDetails = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const data = await tmdbService.getMovieDetails(Number(id));
    res.json(data);
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to fetch movie details', message: error.message });
  }
};

export const searchMovies = async (req: Request, res: Response) => {
  try {
    const { query, page = 1 } = req.query;
    if (!query) {
      return res.status(400).json({ error: 'Query parameter is required' });
    }
    const data = await tmdbService.searchMovies(String(query), Number(page));
    res.json(data);
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to search movies', message: error.message });
  }
};

export const discoverMovies = async (req: Request, res: Response) => {
  try {
    const params = req.query;
    const data = await tmdbService.discoverMovies(params as any);
    res.json(data);
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to discover movies', message: error.message });
  }
};

export const getMovieGenres = async (req: Request, res: Response) => {
  try {
    const data = await tmdbService.getMovieGenres();
    res.json(data);
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to fetch movie genres', message: error.message });
  }
};

export const getMovieExternalIds = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const data = await tmdbService.getMovieExternalIds(Number(id));
    res.json(data);
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to fetch external IDs', message: error.message });
  }
};
