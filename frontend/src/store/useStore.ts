import { create } from 'zustand';
import type { WatchlistItem, ArrStatus } from '../types';

interface AppState {
  // Theme
  darkMode: boolean;
  toggleDarkMode: () => void;

  // Watchlist
  watchlist: WatchlistItem[];
  setWatchlist: (watchlist: WatchlistItem[]) => void;
  addToWatchlist: (item: WatchlistItem) => void;
  removeFromWatchlist: (mediaType: 'movie' | 'tv', mediaId: number) => void;
  isInWatchlist: (mediaType: 'movie' | 'tv', mediaId: number) => boolean;

  // Arr Status
  sonarrStatus: ArrStatus | null;
  radarrStatus: ArrStatus | null;
  setSonarrStatus: (status: ArrStatus) => void;
  setRadarrStatus: (status: ArrStatus) => void;

  // Search
  searchQuery: string;
  setSearchQuery: (query: string) => void;

  // Selected media type
  selectedMediaType: 'movie' | 'tv';
  setSelectedMediaType: (type: 'movie' | 'tv') => void;
}

export const useStore = create<AppState>((set, get) => ({
  // Theme
  darkMode: true, // Default to dark mode for Arr stack users
  toggleDarkMode: () => set((state) => ({ darkMode: !state.darkMode })),

  // Watchlist
  watchlist: [],
  setWatchlist: (watchlist) => set({ watchlist }),
  addToWatchlist: (item) =>
    set((state) => ({
      watchlist: [...state.watchlist, item],
    })),
  removeFromWatchlist: (mediaType, mediaId) =>
    set((state) => ({
      watchlist: state.watchlist.filter(
        (item) => !(item.media_type === mediaType && item.media_id === mediaId)
      ),
    })),
  isInWatchlist: (mediaType, mediaId) => {
    const { watchlist } = get();
    return watchlist.some(
      (item) => item.media_type === mediaType && item.media_id === mediaId
    );
  },

  // Arr Status
  sonarrStatus: null,
  radarrStatus: null,
  setSonarrStatus: (status) => set({ sonarrStatus: status }),
  setRadarrStatus: (status) => set({ radarrStatus: status }),

  // Search
  searchQuery: '',
  setSearchQuery: (query) => set({ searchQuery: query }),

  // Selected media type
  selectedMediaType: 'movie',
  setSelectedMediaType: (type) => set({ selectedMediaType: type }),
}));
