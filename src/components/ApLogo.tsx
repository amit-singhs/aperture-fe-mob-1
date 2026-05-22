import React from 'react';
import { View, StyleSheet } from 'react-native';
import Svg, { Circle, Line } from 'react-native-svg';
import { Colors } from '../constants/theme';

interface ApLogoProps {
  size?: number;
  glowing?: boolean;
}

const ApLogo: React.FC<ApLogoProps> = ({ size = 32, glowing = false }) => {
  const cx = size / 2;
  const cy = size / 2;
  const scale = size / 32;
  const outerR = 14 * scale;
  const innerR = 8 * scale;
  const centerR = 3 * scale;
  const tickInner = 9 * scale;
  const tickOuter = 13 * scale;

  const ticks = [0, 60, 120, 180, 240, 300].map((deg) => {
    const rad = (deg * Math.PI) / 180;
    return {
      x1: cx + tickInner * Math.cos(rad),
      y1: cy + tickInner * Math.sin(rad),
      x2: cx + tickOuter * Math.cos(rad),
      y2: cy + tickOuter * Math.sin(rad),
    };
  });

  return (
    <View
      style={[
        styles.container,
        glowing && {
          shadowColor: Colors.accent,
          shadowOffset: { width: 0, height: 0 },
          shadowOpacity: 0.8,
          shadowRadius: 12,
          elevation: 10,
        },
      ]}
    >
      <Svg width={size} height={size}>
        {/* Outer circle */}
        <Circle
          cx={cx}
          cy={cy}
          r={outerR}
          stroke={Colors.accent}
          strokeWidth={1.5 * scale}
          fill="none"
        />
        {/* Inner circle */}
        <Circle
          cx={cx}
          cy={cy}
          r={innerR}
          stroke={Colors.accent}
          strokeOpacity={0.5}
          strokeWidth={1.2 * scale}
          fill="none"
        />
        {/* Center dot */}
        <Circle
          cx={cx}
          cy={cy}
          r={centerR}
          fill={Colors.accent}
        />
        {/* Tick marks */}
        {ticks.map((tick, i) => (
          <Line
            key={i}
            x1={tick.x1}
            y1={tick.y1}
            x2={tick.x2}
            y2={tick.y2}
            stroke={Colors.accent}
            strokeWidth={1.5 * scale}
            strokeLinecap="round"
          />
        ))}
      </Svg>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default ApLogo;
