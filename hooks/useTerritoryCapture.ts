import { GridCell, useCapturedTerritory } from '@/context/CapturedTerritoryContext';
import { useRef } from 'react';

const EARTH_RADIUS_KM = 6371;
const GRID_SIZE = 0.009; // same as before

// Calculate distance between two coordinates in meters
function haversineDistance(lat1: number, lon1: number, lat2: number, lon2: number) {
  const toRad = (x: number) => (x * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return EARTH_RADIUS_KM * c * 1000; // in meters
}

// Hook to capture territory dynamically based on distance moved
export function useTerritoryCapture(lat: number, lng: number, minDistanceMeters = 50) {
  const { captureCell } = useCapturedTerritory();
  const lastCaptured = useRef<{ lat: number; lng: number } | null>(null);

  if (!lat || !lng) return;

  const current = { lat, lng };
  const last = lastCaptured.current;

  if (!last || haversineDistance(last.lat, last.lng, lat, lng) >= minDistanceMeters) {
    const cell: GridCell = {
      lat: Math.floor(lat / GRID_SIZE) * GRID_SIZE,
      lng: Math.floor(lng / GRID_SIZE) * GRID_SIZE,
    };
    captureCell(cell);
    lastCaptured.current = current;
  }
}
