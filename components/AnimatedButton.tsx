import React, { useState } from 'react';
import { Alert, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface Props {
  tracking: boolean;
  onStart: () => void;
  onStop: () => void;
}

export default function AnimatedButton({ tracking, onStart, onStop }: Props) {
  const [disabled, setDisabled] = useState(false);

  const handleStart = () => {
    Alert.alert(
      'Start Run',
      'You are about to start your run. Confirm?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Start', 
          onPress: () => {
            setDisabled(true); // prevent double click
            onStart();
            setTimeout(() => setDisabled(false), 1000); // re-enable after animation
          }
        },
      ],
      { cancelable: true }
    );
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={[styles.button, tracking ? styles.stopButton : styles.startButton]}
        onPress={tracking ? onStop : handleStart}
        disabled={disabled}
      >
        <Text style={styles.text}>{tracking ? 'Stop' : 'Start'}</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: 'center' },
  button: {
    paddingVertical: 14,
    paddingHorizontal: 40,
    borderRadius: 50,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },
  startButton: { backgroundColor: '#28a745' },
  stopButton: { backgroundColor: '#dc3545' },
  text: { color: 'white', fontSize: 18, fontWeight: 'bold' },
});
