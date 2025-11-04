import { Router } from 'express';
import * as arrController from '../controllers/arr.controller';

const router = Router();

// Sonarr routes
router.get('/sonarr/status', arrController.getSonarrStatus);
router.get('/sonarr/series', arrController.getSonarrSeries);
router.get('/sonarr/series/search', arrController.searchSonarrSeries);
router.post('/sonarr/series', arrController.addSonarrSeries);
router.get('/sonarr/quality-profiles', arrController.getSonarrQualityProfiles);
router.get('/sonarr/root-folders', arrController.getSonarrRootFolders);
router.get('/sonarr/queue', arrController.getSonarrQueue);

// Radarr routes
router.get('/radarr/status', arrController.getRadarrStatus);
router.get('/radarr/movies', arrController.getRadarrMovies);
router.get('/radarr/movies/search', arrController.searchRadarrMovies);
router.post('/radarr/movies', arrController.addRadarrMovie);
router.get('/radarr/quality-profiles', arrController.getRadarrQualityProfiles);
router.get('/radarr/root-folders', arrController.getRadarrRootFolders);
router.get('/radarr/queue', arrController.getRadarrQueue);
router.get('/radarr/calendar', arrController.getRadarrCalendar);

export default router;
