// app/components/RunRajMapInner.tsx
import * as Location from "expo-location";
import React, { useEffect, useRef, useState } from "react";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";
import MapView, { Marker, Polyline, PROVIDER_GOOGLE } from "react-native-maps";

import { useCapturedTerritory } from "@/context/CapturedTerritoryContext";
import { useScore } from "@/context/ScoreContext";
import useWalkTracker from "@/hooks/useWalkTracker";

import Leaderboard from "./Leaderboard";
import RivalTerritoryGrid from "./RivalTerritoryGrid";
import RunRajMapControls from "./RunRajMapControls";
import StatsOverlay from "./StatsOverlay";
import TerritoryGrid from "./TerritoryGrid";

export default function RunRajMapInner() {
  const mapRef = useRef<MapView | null>(null);
  const { captureCell, setRivalCells } = useCapturedTerritory();
  const { points } = useScore();

  const [loadingLocation, setLoadingLocation] = useState(true);
  const [currentLocation, setCurrentLocation] = useState<{ latitude: number; longitude: number } | null>(null);
  const [lastRunStats, setLastRunStats] = useState<{ distance: number; calories: number; pointsEarned: number } | null>(null);

  const { 
    tracking, 
    path, 
    startTracking, 
    stopTracking, 
    cheatingDetected, 
    distanceMeters, 
    calories 
  } = useWalkTracker(5);

  const CITY = "Mumbai"; // Can make dynamic

  // Get user’s initial location
  useEffect(() => {
    (async () => {
      try {
        const { status } = await Location.requestForegroundPermissionsAsync();
        if (status !== "granted") {
          console.warn("Permission not granted");
          return;
        }
        const loc = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Highest });
        setCurrentLocation({ latitude: loc.coords.latitude, longitude: loc.coords.longitude });
      } catch (e) {
        console.error("Location error:", e);
      } finally {
        setLoadingLocation(false);
      }
    })();
  }, []);

  // Capture territory & rival cells + points
  useEffect(() => {
    if (!currentLocation) return;

    captureCell({ lat: currentLocation.latitude, lng: currentLocation.longitude });

    setRivalCells((prev) => ({
      ...prev,
      [`${(currentLocation.latitude + 0.009).toFixed(4)}_${currentLocation.longitude.toFixed(4)}`]: {
        lat: currentLocation.latitude + 0.009,
        lng: currentLocation.longitude,
      },
    }));

    if (tracking) points && points; // Points already incremented in useWalkTracker
  }, [currentLocation, tracking]);

  if (loadingLocation || !currentLocation) {
    return (
      <View style={[styles.container, { justifyContent: "center", alignItems: "center" }]}>
        <ActivityIndicator size="large" color="#0000ff" />
      </View>
    );
  }

  const handleStop = async () => {
    await stopTracking(CITY);

    // Save last run stats to show popup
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
        <TerritoryGrid centerLat={currentLocation.latitude} centerLng={currentLocation.longitude} />
        <RivalTerritoryGrid />
        {path.length > 0 && <Polyline coordinates={path} strokeWidth={4} strokeColor="#FF8C00" />}
      </MapView>

      <StatsOverlay path={path} distanceMeters={distanceMeters} calories={calories} cheatingDetected={cheatingDetected} />

      {/* Floating leaderboard with last run stats popup */}
      <Leaderboard players={[]} lastRun={lastRunStats} />

      <View style={styles.buttonContainer}>
        <RunRajMapControls tracking={tracking} onStart={startTracking} onStop={handleStop} />
      </View>

      {cheatingDetected && (
        <View style={styles.cheatingOverlay}>
          <Text style={{ color: "red", fontWeight: "bold" }}>Speed too high! Cheating detected!</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  buttonContainer: {
    position: "absolute",
    bottom: 10,
    alignSelf: "center",
  },
  cheatingOverlay: {
    position: "absolute",
    top: 50,
    alignSelf: "center",
    backgroundColor: "rgba(255,255,255,0.8)",
    padding: 8,
    borderRadius: 5,
  },
});
