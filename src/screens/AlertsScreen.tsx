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
import { ALERTS, Alert, AlertSeverity, AlertStatus } from '../data';
import PhHeader from '../components/PhHeader';
import SeverityTag from '../components/SeverityTag';
import Tag from '../components/Tag';
import SectionLabel from '../components/SectionLabel';
import { AlertsStackParamList } from '../navigation/types';

interface Props {
  navigation: NativeStackNavigationProp<AlertsStackParamList, 'Alerts'>;
}

const FILTERS = [
  { id: 'all', label: 'All 7' },
  { id: 'critical', label: 'Critical 3' },
  { id: 'high', label: 'High 2' },
  { id: 'new', label: 'New 2' },
  { id: 'acked', label: 'Acked 2' },
];

function severityBarColor(severity: AlertSeverity): string {
  switch (severity) {
    case 'critical': return Colors.red;
    case 'high': return Colors.redBright;
    case 'medium': return Colors.amber;
    case 'low': return Colors.blue;
  }
}

function statusTag(status: AlertStatus) {
  switch (status) {
    case 'new': return <Tag label="NEW" color="accent" />;
    case 'acknowledged': return <Tag label="Acked" color="amber" />;
    case 'escalated': return <Tag label="Escalated" color="red" />;
    case 'dismissed': return <Tag label="Dismissed" color="muted" />;
  }
}

const AlertRow: React.FC<{
  alert: Alert;
  onPress: () => void;
}> = ({ alert, onPress }) => {
  const barColor = severityBarColor(alert.severity);
  const isCritical = alert.severity === 'critical';

  return (
    <TouchableOpacity style={styles.alertRow} onPress={onPress} activeOpacity={0.7}>
      {/* Severity bar */}
      <View
        style={[
          styles.severityBar,
          {
            backgroundColor: barColor,
            shadowColor: isCritical ? barColor : 'transparent',
            shadowOffset: { width: 0, height: 0 },
            shadowOpacity: isCritical ? 0.8 : 0,
            shadowRadius: 4,
            elevation: isCritical ? 4 : 0,
          },
        ]}
      />

      {/* Content */}
      <View style={styles.alertContent}>
        <View style={styles.alertTagRow}>
          <SeverityTag severity={alert.severity} />
          {statusTag(alert.status)}
        </View>
        <Text style={styles.alertEventName}>{alert.eventName}</Text>
        <Text style={styles.alertSummary} numberOfLines={2}>{alert.summary}</Text>
        <Text style={styles.alertFooter}>
          {alert.cameraName} · {alert.time} · {alert.confidence}% conf
        </Text>
      </View>

      {/* Chevron */}
      <Text style={styles.chevron}>›</Text>
    </TouchableOpacity>
  );
};

const AlertsScreen: React.FC<Props> = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const [activeFilter, setActiveFilter] = useState('all');

  const todayAlerts = ALERTS.filter((a) => a.group === 'today');
  const earlierAlerts = ALERTS.filter((a) => a.group === 'earlier');

  return (
    <View style={[styles.container, { paddingBottom: insets.bottom + 56 }]}>
      <PhHeader
        title="Alerts"
        sub="2 new · 7 total today"
        large
        right={
          <TouchableOpacity style={styles.iconBtn}>
            <Text style={styles.iconBtnText}>⚙</Text>
          </TouchableOpacity>
        }
      />

      {/* Filter chips */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.filterRow}
        style={styles.filterScroll}
      >
        {FILTERS.map((f) => {
          const isActive = f.id === activeFilter;
          return (
            <TouchableOpacity
              key={f.id}
              style={[styles.filterChip, isActive && styles.filterChipActive]}
              onPress={() => setActiveFilter(f.id)}
            >
              <Text
                style={[styles.filterChipText, isActive && styles.filterChipTextActive]}
              >
                {f.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        style={styles.listScroll}
      >
        {/* Today section */}
        <View style={styles.sectionHeader}>
          <SectionLabel>{`TODAY · ${todayAlerts.length}`}</SectionLabel>
        </View>
        <View style={styles.alertCard}>
          {todayAlerts.map((alert, i) => (
            <React.Fragment key={alert.id}>
              {i > 0 && <View style={styles.divider} />}
              <AlertRow
                alert={alert}
                onPress={() => navigation.navigate('AlertDetail', { alertId: alert.id })}
              />
            </React.Fragment>
          ))}
        </View>

        {/* Earlier section */}
        <View style={[styles.sectionHeader, { marginTop: 24 }]}>
          <SectionLabel>{`EARLIER · ${earlierAlerts.length}`}</SectionLabel>
        </View>
        <View style={styles.alertCard}>
          {earlierAlerts.map((alert, i) => (
            <React.Fragment key={alert.id}>
              {i > 0 && <View style={styles.divider} />}
              <AlertRow
                alert={alert}
                onPress={() => navigation.navigate('AlertDetail', { alertId: alert.id })}
              />
            </React.Fragment>
          ))}
        </View>

        <View style={{ height: 24 }} />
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
  filterScroll: {
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
    flexShrink: 0,
    flexGrow: 0,
  },
  filterRow: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 8,
    alignItems: 'center',
  },
  filterChip: {
    borderRadius: 999,
    borderWidth: 1,
    borderColor: Colors.border,
    paddingHorizontal: 13,
    paddingVertical: 7,
    backgroundColor: Colors.surface,
  },
  filterChipActive: {
    borderColor: Colors.accent,
    backgroundColor: Colors.accentBg,
  },
  filterChipText: {
    color: Colors.text3,
    fontFamily: Fonts.DMSans500,
    fontSize: 13,
    lineHeight: 18,
  },
  filterChipTextActive: {
    color: Colors.accentBright,
  },
  listScroll: {
    flex: 1,
  },
  listContent: {
    paddingHorizontal: 16,
    paddingTop: 20,
  },
  sectionHeader: {
    marginBottom: 8,
    paddingHorizontal: 4,
  },
  alertCard: {
    borderRadius: 14,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: 'rgba(255,255,255,0.03)',
    overflow: 'hidden',
  },
  alertRow: {
    flexDirection: 'row',
    alignItems: 'stretch',
    paddingVertical: 14,
    paddingRight: 14,
  },
  severityBar: {
    width: 3,
    marginRight: 12,
    borderRadius: 2,
  },
  alertContent: {
    flex: 1,
    gap: 4,
  },
  alertTagRow: {
    flexDirection: 'row',
    gap: 6,
    alignItems: 'center',
  },
  alertEventName: {
    color: Colors.text,
    fontFamily: Fonts.Sora600,
    fontSize: 14.5,
    lineHeight: 20,
  },
  alertSummary: {
    color: Colors.text2,
    fontFamily: Fonts.DMSans400,
    fontSize: 12.5,
    lineHeight: 18,
  },
  alertFooter: {
    color: Colors.text3,
    fontFamily: Fonts.DMMono400,
    fontSize: 11,
    marginTop: 2,
  },
  chevron: {
    color: Colors.text3,
    fontSize: 22,
    alignSelf: 'center',
    marginLeft: 6,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.border,
    marginLeft: 15,
  },
});

export default AlertsScreen;
