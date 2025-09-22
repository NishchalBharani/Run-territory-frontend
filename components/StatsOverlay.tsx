import { useScore } from '@/context/ScoreContext';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

interface Props {
  path: { latitude: number; longitude: number }[];
  distanceMeters?: number;
  calories?: number;
  cheatingDetected?: boolean;
}

export default function StatsOverlay({ path, distanceMeters = 0, calories = 0, cheatingDetected = false }: Props) {
  const { points } = useScore();
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Points: {points}</Text>
      <Text style={styles.text}>Distance: {(distanceMeters / 1000).toFixed(2)} km</Text>
      <Text style={styles.text}>Calories: {calories.toFixed(1)}</Text>
      {cheatingDetected && <Text style={styles.cheating}>Cheating detected! Slow down.</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { position: 'absolute', top: 60, right: 10, backgroundColor: 'rgba(255,255,255,0.9)', padding: 10, borderRadius: 10 },
  text: { fontSize: 14, fontWeight: 'bold' },
  cheating: { color: 'red', fontWeight: 'bold', marginTop: 4 },
});
