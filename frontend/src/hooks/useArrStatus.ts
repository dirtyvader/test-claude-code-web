import { useEffect } from 'react';
import { useStore } from '../store/useStore';
import { arrApi } from '../services/api';

export const useArrStatus = () => {
  const { sonarrStatus, radarrStatus, setSonarrStatus, setRadarrStatus } = useStore();

  useEffect(() => {
    checkStatuses();
  }, []);

  const checkStatuses = async () => {
    try {
      const [sonarr, radarr] = await Promise.all([
        arrApi.sonarr.getStatus().catch(() => ({ data: { available: false } })),
        arrApi.radarr.getStatus().catch(() => ({ data: { available: false } })),
      ]);

      setSonarrStatus(sonarr.data);
      setRadarrStatus(radarr.data);
    } catch (error) {
      console.error('Failed to check Arr status:', error);
    }
  };

  return {
    sonarrStatus,
    radarrStatus,
    refresh: checkStatuses,
  };
};
