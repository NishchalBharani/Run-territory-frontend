import React, { createContext, useContext, useState } from 'react';
import { GridCell, Territory } from './types';

type CapturedTerritoryContextType = {
  territories: Territory[];
  setTerritories: (territories: Territory[]) => void;
  rivalCells: GridCell[];
  setRivalCells: (cells: GridCell[]) => void;
  captureCell: (cell: GridCell) => void;
};

const CapturedTerritoryContext = createContext<CapturedTerritoryContextType | undefined>(undefined);

export function CapturedTerritoryProvider({ children }: { children: React.ReactNode }) {
  const [territories, setTerritories] = useState<Territory[]>([]);
  const [rivalCells, setRivalCells] = useState<GridCell[]>([]);

  const captureCell = (cell: GridCell) => {
    // Add your territory capture logic (for MVP, dummy)
    setTerritories(prev => [
      ...prev,
      {
        gridId: `${cell.lat.toFixed(4)}_${cell.lng.toFixed(4)}`,
        polygon: [
          { latitude: cell.lat, longitude: cell.lng },
          { latitude: cell.lat + 0.0005, longitude: cell.lng },
          { latitude: cell.lat + 0.0005, longitude: cell.lng + 0.0005 },
          { latitude: cell.lat, longitude: cell.lng + 0.0005 },
        ],
        ownerName: 'You',
        coverage: 100,
      },
    ]);
  };

  return (
    <CapturedTerritoryContext.Provider value={{ territories, setTerritories, rivalCells, setRivalCells, captureCell }}>
      {children}
    </CapturedTerritoryContext.Provider>
  );
}

export function useCapturedTerritory() {
  const ctx = useContext(CapturedTerritoryContext);
  if (!ctx) throw new Error('useCapturedTerritory must be used inside provider');
  return ctx;
}
