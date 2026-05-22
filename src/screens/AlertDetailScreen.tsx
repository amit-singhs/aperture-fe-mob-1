import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Animated,
  Platform,
} from 'react-native';
import { BlurView } from 'expo-blur';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { Colors, Fonts } from '../constants/theme';
import { ALERTS } from '../data';
import { AlertsStackParamList } from '../navigation/types';
import PhHeader from '../components/PhHeader';
import SeverityTag from '../components/SeverityTag';
import Tag from '../components/Tag';
import CamThumb from '../components/CamThumb';
import Card from '../components/Card';
import ApLogo from '../components/ApLogo';
import PulseDot from '../components/PulseDot';

interface Props {
  navigation: NativeStackNavigationProp<AlertsStackParamList, 'AlertDetail'>;
  route: RouteProp<AlertsStackParamList, 'AlertDetail'>;
}

const DetailRow: React.FC<{ label: string; value: string; last?: boolean }> = ({
  label,
  value,
  last,
}) => (
  <View style={[styles.detailRow, !last && styles.detailRowBorder]}>
    <Text style={styles.detailLabel}>{label}</Text>
    <Text style={styles.detailValue}>{value}</Text>
  </View>
);

const ActivityItem: React.FC<{
  dot: string;
  dotColor: string;
  title: string;
  time?: string;
  last?: boolean;
}> = ({ dot, dotColor, title, time, last }) => (
  <View style={styles.activityItem}>
    <View style={styles.activityLeft}>
      <Text style={[styles.activityDot, { color: dotColor }]}>{dot}</Text>
      {!last && <View style={styles.activityLine} />}
    </View>
    <View style={styles.activityContent}>
      <Text style={styles.activityTitle}>{title}</Text>
      {time ? <Text style={styles.activityTime}>{time}</Text> : null}
    </View>
  </View>
);

