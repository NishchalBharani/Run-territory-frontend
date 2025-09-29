// Shared types

export type LocationPoint = {
    latitude: number;
    longitude: number;
  };
  
  export interface GridCell {
    lat: number;
    lng: number;
  }
  
  export interface Territory {
    gridId: string;
    polygon: { latitude: number; longitude: number }[];
    ownerName?: string | null;
    coverage?: number;
  }
  
  