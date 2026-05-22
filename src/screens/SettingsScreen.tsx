import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Colors, Fonts } from '../constants/theme';
import { RootStackParamList } from '../navigation/types';
import PhHeader from '../components/PhHeader';
import Card from '../components/Card';
import SectionLabel from '../components/SectionLabel';
import ApToggle from '../components/ApToggle';
import Tag from '../components/Tag';

interface Props {
  navigation: NativeStackNavigationProp<RootStackParamList>;
}

interface ToggleRowProps {
  icon: string;
  iconColor: string;
  label: string;
  hint?: string;
  value: boolean;
  onValueChange: (v: boolean) => void;
  last?: boolean;
}

const ToggleRow: React.FC<ToggleRowProps> = ({
  icon,
  iconColor,
  label,
  hint,
  value,
  onValueChange,
  last,
}) => (
  <View style={[styles.settingRow, !last && styles.settingRowBorder]}>
    <View style={[styles.rowIconWrap, { backgroundColor: `${iconColor}22` }]}>
      <Text style={[styles.rowIcon, { color: iconColor }]}>{icon}</Text>
    </View>
    <View style={styles.rowContent}>
      <Text style={styles.rowLabel}>{label}</Text>
      {hint ? <Text style={styles.rowHint}>{hint}</Text> : null}
    </View>
    <ApToggle value={value} onValueChange={onValueChange} />
  </View>
);

interface LinkRowProps {
  icon?: string;
  iconColor?: string;
  label: string;
  rightText?: string;
  rightColor?: string;
  onPress?: () => void;
  last?: boolean;
}

const LinkRow: React.FC<LinkRowProps> = ({
  icon,
  iconColor,
  label,
  rightText,
  rightColor,
  onPress,
  last,
}) => (
  <TouchableOpacity
    style={[styles.settingRow, !last && styles.settingRowBorder]}
    onPress={onPress}
    activeOpacity={0.7}
  >
    {icon && iconColor && (
      <View style={[styles.rowIconWrap, { backgroundColor: `${iconColor}22` }]}>
        <Text style={[styles.rowIcon, { color: iconColor }]}>{icon}</Text>
      </View>
    )}
    <View style={styles.rowContent}>
      <Text style={styles.rowLabel}>{label}</Text>
    </View>
    {rightText ? (
      <Text style={[styles.rowRight, { color: rightColor ?? Colors.text2 }]}>
        {rightText}
      </Text>
    ) : null}
    <Text style={styles.rowChevron}>›</Text>
  </TouchableOpacity>
);

