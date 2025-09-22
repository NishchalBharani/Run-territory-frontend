import React from 'react';
import { Marker } from 'react-native-maps';

interface Props {
  latitude: number;
  longitude: number;
}

export default function UserLocationMarker({ latitude, longitude }: Props) {
  return (
    <Marker
      coordinate={{ latitude, longitude }}
      title="You"
    />
  );
}
