import React, { useState } from 'react';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import AnimatedButton from './AnimatedButton';

interface RunRajMapControlsProps {
  tracking: boolean;
  onStart: () => void;
  onStop: () => void | Promise<void>;
  style: object;
}

export default function RunRajMapControls({ tracking, onStart, onStop }: RunRajMapControlsProps) {
  const [showConfirm, setShowConfirm] = useState(false);

  const handleStartPress = () => setShowConfirm(true);
  const handleConfirmStart = () => {
    setShowConfirm(false);
    onStart();
  };
  const handleCancel = () => setShowConfirm(false);

  return (
    <View>
      <AnimatedButton tracking={tracking} onStart={handleStartPress} onStop={onStop} />

      <Modal visible={showConfirm} transparent animationType="fade" onRequestClose={handleCancel}>
        <View style={styles.modalBg}>
          <View style={styles.modal}>
            <Text style={styles.title}>Start your run?</Text>
            <View style={styles.row}>
              <Pressable style={styles.button} onPress={handleConfirmStart}>
                <Text style={styles.buttonText}>Start</Text>
              </Pressable>
              <Pressable style={[styles.button, styles.cancel]} onPress={handleCancel}>
                <Text style={styles.buttonText}>Cancel</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  modalBg: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', alignItems: 'center' },
  modal: { width: 260, padding: 20, backgroundColor: '#fff', borderRadius: 10 },
  title: { fontSize: 18, fontWeight: 'bold', marginBottom: 20, textAlign: 'center' },
  row: { flexDirection: 'row', justifyContent: 'space-between' },
  button: { flex: 1, marginHorizontal: 5, padding: 10, backgroundColor: '#FF8C00', borderRadius: 5, alignItems: 'center' },
  cancel: { backgroundColor: '#aaa' },
  buttonText: { color: '#fff', fontWeight: 'bold' },
});