const SettingsScreen: React.FC<Props> = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const [criticalOn, setCriticalOn] = useState(true);
  const [highOn, setHighOn] = useState(true);
  const [mediumOn, setMediumOn] = useState(true);
  const [lowOn, setLowOn] = useState(false);
  const [quietHoursOn, setQuietHoursOn] = useState(true);
  const [vibrationOn, setVibrationOn] = useState(true);

  return (
    <View style={[styles.container, { paddingBottom: insets.bottom + 56 }]}>
      <PhHeader title="Settings" large />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Account card */}
        <Card style={styles.accountCard} padding={0}>
          <TouchableOpacity style={styles.accountRow} activeOpacity={0.7}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>A</Text>
            </View>
            <View style={styles.accountInfo}>
              <Text style={styles.accountName}>Alex Chen</Text>
              <Text style={styles.accountEmail}>alex@acme.com</Text>
              <View style={styles.accountTags}>
                <Tag label="Pro Plan" color="accent" />
                <Text style={styles.accountOrg}>Acme Healthcare</Text>
              </View>
            </View>
            <Text style={styles.chevron}>›</Text>
          </TouchableOpacity>
        </Card>

        {/* Push notifications */}
        <View style={styles.section}>
          <SectionLabel>PUSH NOTIFICATIONS</SectionLabel>
        </View>
        <Card padding={0}>
          <ToggleRow
            icon="!"
            iconColor={Colors.red}
            label="Critical alerts"
            hint="Override silent mode & quiet hours"
            value={criticalOn}
            onValueChange={setCriticalOn}
          />
          <ToggleRow
            icon="△"
            iconColor={Colors.red}
            label="High severity"
            hint="Push immediately"
            value={highOn}
            onValueChange={setHighOn}
          />
          <ToggleRow
            icon="◐"
            iconColor={Colors.amber}
            label="Medium severity"
            hint="Push during active hours"
            value={mediumOn}
            onValueChange={setMediumOn}
          />
          <ToggleRow
            icon="○"
            iconColor={Colors.blue}
            label="Low severity"
            hint="Daily digest only"
            value={lowOn}
            onValueChange={setLowOn}
            last
          />
        </Card>

        {/* Quiet hours */}
        <View style={styles.section}>
          <SectionLabel>QUIET HOURS</SectionLabel>
        </View>
        <Card padding={0}>
          <ToggleRow
            icon="◑"
            iconColor={Colors.blue}
            label="Enable quiet hours"
            hint="Suppress non-critical notifications"
            value={quietHoursOn}
            onValueChange={setQuietHoursOn}
          />
          <LinkRow
            label="From — To"
            rightText="10:00 PM – 7:00 AM"
            rightColor={Colors.accent}
            last
          />
        </Card>

        {/* Sound & haptics */}
        <View style={styles.section}>
          <SectionLabel>SOUND & HAPTICS</SectionLabel>
        </View>
        <Card padding={0}>
          <LinkRow
            label="Critical alert sound"
            rightText="Aperture Sentry"
            rightColor={Colors.text2}
          />
          <ToggleRow
            icon="〜"
            iconColor={Colors.text2}
            label="Vibration"
            value={vibrationOn}
            onValueChange={setVibrationOn}
            last
          />
        </Card>

        {/* This device */}
        <View style={styles.section}>
          <SectionLabel>THIS DEVICE</SectionLabel>
        </View>
        <Card padding={0}>
          <LinkRow label="Device name" rightText="Alex's iPhone 15" />
          <LinkRow
            label="Send test notification"
            rightText="›"
            rightColor={Colors.accent}
          />
          <LinkRow label="Sign out" rightText="›" rightColor={Colors.text3} last />
        </Card>

        {/* Preview buttons */}
        <View style={styles.previewSection}>
          <TouchableOpacity
            style={styles.previewBtn}
            onPress={() => navigation.navigate('IncomingAlert')}
          >
            <Text style={styles.previewBtnText}>Preview Incoming Alert</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.previewBtn}
            onPress={() => navigation.navigate('LockScreenPreview')}
          >
            <Text style={styles.previewBtnText}>Preview Lock Screen</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.versionText}>Aperture Mobile v2.4.1</Text>
        <View style={{ height: 20 }} />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.bgDeeper,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  section: {
    marginTop: 22,
    marginBottom: 8,
    paddingHorizontal: 4,
  },
  accountCard: {
    marginBottom: 4,
  },
  accountRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    gap: 12,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.accentBg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: Colors.accentBright,
    fontFamily: Fonts.Sora700,
    fontSize: 18,
  },
  accountInfo: {
    flex: 1,
    gap: 3,
  },
  accountName: {
    color: Colors.text,
    fontFamily: Fonts.Sora600,
    fontSize: 15,
  },
  accountEmail: {
    color: Colors.text3,
    fontFamily: Fonts.DMMono400,
    fontSize: 11.5,
  },
  accountTags: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 2,
  },
  accountOrg: {
    color: Colors.text2,
    fontFamily: Fonts.DMSans400,
    fontSize: 12.5,
  },
  chevron: {
    color: Colors.text3,
    fontSize: 22,
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 12,
    gap: 12,
  },
  settingRowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  rowIconWrap: {
    width: 32,
    height: 32,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rowIcon: {
    fontSize: 15,
  },
  rowContent: {
    flex: 1,
  },
  rowLabel: {
    color: Colors.text,
    fontFamily: Fonts.DMSans500,
    fontSize: 14.5,
  },
  rowHint: {
    color: Colors.text3,
    fontFamily: Fonts.DMSans400,
    fontSize: 12,
    marginTop: 1,
  },
  rowRight: {
    fontFamily: Fonts.DMMono400,
    fontSize: 12,
    marginRight: 2,
  },
  rowChevron: {
    color: Colors.text3,
    fontSize: 20,
  },
  previewSection: {
    marginTop: 28,
    gap: 10,
  },
  previewBtn: {
    borderWidth: 1,
    borderColor: Colors.border2,
    borderRadius: 12,
    paddingVertical: 11,
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.04)',
  },
  previewBtnText: {
    color: Colors.text2,
    fontFamily: Fonts.Sora500,
    fontSize: 13.5,
  },
  versionText: {
    color: Colors.text3,
    fontFamily: Fonts.DMMono400,
    fontSize: 12,
    textAlign: 'center',
    marginTop: 28,
  },
});

export default SettingsScreen;
