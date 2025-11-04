import { useEffect } from 'react';
import { useStore } from '../store/useStore';
import { watchlistApi } from '../services/api';
import type { WatchlistItem } from '../types';

export const useWatchlist = () => {
  const { watchlist, setWatchlist, addToWatchlist, removeFromWatchlist, isInWatchlist } =
    useStore();

  useEffect(() => {
    loadWatchlist();
  }, []);

  const loadWatchlist = async () => {
    try {
      const response = await watchlistApi.getAll();
      setWatchlist(response.data);
    } catch (error) {
      console.error('Failed to load watchlist:', error);
    }
  };

  const addItem = async (item: Omit<WatchlistItem, 'id' | 'added_at'>) => {
    try {
      const response = await watchlistApi.add(item);
      addToWatchlist(response.data);
      return true;
    } catch (error) {
      console.error('Failed to add to watchlist:', error);
      return false;
    }
  };

  const removeItem = async (mediaType: 'movie' | 'tv', mediaId: number) => {
    try {
      await watchlistApi.remove(mediaType, mediaId);
      removeFromWatchlist(mediaType, mediaId);
      return true;
    } catch (error) {
      console.error('Failed to remove from watchlist:', error);
      return false;
    }
  };

  return {
    watchlist,
    addItem,
    removeItem,
    isInWatchlist,
    refresh: loadWatchlist,
  };
};
