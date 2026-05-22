import React from 'react';
import { View, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors } from '../constants/theme';
import ApLogo from './ApLogo';

interface BrandChipProps {
  size?: number;
}

const BrandChip: React.FC<BrandChipProps> = ({ size = 28 }) => {
  const borderRadius = size * 0.28;
  const logoSize = size * 0.65;

  return (
    <View style={[styles.wrapper, { width: size, height: size, borderRadius }]}>
      <LinearGradient
        colors={['#1d2c6e', '#0e1638']}
        style={[styles.gradient, { borderRadius }]}
      >
        <ApLogo size={logoSize} />
      </LinearGradient>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    borderWidth: 1,
    borderColor: Colors.accent,
    overflow: 'hidden',
  },
  gradient: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default BrandChip;
