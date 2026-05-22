import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Animated,
  Platform,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { Colors, Fonts } from '../constants/theme';
import { CAMERAS } from '../data';
import { CamerasStackParamList } from '../navigation/types';
import CamThumb from '../components/CamThumb';
import SeverityTag from '../components/SeverityTag';
import Tag from '../components/Tag';
import PulseDot from '../components/PulseDot';

const { width, height } = Dimensions.get('window');

interface Props {
  navigation: NativeStackNavigationProp<CamerasStackParamList, 'CameraLive'>;
  route: RouteProp<CamerasStackParamList, 'CameraLive'>;
}

const CameraLiveScreen: React.FC<Props> = ({ navigation, route }) => {
  const insets = useSafeAreaInsets();
  const livePulse = useRef(new Animated.Value(1)).current;
  const { cameraId } = route.params;
  const camera = CAMERAS.find((c) => c.id === cameraId) ?? CAMERAS[0];
  const hasAlert = camera.hasAlert;

  useEffect(() => {
    const anim = Animated.loop(
      Animated.sequence([
        Animated.timing(livePulse, { toValue: 0.2, duration: 600, useNativeDriver: true }),
        Animated.timing(livePulse, { toValue: 1, duration: 600, useNativeDriver: true }),
      ])
    );
    anim.start();
    return () => anim.stop();
  }, [livePulse]);

  const GlassButton = ({
    children,
    onPress,
  }: {
    children: React.ReactNode;
    onPress?: () => void;
  }) => {
    if (Platform.OS === 'ios') {
      return (
        <TouchableOpacity style={styles.glassBtn} onPress={onPress}>
          <BlurView intensity={60} tint="dark" style={StyleSheet.absoluteFillObject} />
          {children}
        </TouchableOpacity>
      );
    }
    return (
      <TouchableOpacity
        style={[styles.glassBtn, styles.glassBtnAndroid]}
        onPress={onPress}
      >
        {children}
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      {/* Full-screen camera feed */}
      <CamThumb
        label={camera.location}
        alert={hasAlert}
        online={camera.online}
        big
        recBadge
        style={styles.fullscreenCam}
      />

      {/* Gradient overlays */}
      <LinearGradient
        colors={['rgba(0,0,0,0.75)', 'transparent']}
        style={styles.topGradient}
        pointerEvents="none"
      />
      <LinearGradient
        colors={['transparent', 'rgba(0,0,0,0.85)']}
        style={styles.bottomGradient}
        pointerEvents="none"
      />

      {/* Top bar */}
      <View style={[styles.topBar, { paddingTop: insets.top + 8 }]}>
        <GlassButton onPress={() => navigation.goBack()}>
          <Text style={styles.backArrow}>‹</Text>
        </GlassButton>

        <View style={styles.topBarCenter}>
          <Text style={styles.topBarTitle}>{camera.name}</Text>
          <Text style={styles.topBarSub}>{camera.location} · Block B · 3rd Floor</Text>
        </View>

        <GlassButton>
          <Text style={styles.moreIcon}>⋯</Text>
        </GlassButton>
      </View>

      {/* LIVE badge */}
      <View style={[styles.liveBadgeWrap, { top: insets.top + 56 }]}>
        {Platform.OS === 'ios' ? (
          <View style={styles.livePill}>
            <BlurView intensity={50} tint="dark" style={StyleSheet.absoluteFillObject} />
            <Animated.View style={{ opacity: livePulse }}>
              <PulseDot color={Colors.red} size={7} />
            </Animated.View>
            <Text style={styles.liveText}>LIVE · 1080p · 25fps</Text>
          </View>
        ) : (
          <View style={[styles.livePill, styles.livePillAndroid]}>
            <Animated.View style={{ opacity: livePulse }}>
              <PulseDot color={Colors.red} size={7} />
            </Animated.View>
            <Text style={styles.liveText}>LIVE · 1080p · 25fps</Text>
          </View>
        )}
      </View>

      {/* Bottom overlay card */}
      <View style={[styles.bottomCard, { paddingBottom: insets.bottom + 16 }]}>
        {hasAlert && (
          <View style={styles.alertCard}>
            {Platform.OS === 'ios' ? (
              <BlurView intensity={70} tint="dark" style={StyleSheet.absoluteFillObject} />
            ) : null}
            <View
              style={[
                styles.alertCardInner,
                Platform.OS !== 'ios' && styles.alertCardAndroid,
              ]}
            >
              <View style={styles.alertCardHeader}>
                <SeverityTag severity="critical" />
                <Text style={styles.alertCardMeta}>09:42:18 · 94% conf</Text>
                <Tag label="Active" color="red" />
              </View>
              <Text style={styles.alertCardTitle}>Loitering detected</Text>
              <Text style={styles.alertCardDesc}>
                Person standing near ICU door for 3m 22s without entering.
              </Text>
              <View style={styles.alertCardBtns}>
                <TouchableOpacity style={styles.alertAckBtn}>
                  <Text style={styles.alertAckBtnText}>Acknowledge</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.alertEscBtn}>
                  <Text style={styles.alertEscBtnText}>Escalate</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        )}

        {/* Recent AI observations */}
        <View style={styles.recentSection}>
          <Text style={styles.recentLabel}>RECENT AI OBSERVATIONS</Text>
          <View style={styles.recentItem}>
            <Text style={styles.recentTime}>09:42:18</Text>
            <Text style={styles.recentDesc} numberOfLines={1}>
              Loitering detected near ICU door
            </Text>
            <Text style={styles.recentConf}>94%</Text>
          </View>
          <View style={styles.recentItem}>
            <Text style={styles.recentTime}>09:38:55</Text>
            <Text style={styles.recentDesc} numberOfLines={1}>
              Person passed by — no alert
            </Text>
            <Text style={styles.recentConf}>78%</Text>
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  fullscreenCam: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    borderRadius: 0,
  },
  topGradient: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 140,
  },
  bottomGradient: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 280,
  },
  topBar: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingBottom: 10,
    gap: 12,
  },
  glassBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  glassBtnAndroid: {
    backgroundColor: 'rgba(0,0,0,0.55)',
  },
  backArrow: {
    color: '#fff',
    fontSize: 24,
    marginTop: -2,
  },
  moreIcon: {
    color: '#fff',
    fontSize: 16,
  },
  topBarCenter: {
    flex: 1,
    alignItems: 'center',
  },
  topBarTitle: {
    color: '#fff',
    fontFamily: Fonts.Sora600,
    fontSize: 15,
  },
  topBarSub: {
    color: 'rgba(255,255,255,0.55)',
    fontFamily: Fonts.DMMono400,
    fontSize: 10.5,
    marginTop: 1,
  },
  liveBadgeWrap: {
    position: 'absolute',
    left: 16,
  },
  livePill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.15)',
  },
  livePillAndroid: {
    backgroundColor: 'rgba(0,0,0,0.65)',
  },
  liveText: {
    color: '#fff',
    fontFamily: Fonts.DMMono400,
    fontSize: 10,
    letterSpacing: 0.06,
  },
  bottomCard: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 16,
    gap: 12,
  },
  alertCard: {
    borderRadius: 16,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(240,62,92,0.35)',
  },
  alertCardAndroid: {
    backgroundColor: 'rgba(10,17,42,0.92)',
  },
  alertCardInner: {
    padding: 14,
    gap: 8,
  },
  alertCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  alertCardMeta: {
    flex: 1,
    color: Colors.text3,
    fontFamily: Fonts.DMMono400,
    fontSize: 10,
  },
  alertCardTitle: {
    color: '#fff',
    fontFamily: Fonts.Sora600,
    fontSize: 14.5,
  },
  alertCardDesc: {
    color: 'rgba(255,255,255,0.75)',
    fontFamily: Fonts.DMSans400,
    fontSize: 13,
    lineHeight: 18,
  },
  alertCardBtns: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 4,
  },
  alertAckBtn: {
    flex: 1,
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderRadius: 9,
    paddingVertical: 9,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.15)',
  },
  alertAckBtnText: {
    color: '#fff',
    fontFamily: Fonts.Sora600,
    fontSize: 13,
  },
  alertEscBtn: {
    flex: 1,
    backgroundColor: Colors.red,
    borderRadius: 9,
    paddingVertical: 9,
    alignItems: 'center',
  },
  alertEscBtnText: {
    color: '#fff',
    fontFamily: Fonts.Sora700,
    fontSize: 13,
  },
  recentSection: {
    gap: 8,
    paddingBottom: 4,
  },
  recentLabel: {
    color: 'rgba(255,255,255,0.5)',
    fontFamily: Fonts.DMMono400,
    fontSize: 10,
    letterSpacing: 0.1,
    textTransform: 'uppercase',
  },
  recentItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  recentTime: {
    color: 'rgba(255,255,255,0.45)',
    fontFamily: Fonts.DMMono400,
    fontSize: 10.5,
    width: 60,
  },
  recentDesc: {
    flex: 1,
    color: 'rgba(255,255,255,0.75)',
    fontFamily: Fonts.DMSans400,
    fontSize: 12.5,
  },
  recentConf: {
    color: Colors.text3,
    fontFamily: Fonts.DMMono400,
    fontSize: 10.5,
  },
});

export default CameraLiveScreen;
