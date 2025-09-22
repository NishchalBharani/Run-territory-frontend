// app/components/Leaderboard.tsx
import React, { useState } from 'react';
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface Player {
  name: string;
  points: number;
}

interface LastRunStats {
  distance: number;
  calories: number;
  pointsEarned: number;
}

interface LeaderboardProps {
  players: Player[];
  lastRun?: LastRunStats | null;
}

const Leaderboard: React.FC<LeaderboardProps> = ({ players, lastRun }) => {
  const [showStats, setShowStats] = useState(false);
  const sorted = [...players].sort((a, b) => b.points - a.points);

  return (
    <View style={styles.container}>
      {/* Clickable title */}
      <TouchableOpacity onPress={() => setShowStats(!showStats)}>
        <Text style={styles.title}>Leaderboard</Text>
      </TouchableOpacity>

      {showStats && lastRun && (
        <View style={styles.popup}>
          <Text style={styles.popupText}>Last Run Stats:</Text>
          <Text style={styles.popupText}>Distance: {(lastRun.distance / 1000).toFixed(2)} km</Text>
          <Text style={styles.popupText}>Calories: {lastRun.calories.toFixed(1)}</Text>
          <Text style={styles.popupText}>Points Earned: {lastRun.pointsEarned}</Text>
        </View>
      )}

      <FlatList
        data={sorted}
        keyExtractor={(item) => item.name}
        renderItem={({ item, index }) => (
          <View style={styles.row}>
            <Text style={styles.rank}>{index + 1}</Text>
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.points}>{item.points}</Text>
          </View>
        )}
      />
    </View>
  );
};

export default Leaderboard;

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 60,
    left: 10,
    width: 160,
    padding: 10,
    backgroundColor: '#fff',
    borderRadius: 8,
    zIndex: 100,
  },
  title: { fontSize: 18, fontWeight: 'bold', marginBottom: 8 },
  row: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 4 },
  rank: { width: 24, fontWeight: 'bold' },
  name: { flex: 1 },
  points: { fontWeight: 'bold' },
  popup: {
    backgroundColor: 'rgba(0,0,0,0.8)',
    padding: 8,
    borderRadius: 6,
    marginBottom: 8,
  },
  popupText: { color: '#fff', fontSize: 14, marginBottom: 2 },
});
