import { Request, Response } from 'express';
import sonarrService from '../services/sonarr.service';
import radarrService from '../services/radarr.service';

// Sonarr endpoints
export const getSonarrStatus = async (req: Request, res: Response) => {
  try {
    const isAvailable = sonarrService.isAvailable();
    if (!isAvailable) {
      return res.json({ available: false, message: 'Sonarr is not configured' });
    }

    const connected = await sonarrService.testConnection();
    res.json({ available: true, connected });
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to check Sonarr status', message: error.message });
  }
};

export const getSonarrSeries = async (req: Request, res: Response) => {
  try {
    const series = await sonarrService.getSeries();
    res.json(series);
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to fetch Sonarr series', message: error.message });
  }
};

export const searchSonarrSeries = async (req: Request, res: Response) => {
  try {
    const { term } = req.query;
    if (!term) {
      return res.status(400).json({ error: 'Term parameter is required' });
    }
    const results = await sonarrService.searchSeries(String(term));
    res.json(results);
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to search Sonarr', message: error.message });
  }
};

export const addSonarrSeries = async (req: Request, res: Response) => {
  try {
    const { tvdbId, title, qualityProfileId, rootFolderPath, seasonFolder, monitored, addOptions } = req.body;

    if (!tvdbId || !title || qualityProfileId === undefined || !rootFolderPath) {
      return res.status(400).json({
        error: 'Missing required fields',
        required: ['tvdbId', 'title', 'qualityProfileId', 'rootFolderPath']
      });
    }

    const result = await sonarrService.addSeries({
      tvdbId,
      title,
      qualityProfileId,
      rootFolderPath,
      seasonFolder,
      monitored,
      addOptions
    });

    res.status(201).json(result);
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to add series to Sonarr', message: error.message });
  }
};

export const getSonarrQualityProfiles = async (req: Request, res: Response) => {
  try {
    const profiles = await sonarrService.getQualityProfiles();
    res.json(profiles);
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to fetch quality profiles', message: error.message });
  }
};

export const getSonarrRootFolders = async (req: Request, res: Response) => {
  try {
    const folders = await sonarrService.getRootFolders();
    res.json(folders);
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to fetch root folders', message: error.message });
  }
};

export const getSonarrQueue = async (req: Request, res: Response) => {
  try {
    const queue = await sonarrService.getQueue();
    res.json(queue);
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to fetch Sonarr queue', message: error.message });
  }
};

// Radarr endpoints
export const getRadarrStatus = async (req: Request, res: Response) => {
  try {
    const isAvailable = radarrService.isAvailable();
    if (!isAvailable) {
      return res.json({ available: false, message: 'Radarr is not configured' });
    }

    const connected = await radarrService.testConnection();
    res.json({ available: true, connected });
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to check Radarr status', message: error.message });
  }
};

export const getRadarrMovies = async (req: Request, res: Response) => {
  try {
    const movies = await radarrService.getMovies();
    res.json(movies);
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to fetch Radarr movies', message: error.message });
  }
};

export const searchRadarrMovies = async (req: Request, res: Response) => {
  try {
    const { term } = req.query;
    if (!term) {
      return res.status(400).json({ error: 'Term parameter is required' });
    }
    const results = await radarrService.searchMovies(String(term));
    res.json(results);
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to search Radarr', message: error.message });
  }
};

export const addRadarrMovie = async (req: Request, res: Response) => {
  try {
    const {
      tmdbId,
      title,
      year,
      qualityProfileId,
      rootFolderPath,
      monitored,
      minimumAvailability,
      addOptions
    } = req.body;

    if (!tmdbId || !title || !year || qualityProfileId === undefined || !rootFolderPath) {
      return res.status(400).json({
        error: 'Missing required fields',
        required: ['tmdbId', 'title', 'year', 'qualityProfileId', 'rootFolderPath']
      });
    }

    const result = await radarrService.addMovie({
      tmdbId,
      title,
      year,
      qualityProfileId,
      rootFolderPath,
      monitored,
      minimumAvailability,
      addOptions
    });

    res.status(201).json(result);
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to add movie to Radarr', message: error.message });
  }
};

export const getRadarrQualityProfiles = async (req: Request, res: Response) => {
  try {
    const profiles = await radarrService.getQualityProfiles();
    res.json(profiles);
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to fetch quality profiles', message: error.message });
  }
};

export const getRadarrRootFolders = async (req: Request, res: Response) => {
  try {
    const folders = await radarrService.getRootFolders();
    res.json(folders);
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to fetch root folders', message: error.message });
  }
};

export const getRadarrQueue = async (req: Request, res: Response) => {
  try {
    const queue = await radarrService.getQueue();
    res.json(queue);
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to fetch Radarr queue', message: error.message });
  }
};

export const getRadarrCalendar = async (req: Request, res: Response) => {
  try {
    const { start, end } = req.query;
    const calendar = await radarrService.getCalendar(
      start ? String(start) : undefined,
      end ? String(end) : undefined
    );
    res.json(calendar);
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to fetch Radarr calendar', message: error.message });
  }
};
