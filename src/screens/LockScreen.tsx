import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Animated,
  Platform,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';
import { Colors, Fonts } from '../constants/theme';
import BrandChip from '../components/BrandChip';
import Tag from '../components/Tag';
import CamThumb from '../components/CamThumb';

const { width } = Dimensions.get('window');

interface Props {
  navigation: NativeStackNavigationProp<RootStackParamList>;
}

const LockScreen: React.FC<Props> = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const card1Anim = useRef(new Animated.Value(0)).current;
  const card1Opacity = useRef(new Animated.Value(0)).current;
  const card2Anim = useRef(new Animated.Value(0)).current;
  const card2Opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.sequence([
      Animated.delay(300),
      Animated.parallel([
        Animated.timing(card1Anim, {
          toValue: 1,
          duration: 500,
          useNativeDriver: true,
        }),
        Animated.timing(card1Opacity, {
          toValue: 1,
          duration: 500,
          useNativeDriver: true,
        }),
      ]),
      Animated.delay(150),
      Animated.parallel([
        Animated.timing(card2Anim, {
          toValue: 1,
          duration: 400,
          useNativeDriver: true,
        }),
        Animated.timing(card2Opacity, {
          toValue: 1,
          duration: 400,
          useNativeDriver: true,
        }),
      ]),
    ]).start();
  }, []);

  const card1TranslateY = card1Anim.interpolate({
    inputRange: [0, 1],
    outputRange: [30, 0],
  });
  const card2TranslateY = card2Anim.interpolate({
    inputRange: [0, 1],
    outputRange: [20, 0],
  });

  const NotificationCard = ({ style }: { style?: object }) => {
    if (Platform.OS === 'ios') {
      return (
        <View style={[styles.notifCard, styles.notifCardCritical, style]}>
          <BlurView intensity={60} tint="dark" style={StyleSheet.absoluteFillObject} />
          <CardContent />
        </View>
      );
    }
    return (
      <View style={[styles.notifCard, styles.notifCardCritical, styles.androidCard, style]}>
        <CardContent />
      </View>
    );
  };

  const CardContent = () => (
    <View style={styles.cardInner}>
      <View style={styles.cardHeader}>
        <BrandChip size={24} />
        <Text style={styles.brandLabel}>APERTURE</Text>
        <Tag label="Critical" color="red" />
        <Text style={styles.timeText}>now</Text>
      </View>
      <Text style={styles.cardTitle}>Patient on floor — Emergency Triage</Text>
      <Text style={styles.cardBody}>
        Patient detected on floor in Emergency Triage area. Immediate response required.
      </Text>
      <View style={styles.camPreview}>
        <CamThumb label="CAM-10" alert online style={styles.camThumb} />
      </View>
      <View style={styles.cardButtons}>
        <TouchableOpacity style={styles.ackBtn}>
          <Text style={styles.ackBtnText}>Acknowledge</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.escalateBtn}>
          <Text style={styles.escalateBtnText}>Escalate</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Background gradient */}
      <LinearGradient
        colors={['#050a18', '#0e1638', '#1a1132']}
        start={{ x: 0.5, y: 0 }}
        end={{ x: 0.3, y: 1 }}
        style={StyleSheet.absoluteFillObject}
      />
      {/* Radial glows */}
      <View style={styles.glowTopRight} />
      <View style={styles.glowBottomLeft} />

      <ScrollView
        contentContainerStyle={[styles.scroll, { paddingTop: insets.top + 20, paddingBottom: insets.bottom + 40 }]}
        showsVerticalScrollIndicator={false}
      >
        {/* Time display */}
        <View style={styles.timeSection}>
          <Text style={styles.dateText}>Tuesday, May 20</Text>
          <Text style={styles.timeDisplay}>9:42</Text>
        </View>

        {/* Notification cards */}
        <View style={styles.notifSection}>
          {/* Critical card */}
          <Animated.View
            style={{
              opacity: card1Opacity,
              transform: [{ translateY: card1TranslateY }],
            }}
          >
            <NotificationCard />
          </Animated.View>

          {/* Medium card */}
          <Animated.View
            style={{
              opacity: card2Opacity,
              transform: [{ translateY: card2TranslateY }],
              marginTop: 10,
            }}
          >
            {Platform.OS === 'ios' ? (
              <View style={[styles.notifCard, styles.notifCard2]}>
                <BlurView intensity={50} tint="dark" style={StyleSheet.absoluteFillObject} />
                <View style={styles.cardInner}>
                  <View style={styles.cardHeader}>
                    <BrandChip size={22} />
                    <Text style={styles.brandLabel}>APERTURE</Text>
                    <Tag label="Medium" color="amber" />
                    <Text style={styles.timeText}>2m ago</Text>
                  </View>
                  <Text style={styles.cardTitle}>Queue overflow — Main Entrance</Text>
                  <Text style={styles.cardBodyShort}>Queue at main entrance exceeds capacity threshold.</Text>
                </View>
              </View>
            ) : (
              <View style={[styles.notifCard, styles.notifCard2, styles.androidCard]}>
                <View style={styles.cardInner}>
                  <View style={styles.cardHeader}>
                    <BrandChip size={22} />
                    <Text style={styles.brandLabel}>APERTURE</Text>
                    <Tag label="Medium" color="amber" />
                    <Text style={styles.timeText}>2m ago</Text>
                  </View>
                  <Text style={styles.cardTitle}>Queue overflow — Main Entrance</Text>
                  <Text style={styles.cardBodyShort}>Queue at main entrance exceeds capacity threshold.</Text>
                </View>
              </View>
            )}
          </Animated.View>

          {/* Ghost cards */}
          <View style={[styles.ghostCard, { opacity: 0.35, marginTop: 10 }]} />
          <View style={[styles.ghostCard, { opacity: 0.15, marginTop: 6, marginHorizontal: 16 }]} />
        </View>
      </ScrollView>

      {/* Bottom controls */}
      <View style={[styles.bottomControls, { paddingBottom: insets.bottom + 16 }]}>
        <TouchableOpacity style={styles.controlBtn}>
          <Text style={styles.controlIcon}>🔦</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.controlBtn}>
          <Text style={styles.controlIcon}>📷</Text>
        </TouchableOpacity>
      </View>

      {/* Close button for modal preview */}
      <TouchableOpacity
        style={[styles.closeBtn, { top: insets.top + 8 }]}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.closeBtnText}>✕</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#050a18',
  },
  glowTopRight: {
    position: 'absolute',
    top: -60,
    right: -60,
    width: 260,
    height: 260,
    borderRadius: 130,
    backgroundColor: 'rgba(232,80,40,0.18)',
  },
  glowBottomLeft: {
    position: 'absolute',
    bottom: -80,
    left: -60,
    width: 280,
    height: 280,
    borderRadius: 140,
    backgroundColor: 'rgba(120,40,200,0.15)',
  },
  scroll: {
    paddingHorizontal: 16,
  },
  timeSection: {
    alignItems: 'center',
    marginBottom: 32,
  },
  dateText: {
    color: 'rgba(255,255,255,0.85)',
    fontSize: 18,
    fontWeight: '500',
    letterSpacing: 0.01,
    marginBottom: 4,
  },
  timeDisplay: {
    color: '#ffffff',
    fontSize: 88,
    fontWeight: '200',
    letterSpacing: -0.04 * 88,
    lineHeight: 100,
  },
  notifSection: {
    gap: 0,
  },
  notifCard: {
    borderRadius: 16,
    overflow: 'hidden',
    borderWidth: 1,
  },
  notifCardCritical: {
    borderColor: 'rgba(240,62,92,0.35)',
  },
  notifCard2: {
    borderColor: Colors.border,
  },
  androidCard: {
    backgroundColor: 'rgba(14,22,56,0.9)',
  },
  cardInner: {
    padding: 14,
    gap: 8,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  brandLabel: {
    color: Colors.text3,
    fontFamily: Fonts.DMMono400,
    fontSize: 10,
    letterSpacing: 0.08,
    flex: 1,
  },
  timeText: {
    color: Colors.text3,
    fontFamily: Fonts.DMMono400,
    fontSize: 10,
  },
  cardTitle: {
    color: Colors.text,
    fontFamily: Fonts.Sora600,
    fontSize: 14,
    lineHeight: 20,
  },
  cardBody: {
    color: Colors.text2,
    fontFamily: Fonts.DMSans400,
    fontSize: 12.5,
    lineHeight: 18,
  },
  cardBodyShort: {
    color: Colors.text2,
    fontFamily: Fonts.DMSans400,
    fontSize: 12.5,
  },
  camPreview: {
    height: 88,
    borderRadius: 8,
    overflow: 'hidden',
  },
  camThumb: {
    height: 88,
  },
  cardButtons: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 4,
  },
  ackBtn: {
    flex: 1,
    backgroundColor: 'rgba(255,255,255,0.10)',
    borderRadius: 8,
    paddingVertical: 9,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  ackBtnText: {
    color: Colors.text,
    fontFamily: Fonts.Sora600,
    fontSize: 13,
  },
  escalateBtn: {
    flex: 1,
    backgroundColor: Colors.red,
    borderRadius: 8,
    paddingVertical: 9,
    alignItems: 'center',
  },
  escalateBtnText: {
    color: '#fff',
    fontFamily: Fonts.Sora600,
    fontSize: 13,
  },
  ghostCard: {
    height: 52,
    borderRadius: 14,
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  bottomControls: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 40,
    paddingTop: 16,
  },
  controlBtn: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: 'rgba(255,255,255,0.15)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  controlIcon: {
    fontSize: 22,
  },
  closeBtn: {
    position: 'absolute',
    right: 16,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(255,255,255,0.15)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeBtnText: {
    color: Colors.text2,
    fontSize: 14,
  },
});

export default LockScreen;
