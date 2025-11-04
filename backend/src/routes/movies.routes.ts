import { Router } from 'express';
import * as moviesController from '../controllers/movies.controller';

const router = Router();

router.get('/trending', moviesController.getTrendingMovies);
router.get('/popular', moviesController.getPopularMovies);
router.get('/upcoming', moviesController.getUpcomingMovies);
router.get('/now-playing', moviesController.getNowPlayingMovies);
router.get('/top-rated', moviesController.getTopRatedMovies);
router.get('/search', moviesController.searchMovies);
router.get('/discover', moviesController.discoverMovies);
router.get('/genres', moviesController.getMovieGenres);
router.get('/:id', moviesController.getMovieDetails);
router.get('/:id/external-ids', moviesController.getMovieExternalIds);

export default router;
