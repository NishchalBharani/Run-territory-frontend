import { BASE_URL } from '@/constants/api';
import { useAuth } from '@/context/AuthContext';
import axios from 'axios';
import * as Location from 'expo-location';
import { useEffect, useRef, useState } from 'react';

interface LocationPoint {
  latitude: number;
  longitude: number;
  timestamp: number;
  speed?: number;
}

export default function useWalkTracker(radiusKm: number) {
  const { token } = useAuth();
  const [tracking, setTracking] = useState(false);
  const [path, setPath] = useState<LocationPoint[]>([]);
  const [currentLocation, setCurrentLocation] = useState<LocationPoint | null>(null);
  const [cheatingDetected, setCheatingDetected] = useState(false);
  const startTimeRef = useRef<number | null>(null);

  const MAX_WALK_SPEED = 5; // m/s

  useEffect(() => {
    let subscriber: Location.LocationSubscription | null = null;
    if (!tracking) return;
    if (!token) {
      console.error("No token found in context!");
      return;
    }

    (async () => {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') return;

      startTimeRef.current = Date.now();

      subscriber = await Location.watchPositionAsync(
        {
          accuracy: Location.Accuracy.BestForNavigation,
          timeInterval: 2000,
          distanceInterval: 2,
        },
        (loc) => {
          const speed = loc.coords.speed || 0;
          const point: LocationPoint = {
            latitude: loc.coords.latitude,
            longitude: loc.coords.longitude,
            timestamp: loc.timestamp,
            speed,
          };
          setCurrentLocation(point);
          if (speed <= MAX_WALK_SPEED) {
            setPath((prev) => [...prev, point]);
            setCheatingDetected(false);
          } else {
            setCheatingDetected(true);
          }
        }
      );
    })();

    return () => subscriber?.remove();
  }, [tracking]);

  const startTracking = () => {
    setPath([]);
    setTracking(true);
    setCheatingDetected(false);
    startTimeRef.current = Date.now();
  };

  const stopTracking = async (city = 'Unknown') => {
    setTracking(false);
    if (path.length === 0 || !startTimeRef.current) return;

    const formattedPath = path.map((p) => ({ lat: p.latitude, lng: p.longitude }));

    const distanceMeters = path.reduce((acc, point, idx, arr) => {
      if (idx === 0) return 0;
      const prev = arr[idx - 1];
      const dx = (point.latitude - prev.latitude) * 111000;
      const dy = (point.longitude - prev.longitude) * 111000 * Math.cos((point.latitude * Math.PI) / 180);
      return acc + Math.sqrt(dx * dx + dy * dy);
    }, 0);

    const calories = distanceMeters * 0.05;

    try {
      const res = await axios.post(
        `${BASE_URL}/api/runs`,
        {
          distance: distanceMeters / 1000,
          path: formattedPath,
          startTime: new Date(startTimeRef.current),
          endTime: new Date(),
          calories,
          city,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`, 
          },
        }
      );
      console.log('Run saved:', res.data);
    } catch (err: any) {
      console.error('Run submission failed:', err.response?.data || err.message);
    }
  };

  const distanceMeters = path.reduce((acc, point, idx, arr) => {
    if (idx === 0) return 0;
    const prev = arr[idx - 1];
    const dx = (point.latitude - prev.latitude) * 111000;
    const dy = (point.longitude - prev.longitude) * 111000 * Math.cos((point.latitude * Math.PI) / 180);
    return acc + Math.sqrt(dx * dx + dy * dy);
  }, 0);

  const calories = distanceMeters * 0.05;

  return { tracking, path, currentLocation, startTracking, stopTracking, cheatingDetected, distanceMeters, calories };
}
