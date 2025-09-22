import { useScore } from '@/context/ScoreContext';
import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function ScoreOverlay() {
  const { points } = useScore();

  return (
    <View style={styles.scoreContainer}>
      <Ionicons name="trophy-outline" size={20} color="#FFD700" />
      <Text style={styles.scoreText}>{points}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  scoreContainer: {
    position: 'absolute',
    top: 50,
    right: 20,
    backgroundColor: 'rgba(255,255,255,0.9)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  scoreText: { fontWeight: 'bold', fontSize: 16, color: '#333' },
});
