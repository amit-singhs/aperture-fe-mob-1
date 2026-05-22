import React, { useEffect, useRef } from 'react';
import { Animated, TouchableWithoutFeedback, StyleSheet, View } from 'react-native';
import { Colors } from '../constants/theme';

interface ApToggleProps {
  value: boolean;
  onValueChange?: (value: boolean) => void;
}

const TRACK_W = 50;
const TRACK_H = 30;
const THUMB_SIZE = 24;
const THUMB_OFFSET = 3;
const THUMB_ON_POS = TRACK_W - THUMB_SIZE - THUMB_OFFSET;

const ApToggle: React.FC<ApToggleProps> = ({ value, onValueChange }) => {
  const thumbAnim = useRef(new Animated.Value(value ? THUMB_ON_POS : THUMB_OFFSET)).current;
  const trackAnim = useRef(new Animated.Value(value ? 1 : 0)).current;

  useEffect(() => {
    Animated.timing(thumbAnim, {
      toValue: value ? THUMB_ON_POS : THUMB_OFFSET,
      duration: 200,
      useNativeDriver: false,
    }).start();
    Animated.timing(trackAnim, {
      toValue: value ? 1 : 0,
      duration: 200,
      useNativeDriver: false,
    }).start();
  }, [value, thumbAnim, trackAnim]);

  const trackBg = trackAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['rgba(255,255,255,0.18)', Colors.accent],
  });

  return (
    <TouchableWithoutFeedback onPress={() => onValueChange?.(!value)}>
      <Animated.View
        style={[
          styles.track,
          {
            backgroundColor: trackBg,
            shadowColor: value ? Colors.accent : 'transparent',
            shadowOffset: { width: 0, height: 0 },
            shadowOpacity: value ? 0.6 : 0,
            shadowRadius: 6,
            elevation: value ? 4 : 0,
          },
        ]}
      >
        <Animated.View
          style={[
            styles.thumb,
            { transform: [{ translateX: thumbAnim }] },
          ]}
        />
      </Animated.View>
    </TouchableWithoutFeedback>
  );
};

const styles = StyleSheet.create({
  track: {
    width: TRACK_W,
    height: TRACK_H,
    borderRadius: 999,
    justifyContent: 'center',
  },
  thumb: {
    width: THUMB_SIZE,
    height: THUMB_SIZE,
    borderRadius: THUMB_SIZE / 2,
    backgroundColor: '#ffffff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.3,
    shadowRadius: 2,
    elevation: 3,
  },
});

export default ApToggle;
