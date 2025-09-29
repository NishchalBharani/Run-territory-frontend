import React from 'react';
import { Alert, Linking, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface SOSButtonProps {
    onPress?: () => void;
    style: object;
  }

export default function SOSButton() {
  const handlePress = () => {
    // MVP: Open local police number (India: 100)
    Linking.openURL('tel:100').catch(() => {
      Alert.alert('Error', 'Cannot open dialer');
    });
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.button} onPress={handlePress}>
        <Text style={styles.text}>SOS</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { position: 'absolute', bottom: 100, right: 20 },
  button: { backgroundColor: 'red', padding: 15, borderRadius: 50, elevation: 5 },
  text: { color: 'white', fontWeight: 'bold' },
});
