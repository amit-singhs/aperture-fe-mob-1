import React, { useEffect, useRef } from 'react';
import { View, Text, Animated, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors, Fonts } from '../constants/theme';
import PulseDot from './PulseDot';

interface CamThumbProps {
  label?: string;
  alert?: boolean;
  online?: boolean;
  big?: boolean;
  recBadge?: boolean;
  style?: object;
}

const CamThumb: React.FC<CamThumbProps> = ({
  label = 'CAM',
  alert = false,
  online = true,
  big = false,
  recBadge = false,
  style,
}) => {
  const alertOpacity = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    if (alert) {
      const pulse = Animated.loop(
        Animated.sequence([
          Animated.timing(alertOpacity, {
            toValue: 0.2,
            duration: 800,
            useNativeDriver: true,
          }),
          Animated.timing(alertOpacity, {
            toValue: 1,
            duration: 800,
            useNativeDriver: true,
          }),
        ])
      );
      pulse.start();
      return () => pulse.stop();
    }
    return undefined;
  }, [alert, alertOpacity]);

  const bgColors: [string, string, ...string[]] = alert
    ? ['#1a0a10', '#180818', '#0f0520']
    : ['#0a1020', '#080e1a', '#050a12'];

  return (
    <View style={[styles.container, alert && styles.alertBorder, style]}>
      <LinearGradient colors={bgColors} style={styles.gradient}>
        {/* Synthetic scene — floor lines */}
        <View style={styles.scene}>
          <View style={[styles.floorLine, { bottom: '25%', opacity: 0.08 }]} />
          <View style={[styles.floorLine, { bottom: '40%', opacity: 0.05 }]} />
          <View style={[styles.wallRect, { opacity: 0.06 }]} />
          <View style={[styles.objectRect, { opacity: 0.09 }]} />
        </View>

        {/* Alert bounding box */}
        {alert && (
          <Animated.View style={[styles.alertBox, { opacity: alertOpacity }]} />
        )}

        {/* Offline overlay */}
        {!online && (
          <View style={styles.offlineOverlay}>
            <Text style={styles.offlineText}>OFFLINE</Text>
          </View>
        )}

        {/* Top left: status dot + label */}
        <View style={styles.topLeft}>
          <View
            style={[
              styles.statusDot,
              {
                backgroundColor: !online
                  ? Colors.red
                  : alert
                  ? Colors.amber
                  : Colors.green,
              },
            ]}
          />
          <Text style={styles.labelText}>{label}</Text>
        </View>

        {/* Top right: REC badge */}
        {recBadge && online && (
          <View style={styles.recBadge}>
            <PulseDot color={Colors.red} size={6} />
            <Text style={styles.recText}>REC</Text>
          </View>
        )}

        {/* Bottom left: timestamp when big */}
        {big && online && (
          <Text style={styles.timestamp}>09:42:18</Text>
        )}
      </LinearGradient>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: 10,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: '#050a12',
  },
  alertBorder: {
    borderColor: 'rgba(240,62,92,0.4)',
  },
  gradient: {
    flex: 1,
    position: 'relative',
  },
  scene: {
    ...StyleSheet.absoluteFillObject,
  },
  floorLine: {
    position: 'absolute',
    left: 0,
    right: 0,
    height: 1,
    backgroundColor: '#ffffff',
  },
  wallRect: {
    position: 'absolute',
    left: '15%',
    top: 0,
    width: '2%',
    bottom: 0,
    backgroundColor: '#ffffff',
  },
  objectRect: {
    position: 'absolute',
    bottom: '22%',
    left: '30%',
    width: '18%',
    height: '20%',
    backgroundColor: '#ffffff',
    borderRadius: 2,
  },
  alertBox: {
    position: 'absolute',
    top: '20%',
    left: '20%',
    right: '20%',
    bottom: '25%',
    borderWidth: 1.5,
    borderColor: Colors.red,
    borderRadius: 3,
  },
  offlineOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.6)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  offlineText: {
    color: Colors.text3,
    fontFamily: Fonts.DMMono400,
    fontSize: 11,
    letterSpacing: 0.1,
  },
  topLeft: {
    position: 'absolute',
    top: 6,
    left: 6,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: 'rgba(0,0,0,0.45)',
    borderRadius: 4,
    paddingHorizontal: 5,
    paddingVertical: 2,
  },
  statusDot: {
    width: 5,
    height: 5,
    borderRadius: 3,
  },
  labelText: {
    color: Colors.text,
    fontFamily: Fonts.DMMono400,
    fontSize: 9,
    letterSpacing: 0.05,
  },
  recBadge: {
    position: 'absolute',
    top: 6,
    right: 6,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    backgroundColor: 'rgba(0,0,0,0.5)',
    borderRadius: 4,
    paddingHorizontal: 5,
    paddingVertical: 2,
  },
  recText: {
    color: Colors.red,
    fontFamily: Fonts.DMMono400,
    fontSize: 9,
    letterSpacing: 0.08,
  },
  timestamp: {
    position: 'absolute',
    bottom: 6,
    left: 6,
    color: Colors.text3,
    fontFamily: Fonts.DMMono400,
    fontSize: 9,
    backgroundColor: 'rgba(0,0,0,0.45)',
    borderRadius: 3,
    paddingHorizontal: 4,
    paddingVertical: 1,
  },
});

export default CamThumb;
