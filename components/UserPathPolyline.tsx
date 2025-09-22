import React from 'react';
import { Polyline } from 'react-native-maps';

interface Props {
  path: { latitude: number; longitude: number }[];
}

export default function UserPathPolyline({ path }: Props) {
  if (path.length < 2) return null;
  return <Polyline coordinates={path} strokeColor="blue" strokeWidth={4} />;
}
