// src/components/TestIcon.js
import React from 'react';
import { View, StyleSheet } from 'react-native';
import FontAwesome from 'react-native-vector-icons/FontAwesome';

export default function TestIcon() {
  return (
    <View style={styles.container}>
      <FontAwesome name="rocket" size={60} color="crimson" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex:1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#111',
  },
});
