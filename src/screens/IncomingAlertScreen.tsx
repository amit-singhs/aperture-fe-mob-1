import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Animated,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';
import { Colors, Fonts } from '../constants/theme';
import ApLogo from '../components/ApLogo';
import SeverityTag from '../components/SeverityTag';
import Tag from '../components/Tag';
import CamThumb from '../components/CamThumb';

const { width } = Dimensions.get('window');

interface Props {
  navigation: NativeStackNavigationProp<RootStackParamList>;
}

function PulsingRing({ delay = 0 }: { delay?: number }) {
  const scaleAnim = useRef(new Animated.Value(0.8)).current;
  const opacityAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    const anim = Animated.loop(
      Animated.parallel([
        Animated.timing(scaleAnim, {
          toValue: 2.4,
          duration: 3000,
          useNativeDriver: true,
        }),
        Animated.timing(opacityAnim, {
          toValue: 0,
          duration: 3000,
          useNativeDriver: true,
        }),
      ]),
      { iterations: -1 }
    );

    const timer = setTimeout(() => anim.start(), delay);
    return () => {
      clearTimeout(timer);
      anim.stop();
    };
  }, [delay, scaleAnim, opacityAnim]);

  return (
    <Animated.View
      style={[
        styles.pulsingRing,
        {
          transform: [{ scale: scaleAnim }],
          opacity: opacityAnim,
        },
      ]}
    />
  );
}

const IncomingAlertScreen: React.FC<Props> = ({ navigation }) => {
  const insets = useSafeAreaInsets();

  return (
    <View style={styles.container}>
      {/* Background */}
      <LinearGradient
        colors={['#050a18', '#0e1638', '#18255c']}
        style={StyleSheet.absoluteFillObject}
      />
      {/* Red glow top center */}
      <View style={styles.redGlow} />

      {/* Pulsing rings */}
      <View style={styles.ringsContainer}>
        <PulsingRing delay={0} />
        <PulsingRing delay={1000} />
        <PulsingRing delay={2000} />
      </View>

      <ScrollView
        contentContainerStyle={[styles.scroll, { paddingTop: insets.top + 16, paddingBottom: insets.bottom + 32 }]}
        showsVerticalScrollIndicator={false}
      >
        {/* Top bar */}
        <View style={styles.topBar}>
          <View style={styles.logoRow}>
            <ApLogo size={22} />
            <Text style={styles.logoText}>Aperture</Text>
          </View>
          <Text style={styles.timestamp}>09:42:18</Text>
        </View>

        {/* Center icon */}
        <View style={styles.iconSection}>
          <View style={styles.alertIcon}>
            <Text style={styles.alertIconText}>!</Text>
          </View>
        </View>

        {/* Tags */}
        <View style={styles.tagsRow}>
          <SeverityTag severity="critical" size="md" />
          <Text style={styles.incomingText}>Incoming alert</Text>
        </View>

        {/* Title */}
        <Text style={styles.title}>Patient on floor — Emergency Triage</Text>

        {/* Description */}
        <Text style={styles.description}>
          Patient detected on floor in the Emergency Triage area. No staff visible in proximity. Immediate medical attention required.
        </Text>

        {/* Camera snapshot */}
        <View style={styles.camContainer}>
          <CamThumb
            label="CAM-10"
            alert
            online
            style={styles.cam}
          />
        </View>

        {/* Action buttons */}
        <View style={styles.actions}>
          <TouchableOpacity style={styles.escalateBtn} onPress={() => navigation.goBack()}>
            <Text style={styles.escalateIcon}>!</Text>
            <Text style={styles.escalateBtnText}>Escalate now</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.ackBtn} onPress={() => navigation.goBack()}>
            <Text style={styles.ackBtnIcon}>✓</Text>
            <Text style={styles.ackBtnText}>Acknowledge</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.viewBtn} onPress={() => navigation.goBack()}>
            <Text style={styles.viewBtnText}>View full alert →</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#050a18',
  },
  redGlow: {
    position: 'absolute',
    top: -100,
    left: width / 2 - 150,
    width: 300,
    height: 300,
    borderRadius: 150,
    backgroundColor: 'rgba(240,62,92,0.25)',
  },
  ringsContainer: {
    position: 'absolute',
    top: 160,
    left: width / 2 - 48,
    width: 96,
    height: 96,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pulsingRing: {
    position: 'absolute',
    width: 96,
    height: 96,
    borderRadius: 48,
    borderWidth: 2,
    borderColor: Colors.red,
  },
  scroll: {
    paddingHorizontal: 24,
    alignItems: 'center',
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    marginBottom: 40,
  },
  logoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flex: 1,
  },
  logoText: {
    color: Colors.text,
    fontFamily: Fonts.Sora600,
    fontSize: 16,
  },
  timestamp: {
    color: Colors.text3,
    fontFamily: Fonts.DMMono400,
    fontSize: 13,
  },
  iconSection: {
    alignItems: 'center',
    marginBottom: 24,
    height: 96 + 80,
    justifyContent: 'flex-end',
  },
  alertIcon: {
    width: 96,
    height: 96,
    borderRadius: 48,
    borderWidth: 2.5,
    borderColor: Colors.red,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: Colors.red,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.6,
    shadowRadius: 20,
    elevation: 10,
    backgroundColor: 'rgba(240,62,92,0.08)',
  },
  alertIconText: {
    color: Colors.redBright,
    fontSize: 44,
    fontFamily: Fonts.Sora700,
    lineHeight: 50,
  },
  tagsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 16,
  },
  incomingText: {
    color: Colors.text3,
    fontFamily: Fonts.DMMono400,
    fontSize: 12,
    letterSpacing: 0.03,
  },
  title: {
    color: Colors.text,
    fontFamily: Fonts.Sora700,
    fontSize: 26,
    textAlign: 'center',
    lineHeight: 34,
    letterSpacing: -0.025,
    marginBottom: 12,
  },
  description: {
    color: Colors.text2,
    fontFamily: Fonts.DMSans400,
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 20,
  },
  camContainer: {
    width: '100%',
    height: 160,
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: 28,
  },
  cam: {
    flex: 1,
  },
  actions: {
    width: '100%',
    gap: 10,
  },
  escalateBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: Colors.red,
    borderRadius: 14,
    paddingVertical: 16,
    shadowColor: Colors.red,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.5,
    shadowRadius: 10,
    elevation: 8,
  },
  escalateIcon: {
    color: '#fff',
    fontFamily: Fonts.Sora700,
    fontSize: 18,
  },
  escalateBtnText: {
    color: '#fff',
    fontFamily: Fonts.Sora700,
    fontSize: 16,
  },
  ackBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    borderWidth: 1.5,
    borderColor: Colors.border2,
    borderRadius: 14,
    paddingVertical: 16,
    backgroundColor: 'rgba(255,255,255,0.05)',
  },
  ackBtnIcon: {
    color: Colors.green,
    fontFamily: Fonts.Sora700,
    fontSize: 18,
  },
  ackBtnText: {
    color: Colors.text,
    fontFamily: Fonts.Sora600,
    fontSize: 16,
  },
  viewBtn: {
    paddingVertical: 12,
    alignItems: 'center',
  },
  viewBtnText: {
    color: Colors.text3,
    fontFamily: Fonts.DMSans500,
    fontSize: 14,
  },
});

export default IncomingAlertScreen;
