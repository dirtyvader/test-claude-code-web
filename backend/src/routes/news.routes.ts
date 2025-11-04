import { Router } from 'express';
import * as newsController from '../controllers/news.controller';

const router = Router();

router.get('/entertainment', newsController.getEntertainmentNews);
router.get('/movies', newsController.getMovieNews);
router.get('/tv', newsController.getTVNews);

export default router;
