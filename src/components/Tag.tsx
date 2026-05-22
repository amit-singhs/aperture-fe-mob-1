import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors, Fonts } from '../constants/theme';

type TagColor = 'accent' | 'teal' | 'green' | 'amber' | 'blue' | 'red' | 'muted';
type TagSize = 'sm' | 'md';

interface TagProps {
  label: string;
  color?: TagColor;
  size?: TagSize;
}

const colorMap: Record<TagColor, { text: string; bg: string; border: string }> = {
  accent: {
    text: Colors.accentBright,
    bg: Colors.accentBg,
    border: 'rgba(232,112,63,0.35)',
  },
  teal: {
    text: Colors.teal,
    bg: 'rgba(0,189,190,0.12)',
    border: 'rgba(0,189,190,0.3)',
  },
  green: {
    text: Colors.green,
    bg: 'rgba(110,210,116,0.12)',
    border: 'rgba(110,210,116,0.3)',
  },
  amber: {
    text: Colors.amber,
    bg: 'rgba(255,177,14,0.12)',
    border: 'rgba(255,177,14,0.3)',
  },
  blue: {
    text: Colors.blue,
    bg: 'rgba(67,172,252,0.12)',
    border: 'rgba(67,172,252,0.3)',
  },
  red: {
    text: Colors.redBright,
    bg: Colors.red2,
    border: 'rgba(240,62,92,0.35)',
  },
  muted: {
    text: Colors.text3,
    bg: 'rgba(255,255,255,0.05)',
    border: Colors.border,
  },
};

const Tag: React.FC<TagProps> = ({ label, color = 'muted', size = 'sm' }) => {
  const c = colorMap[color];
  const isSm = size === 'sm';

  return (
    <View
      style={[
        styles.tag,
        {
          backgroundColor: c.bg,
          borderColor: c.border,
          paddingHorizontal: isSm ? 6 : 9,
          paddingVertical: isSm ? 2 : 4,
        },
      ]}
    >
      <Text
        style={[
          styles.label,
          {
            color: c.text,
            fontSize: isSm ? 9.5 : 11,
          },
        ]}
      >
        {label.toUpperCase()}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  tag: {
    borderRadius: 999,
    borderWidth: 1,
    alignSelf: 'flex-start',
  },
  label: {
    fontFamily: Fonts.DMMono400,
    letterSpacing: 0.06,
    lineHeight: 14,
  },
});

export default Tag;
