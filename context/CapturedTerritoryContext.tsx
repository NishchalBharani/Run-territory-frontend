import React, { createContext, ReactNode, useContext, useEffect, useState } from 'react';

export interface GridCell {
  lat: number;
  lng: number;
}

interface CapturedContextType {
  capturedCells: Record<string, GridCell>;      // Your cells
  rivalCells: Record<string, GridCell>;         // Rival cells
  captureCell: (cell: GridCell) => void;
  setRivalCells: React.Dispatch<React.SetStateAction<Record<string, GridCell>>>;
}

// Create context
const CapturedTerritoryContext = createContext<CapturedContextType | undefined>(undefined);

// Provider
export const CapturedTerritoryProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [capturedCells, setCapturedCells] = useState<Record<string, GridCell>>({});
  const [rivalCells, setRivalCells] = useState<Record<string, GridCell>>({});

  // Simulate some rival cells initially
  useEffect(() => {
    setRivalCells({
      '28.6139_77.2090': { lat: 28.6139, lng: 77.2090 },
      '28.6145_77.2100': { lat: 28.6145, lng: 77.2100 },
    });
  }, []);

  const captureCell = (cell: GridCell) => {
    const key = `${cell.lat.toFixed(4)}_${cell.lng.toFixed(4)}`;
    setCapturedCells(prev => ({ ...prev, [key]: cell }));
  };

  return (
    <CapturedTerritoryContext.Provider value={{ capturedCells, rivalCells, captureCell, setRivalCells }}>
      {children}
    </CapturedTerritoryContext.Provider>
  );
};

// Hook
export const useCapturedTerritory = () => {
  const context = useContext(CapturedTerritoryContext);
  if (!context) throw new Error('useCapturedTerritory must be used within CapturedTerritoryProvider');
  return context;
};

// Default export for Expo Router
export default CapturedTerritoryProvider;
