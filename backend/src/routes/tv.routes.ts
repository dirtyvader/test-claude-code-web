import { Router } from 'express';
import * as tvController from '../controllers/tv.controller';

const router = Router();

router.get('/trending', tvController.getTrendingTVShows);
router.get('/popular', tvController.getPopularTVShows);
router.get('/top-rated', tvController.getTopRatedTVShows);
router.get('/on-the-air', tvController.getOnTheAirTVShows);
router.get('/airing-today', tvController.getAiringTodayTVShows);
router.get('/search', tvController.searchTVShows);
router.get('/discover', tvController.discoverTVShows);
router.get('/genres', tvController.getTVGenres);
router.get('/:id', tvController.getTVShowDetails);
router.get('/:id/external-ids', tvController.getTVExternalIds);

export default router;
