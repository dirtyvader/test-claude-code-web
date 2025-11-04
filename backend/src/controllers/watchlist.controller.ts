import { Request, Response } from 'express';
import { watchlistQueries } from '../models/database';

export const getWatchlist = async (req: Request, res: Response) => {
  try {
    const { type } = req.query;

    let watchlist;
    if (type && (type === 'movie' || type === 'tv')) {
      watchlist = watchlistQueries.getByType.all(type);
    } else {
      watchlist = watchlistQueries.getAll.all();
    }

    res.json(watchlist);
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to fetch watchlist', message: error.message });
  }
};

export const addToWatchlist = async (req: Request, res: Response) => {
  try {
    const { media_type, media_id, title, poster_path } = req.body;

    if (!media_type || !media_id || !title) {
      return res.status(400).json({
        error: 'Missing required fields',
        required: ['media_type', 'media_id', 'title']
      });
    }

    if (media_type !== 'movie' && media_type !== 'tv') {
      return res.status(400).json({
        error: 'Invalid media_type',
        message: 'media_type must be either "movie" or "tv"'
      });
    }

    // Check if already exists
    const existing = watchlistQueries.getById.get(media_type, media_id);
    if (existing) {
      return res.status(409).json({
        error: 'Already in watchlist',
        message: 'This item is already in your watchlist'
      });
    }

    watchlistQueries.add.run(media_type, media_id, title, poster_path || null);

    // Get the newly added item
    const added = watchlistQueries.getById.get(media_type, media_id);

    res.status(201).json(added);
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to add to watchlist', message: error.message });
  }
};

export const removeFromWatchlist = async (req: Request, res: Response) => {
  try {
    const { media_type, media_id } = req.params;

    if (!media_type || !media_id) {
      return res.status(400).json({
        error: 'Missing required parameters',
        required: ['media_type', 'media_id']
      });
    }

    const result = watchlistQueries.remove.run(media_type, Number(media_id));

    if (result.changes === 0) {
      return res.status(404).json({
        error: 'Not found',
        message: 'Item not found in watchlist'
      });
    }

    res.json({ success: true, message: 'Removed from watchlist' });
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to remove from watchlist', message: error.message });
  }
};

export const checkWatchlistStatus = async (req: Request, res: Response) => {
  try {
    const { media_type, media_id } = req.params;

    if (!media_type || !media_id) {
      return res.status(400).json({
        error: 'Missing required parameters',
        required: ['media_type', 'media_id']
      });
    }

    const item = watchlistQueries.getById.get(media_type, Number(media_id));

    res.json({
      in_watchlist: !!item,
      item: item || null
    });
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to check watchlist status', message: error.message });
  }
};
