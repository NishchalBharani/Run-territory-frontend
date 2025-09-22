// app/context/ScoreContext.tsx
import React, { createContext, ReactNode, useContext, useState } from 'react';

interface ScoreContextType {
  points: number;
  incrementPoints: (amount: number) => void;
}

const ScoreContext = createContext<ScoreContextType | undefined>(undefined);

export const ScoreProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [points, setPoints] = useState(0);

  const incrementPoints = (amount: number) => setPoints(prev => prev + amount);

  return (
    <ScoreContext.Provider value={{ points, incrementPoints }}>
      {children}
    </ScoreContext.Provider>
  );
};

export const useScore = () => {
  const context = useContext(ScoreContext);
  if (!context) throw new Error('useScore must be used within ScoreProvider');
  return context;
};
