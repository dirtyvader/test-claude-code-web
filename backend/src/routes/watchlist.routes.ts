import { Router } from 'express';
import * as watchlistController from '../controllers/watchlist.controller';

const router = Router();

router.get('/', watchlistController.getWatchlist);
router.post('/', watchlistController.addToWatchlist);
router.delete('/:media_type/:media_id', watchlistController.removeFromWatchlist);
router.get('/:media_type/:media_id/status', watchlistController.checkWatchlistStatus);

export default router;