const AlertDetailScreen: React.FC<Props> = ({ navigation, route }) => {
  const insets = useSafeAreaInsets();
  const liveOpacity = useRef(new Animated.Value(1)).current;
  const { alertId } = route.params;
  const alert = ALERTS.find((a) => a.id === alertId) ?? ALERTS[0];

  useEffect(() => {
    const anim = Animated.loop(
      Animated.sequence([
        Animated.timing(liveOpacity, { toValue: 0.3, duration: 600, useNativeDriver: true }),
        Animated.timing(liveOpacity, { toValue: 1, duration: 600, useNativeDriver: true }),
      ])
    );
    anim.start();
    return () => anim.stop();
  }, [liveOpacity]);

  return (
    <View style={[styles.container, { paddingBottom: insets.bottom + 56 }]}>
      <PhHeader
        title="Alert"
        back
        onBack={() => navigation.goBack()}
        right={
          <>
            <TouchableOpacity style={styles.iconBtn}>
              <Text style={styles.iconBtnText}>↗</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.iconBtn}>
              <Text style={styles.iconBtnText}>⋯</Text>
            </TouchableOpacity>
          </>
        }
      />

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Camera thumbnail (big) */}
        <View style={styles.camSection}>
          <View style={styles.camWrap}>
            <CamThumb
              label={alert.cameraId}
              alert={alert.severity === 'critical'}
              online
              big
              recBadge
              style={styles.cam}
            />
            {/* LIVE badge overlay */}
            <View style={styles.liveBadgeWrap}>
              {Platform.OS === 'ios' ? (
                <View style={styles.liveBadge}>
                  <BlurView intensity={40} tint="dark" style={StyleSheet.absoluteFillObject} />
                  <Animated.View style={{ opacity: liveOpacity }}>
                    <PulseDot color={Colors.red} size={7} />
                  </Animated.View>
                  <Text style={styles.liveText}>LIVE</Text>
                </View>
              ) : (
                <View style={[styles.liveBadge, styles.liveBadgeAndroid]}>
                  <Animated.View style={{ opacity: liveOpacity }}>
                    <PulseDot color={Colors.red} size={7} />
                  </Animated.View>
                  <Text style={styles.liveText}>LIVE</Text>
                </View>
              )}
            </View>
          </View>
        </View>

        <View style={styles.content}>
          {/* Tags */}
          <View style={styles.tagsRow}>
            <SeverityTag severity={alert.severity} size="md" />
            <Tag label="New" color="red" size="md" />
          </View>

          {/* Title */}
          <Text style={styles.title}>{alert.eventName}</Text>

          {/* Camera info */}
          <Text style={styles.camInfo}>
            {alert.cameraName} · {alert.cameraId} · {alert.time}
          </Text>

          {/* AI Observation card */}
          <View style={styles.aiCard}>
            <View style={styles.aiCardHeader}>
              <ApLogo size={18} />
              <Text style={styles.aiCardHeaderText}>
                AI Observation · {alert.confidence}% confidence
              </Text>
            </View>
            <Text style={styles.aiQuote}>
              "{alert.summary}"
            </Text>
          </View>

          {/* Action buttons */}
          <View style={styles.actionGrid}>
            <TouchableOpacity style={styles.ackBtn}>
              <Text style={styles.ackBtnText}>✓ Acknowledge</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.escalateBtn}>
              <Text style={styles.escalateBtnText}>! Escalate</Text>
            </TouchableOpacity>
          </View>
          <TouchableOpacity style={styles.dismissBtn}>
            <Text style={styles.dismissBtnText}>Dismiss alert</Text>
          </TouchableOpacity>

          {/* Details card */}
          <Text style={styles.sectionTitle}>Details</Text>
          <Card padding={0}>
            <DetailRow label="Camera" value={alert.cameraId} />
            <DetailRow label="Location" value={alert.location} />
            <DetailRow label="Triggered by" value="Motion analysis" />
            <DetailRow label="Detected at" value="09:42:18" />
            <DetailRow label="Latency" value="1.2s" />
            <DetailRow label="Confidence" value={`${alert.confidence}%`} last />
          </Card>

          {/* Activity timeline */}
          <Text style={styles.sectionTitle}>Activity</Text>
          <View style={styles.timeline}>
            <ActivityItem
              dot="◉"
              dotColor={Colors.accent}
              title="Alert raised by Aperture AI"
              time="09:42:18"
            />
            <ActivityItem
              dot="✓"
              dotColor={Colors.green}
              title="Push sent to 2 devices"
              time="09:42:19"
            />
            <ActivityItem
              dot="✓"
              dotColor={Colors.green}
              title="Email to alex@acme.com"
              time="09:42:20"
            />
            <ActivityItem
              dot="○"
              dotColor={Colors.text3}
              title="Awaiting acknowledgement"
              last
            />
          </View>

          <View style={{ height: 20 }} />
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.bgDeeper,
  },
  iconBtn: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconBtnText: {
    color: Colors.text2,
    fontSize: 16,
  },
  camSection: {
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  camWrap: {
    position: 'relative',
    borderRadius: 12,
    overflow: 'hidden',
    aspectRatio: 4 / 3,
  },
  cam: {
    flex: 1,
  },
  liveBadgeWrap: {
    position: 'absolute',
    top: 10,
    right: 10,
  },
  liveBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 999,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.15)',
  },
  liveBadgeAndroid: {
    backgroundColor: 'rgba(0,0,0,0.6)',
  },
  liveText: {
    color: Colors.text,
    fontFamily: Fonts.DMMono400,
    fontSize: 10,
    letterSpacing: 0.08,
  },
  content: {
    padding: 16,
    gap: 12,
  },
  tagsRow: {
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
  },
  title: {
    color: Colors.text,
    fontFamily: Fonts.Sora700,
    fontSize: 24,
    lineHeight: 32,
    letterSpacing: -0.02,
  },
  camInfo: {
    color: Colors.text3,
    fontFamily: Fonts.DMMono400,
    fontSize: 12,
  },
  aiCard: {
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(232,112,63,0.3)',
    backgroundColor: 'rgba(232,112,63,0.06)',
    padding: 14,
    gap: 10,
  },
  aiCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  aiCardHeaderText: {
    color: Colors.accent,
    fontFamily: Fonts.DMMono400,
    fontSize: 11,
    letterSpacing: 0.03,
  },
  aiQuote: {
    color: Colors.text2,
    fontFamily: Fonts.DMSans400,
    fontSize: 13.5,
    lineHeight: 20,
    fontStyle: 'italic',
  },
  actionGrid: {
    flexDirection: 'row',
    gap: 10,
  },
  ackBtn: {
    flex: 1,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: Colors.border2,
    paddingVertical: 13,
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.05)',
  },
  ackBtnText: {
    color: Colors.text,
    fontFamily: Fonts.Sora600,
    fontSize: 14,
  },
  escalateBtn: {
    flex: 1,
    borderRadius: 12,
    backgroundColor: Colors.red,
    paddingVertical: 13,
    alignItems: 'center',
    shadowColor: Colors.red,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 5,
  },
  escalateBtnText: {
    color: '#fff',
    fontFamily: Fonts.Sora700,
    fontSize: 14,
  },
  dismissBtn: {
    paddingVertical: 10,
    alignItems: 'center',
  },
  dismissBtnText: {
    color: Colors.text3,
    fontFamily: Fonts.DMSans500,
    fontSize: 14,
  },
  sectionTitle: {
    color: Colors.text,
    fontFamily: Fonts.Sora600,
    fontSize: 15,
    marginTop: 8,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  detailRowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  detailLabel: {
    color: Colors.text2,
    fontFamily: Fonts.DMSans400,
    fontSize: 13.5,
  },
  detailValue: {
    color: Colors.text,
    fontFamily: Fonts.DMSans500,
    fontSize: 13.5,
  },
  timeline: {
    gap: 0,
  },
  activityItem: {
    flexDirection: 'row',
    gap: 12,
    minHeight: 44,
  },
  activityLeft: {
    width: 20,
    alignItems: 'center',
  },
  activityDot: {
    fontSize: 16,
    lineHeight: 22,
  },
  activityLine: {
    flex: 1,
    width: 1.5,
    backgroundColor: Colors.border,
    marginTop: 2,
    marginBottom: 0,
  },
  activityContent: {
    flex: 1,
    paddingBottom: 16,
  },
  activityTitle: {
    color: Colors.text2,
    fontFamily: Fonts.DMSans400,
    fontSize: 13.5,
    lineHeight: 20,
  },
  activityTime: {
    color: Colors.text3,
    fontFamily: Fonts.DMMono400,
    fontSize: 11,
    marginTop: 2,
  },
});

export default AlertDetailScreen;
