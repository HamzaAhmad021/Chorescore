import React from 'react';
import {View, ActivityIndicator, StyleSheet, Dimensions} from 'react-native';
import { COLORS } from '../../Assets/Themes';

const LoaderOverlay = () => (
  <View style={styles.overlay}>
    <ActivityIndicator size="large" color={COLORS.OffWhiteSmoke} />
  </View>
);

const styles = StyleSheet.create({
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.3)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 999,
  },
});

export default LoaderOverlay;
