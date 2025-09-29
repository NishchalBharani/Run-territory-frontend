import { useCapturedTerritory } from '@/context/CapturedTerritoryContext';
import React from 'react';
import { Polygon } from 'react-native-maps';

export default function RivalTerritoryGrid() {
  const { rivalCells } = useCapturedTerritory();

  if (!rivalCells) return null;

  return (
    <>
      {rivalCells.map((cell, idx) => (
        <Polygon
          key={idx}
          coordinates={[
            { latitude: cell.lat, longitude: cell.lng },
            { latitude: cell.lat + 0.0005, longitude: cell.lng },
            { latitude: cell.lat + 0.0005, longitude: cell.lng + 0.0005 },
            { latitude: cell.lat, longitude: cell.lng + 0.0005 },
          ]}
          strokeColor="rgba(255,0,0,0.5)"
          fillColor="rgba(255,0,0,0.3)"
          strokeWidth={1}
        />
      ))}
    </>
  );
}
