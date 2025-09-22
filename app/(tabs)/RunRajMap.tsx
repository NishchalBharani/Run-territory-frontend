// RunRajMap.tsx
import { Ionicons } from '@expo/vector-icons';
import React from 'react';

import RunRajMapInner from '@/components/RunRajMapInner';
import { CapturedTerritoryProvider } from '@/context/CapturedTerritoryContext';
import { ScoreProvider } from '@/context/ScoreContext';

export default function RunRajMap() {
  return (
    <ScoreProvider>
      <CapturedTerritoryProvider>
        <RunRajMapInner />
      </CapturedTerritoryProvider>
    </ScoreProvider>
  );
}

RunRajMap.routeConfig = {
  title: 'RunRaj Map',
  tabBarIcon: ({ color, size }: { color: string; size: number }) => (
    <Ionicons name="map-outline" color={color} size={size} />
  ),
};
