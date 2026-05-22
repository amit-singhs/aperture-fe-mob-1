import React from 'react';
import { Text, StyleSheet } from 'react-native';
import { Colors, Fonts } from '../constants/theme';

interface SectionLabelProps {
  children: React.ReactNode;
}

const SectionLabel: React.FC<SectionLabelProps> = ({ children }) => {
  return (
    <Text style={styles.label}>
      {typeof children === 'string' ? children.toUpperCase() : children}
    </Text>
  );
};

const styles = StyleSheet.create({
  label: {
    color: Colors.text3,
    fontFamily: Fonts.DMMono400,
    fontSize: 10,
    letterSpacing: 0.1,
    lineHeight: 16,
  },
});

export default SectionLabel;
