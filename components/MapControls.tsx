import React from 'react';
import { Button, StyleSheet, View } from 'react-native';

interface Props {
  tracking: boolean;
  onStart: () => void;
  onStop: () => void;
}

export default function MapControls({ tracking, onStart, onStop }: Props) {
  return (
    <View style={styles.container}>
      {tracking ? (
        <Button title="Stop Walk/Run" onPress={onStop} color="#FF3B30" />
      ) : (
        <Button title="Start Walk/Run" onPress={onStart} color="#34C759" />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 20,
    left: 20,
    right: 20,
    zIndex: 10,
  },
});
