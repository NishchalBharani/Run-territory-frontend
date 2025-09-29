import { useCapturedTerritory } from '@/context/CapturedTerritoryContext';
import { useScore } from '@/context/ScoreContext';
import useWalkTracker from '@/hooks/useWalkTracker';
import * as Location from 'expo-location';
import React, { useEffect, useRef, useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import MapView, { Marker, Polyline, PROVIDER_GOOGLE } from 'react-native-maps';
import RivalTerritoryGrid from './RivalTerritoryGrid';
import RunRajMapControls from './RunRajMapControls';
import SOSButton from './SOSButton';
import StatsOverlay from './StatsOverlay';
import TerritoryGrid from './TerritoryGrid';

export default function RunRajMapInner() {
  const mapRef = useRef<MapView | null>(null);
  const { captureCell, setTerritories, setRivalCells } = useCapturedTerritory();
  const { points } = useScore();

  const [loadingLocation, setLoadingLocation] = useState(true);
  const [currentLocation, setCurrentLocation] = useState<{ latitude: number; longitude: number } | null>(null);
  const [currentCity, setCurrentCity] = useState('Unknown');
  const [lastRunStats, setLastRunStats] = useState<{ distance: number; calories: number; pointsEarned: number } | null>(null);

  const { tracking, path, startTracking, stopTracking, cheatingDetected, distanceMeters, calories } = useWalkTracker(5);

  // 1️⃣ Get location & city
  useEffect(() => {
    (async () => {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') return;

      const loc = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Highest });
      setCurrentLocation({ latitude: loc.coords.latitude, longitude: loc.coords.longitude });

      const places = await Location.reverseGeocodeAsync(loc.coords);
      if (places.length > 0 && places[0].city) setCurrentCity(places[0].city);
    })().finally(() => setLoadingLocation(false));
  }, []);

  // 2️⃣ Capture cell
  useEffect(() => {
    if (!currentLocation) return;
    captureCell({ lat: currentLocation.latitude, lng: currentLocation.longitude });
  }, [currentLocation]);

  // 3️⃣ Dummy rival cells
  useEffect(() => {
    if (!currentLocation) return;
    setRivalCells([
      { lat: currentLocation.latitude + 0.001, lng: currentLocation.longitude + 0.001 },
      { lat: currentLocation.latitude - 0.001, lng: currentLocation.longitude - 0.001 },
    ]);
  }, [currentLocation]);

  if (loadingLocation || !currentLocation) {
    return (
      <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
        <ActivityIndicator size="large" color="#0000ff" />
      </View>
    );
  }

  const handleStop = async () => {
    await stopTracking(currentCity);
    setLastRunStats({ distance: distanceMeters, calories, pointsEarned: points });
  };

  return (
    <View style={styles.container}>
      <MapView
        ref={mapRef}
        style={StyleSheet.absoluteFillObject}
        provider={PROVIDER_GOOGLE}
        showsUserLocation
        followsUserLocation
        initialRegion={{
          latitude: currentLocation.latitude,
          longitude: currentLocation.longitude,
          latitudeDelta: 0.01,
          longitudeDelta: 0.01,
        }}
        maxZoomLevel={20}
        minZoomLevel={12}
      >
        <Marker coordinate={currentLocation} title="You" />
        <TerritoryGrid />
        <RivalTerritoryGrid />
        {path.length > 0 && (
          <Polyline
            coordinates={path.map(p => ({ latitude: p.latitude, longitude: p.longitude }))}
            strokeWidth={4}
            strokeColor="#FF8C00"
          />
        )}
      </MapView>

      <StatsOverlay path={path} distanceMeters={distanceMeters} calories={calories} cheatingDetected={cheatingDetected} />
      <RunRajMapControls tracking={tracking} onStart={startTracking} onStop={handleStop} style={styles.buttonContainer} />
      <SOSButton 
      //style={styles.sosButton} 
      />

      {cheatingDetected && (
        <View style={styles.cheatingOverlay}>
          <Text style={{ color: 'red', fontWeight: 'bold' }}>Speed too high! Cheating detected!</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  buttonContainer: { position: 'absolute', bottom: 10, alignSelf: 'center', zIndex: 2 },
  sosButton: { position: 'absolute', bottom: 80, right: 20, zIndex: 2 },
  cheatingOverlay: { position: 'absolute', top: 50, alignSelf: 'center', backgroundColor: 'rgba(255,255,255,0.8)', padding: 8, borderRadius: 5 },
});
