import { useCapturedTerritory } from '@/context/CapturedTerritoryContext';
import React from 'react';
import { Polygon } from 'react-native-maps';

const GRID_SIZE = 0.009;

export default function RivalTerritoryGrid() {
  const { rivalCells } = useCapturedTerritory();

  return (
    <>
      {Object.values(rivalCells).map((cell, idx) => (
        <Polygon
          key={idx}
          coordinates={[
            { latitude: cell.lat, longitude: cell.lng },
            { latitude: cell.lat + GRID_SIZE, longitude: cell.lng },
            { latitude: cell.lat + GRID_SIZE, longitude: cell.lng + GRID_SIZE },
            { latitude: cell.lat, longitude: cell.lng + GRID_SIZE },
          ]}
          strokeColor="rgba(255,0,0,0.5)"
          fillColor="rgba(255,0,0,0.3)"
          strokeWidth={1}
        />
      ))}
    </>
  );
}
