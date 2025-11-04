import { Request, Response } from 'express';
import newsService from '../services/news.service';

export const getEntertainmentNews = async (req: Request, res: Response) => {
  try {
    const news = await newsService.getEntertainmentNews();
    res.json(news);
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to fetch entertainment news', message: error.message });
  }
};

export const getMovieNews = async (req: Request, res: Response) => {
  try {
    const news = await newsService.getMovieNews();
    res.json(news);
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to fetch movie news', message: error.message });
  }
};

export const getTVNews = async (req: Request, res: Response) => {
  try {
    const news = await newsService.getTVNews();
    res.json(news);
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to fetch TV news', message: error.message });
  }
};
