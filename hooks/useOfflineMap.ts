import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';
import { GridCell, Territory } from '../context/types';

interface OfflineMapData {
  path: GridCell[];
  territories: Territory[];
}

export default function useOfflineMap(city: string) {
  const [offlineData, setOfflineData] = useState<OfflineMapData>({ path: [], territories: [] });

  const saveOfflineData = async (path: GridCell[], territories: Territory[]) => {
    const data: OfflineMapData = { path, territories };
    try {
      await AsyncStorage.setItem(`offline-map-${city}`, JSON.stringify(data));
      setOfflineData(data);
    } catch (err) {
      console.error('Failed to save offline data:', err);
    }
  };

  const loadOfflineData = async () => {
    try {
      const raw = await AsyncStorage.getItem(`offline-map-${city}`);
      if (raw) setOfflineData(JSON.parse(raw));
    } catch (err) {
      console.error('Failed to load offline map:', err);
    }
  };

  useEffect(() => {
    loadOfflineData();
  }, []);

  return { offlineData, saveOfflineData, loadOfflineData };
}
