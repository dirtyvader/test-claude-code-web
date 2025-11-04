export const TMDB_IMAGE_BASE_URL = 'https://image.tmdb.org/t/p';

export const POSTER_SIZES = {
  small: 'w185',
  medium: 'w342',
  large: 'w500',
  original: 'original',
} as const;

export const BACKDROP_SIZES = {
  small: 'w300',
  medium: 'w780',
  large: 'w1280',
  original: 'original',
} as const;

export const getImageUrl = (
  path: string | null,
  size: string = POSTER_SIZES.medium
): string => {
  if (!path) {
    return '/placeholder-poster.png';
  }
  return `${TMDB_IMAGE_BASE_URL}/${size}${path}`;
};

export const getBackdropUrl = (
  path: string | null,
  size: string = BACKDROP_SIZES.large
): string => {
  if (!path) {
    return '/placeholder-backdrop.png';
  }
  return `${TMDB_IMAGE_BASE_URL}/${size}${path}`;
};

export const formatDate = (dateString: string): string => {
  if (!dateString) return 'TBA';
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
};

export const formatRating = (rating: number): string => {
  return rating.toFixed(1);
};

export const getYearFromDate = (dateString: string): string => {
  if (!dateString) return 'TBA';
  return new Date(dateString).getFullYear().toString();
};
