import { useCapturedTerritory } from '@/context/CapturedTerritoryContext';
import React from 'react';
import { Polygon } from 'react-native-maps';

export default function TerritoryGrid() {
  const { territories } = useCapturedTerritory();
  if (!territories) return null;

  return (
    <>
      {territories.map(t => (
        <Polygon
          key={t.gridId}
          coordinates={t.polygon}
          strokeColor="rgba(0,0,255,0.5)"
          fillColor={t.ownerName ? 'rgba(0,255,0,0.3)' : 'rgba(0,0,255,0.2)'}
          strokeWidth={1}
        />
      ))}
    </>
  );
}
