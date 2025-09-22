import { useCapturedTerritory } from '@/context/CapturedTerritoryContext';
import React from 'react';
import { Polygon } from 'react-native-maps';

const GRID_SIZE = 0.009;

interface Props {
  centerLat: number;
  centerLng: number;
  radiusKm?: number;
}

export default function TerritoryGrid({ centerLat, centerLng, radiusKm = 5 }: Props) {
  const { capturedCells } = useCapturedTerritory();

  const gridCells = React.useMemo(() => {
    const cells = [];
    const numSteps = Math.ceil(radiusKm / 1);
    for (let i = -numSteps; i <= numSteps; i++) {
      for (let j = -numSteps; j <= numSteps; j++) {
        cells.push({ lat: centerLat + i * GRID_SIZE, lng: centerLng + j * GRID_SIZE });
      }
    }
    return cells;
  }, [centerLat, centerLng, radiusKm]);

  return (
    <>
      {gridCells.map((cell, idx) => {
        const key = `${cell.lat.toFixed(4)}_${cell.lng.toFixed(4)}`;
        const isCaptured = capturedCells[key] !== undefined;
        return (
          <Polygon
            key={idx}
            coordinates={[
              { latitude: cell.lat, longitude: cell.lng },
              { latitude: cell.lat + GRID_SIZE, longitude: cell.lng },
              { latitude: cell.lat + GRID_SIZE, longitude: cell.lng + GRID_SIZE },
              { latitude: cell.lat, longitude: cell.lng + GRID_SIZE },
            ]}
            strokeColor="rgba(0,0,255,0.5)"
            fillColor={isCaptured ? 'rgba(0,255,0,0.3)' : 'rgba(0,0,255,0.2)'}
            strokeWidth={1}
          />
        );
      })}
    </>
  );
}
