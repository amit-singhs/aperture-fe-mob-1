import React from 'react';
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
import { CAMERAS } from '../data';
import { CamerasStackParamList } from '../navigation/types';
import PhHeader from '../components/PhHeader';
import CamThumb from '../components/CamThumb';
import PulseDot from '../components/PulseDot';

interface Props {
  navigation: NativeStackNavigationProp<CamerasStackParamList, 'Cameras'>;
}

const CamerasScreen: React.FC<Props> = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const onlineCount = CAMERAS.filter((c) => c.online).length;
  const offlineCount = CAMERAS.filter((c) => !c.online).length;
  const alertCam = CAMERAS.find((c) => c.hasAlert);

  return (
    <View style={[styles.container, { paddingBottom: insets.bottom + 56 }]}>
      <PhHeader
        title="Cameras"
        sub={`${onlineCount} online · ${offlineCount} offline`}
        large
        right={
          <TouchableOpacity style={styles.iconBtn}>
            <Text style={styles.iconBtnText}>⌕</Text>
          </TouchableOpacity>
        }
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Alert banner */}
        {alertCam && (
          <TouchableOpacity
            style={styles.alertBanner}
            onPress={() => navigation.navigate('CameraLive', { cameraId: alertCam.id })}
          >
            <PulseDot color={Colors.red} size={8} />
            <Text style={styles.alertBannerText}>
              1 active alert · {alertCam.name}
            </Text>
            <Text style={styles.alertBannerChevron}>›</Text>
          </TouchableOpacity>
        )}

        {/* Camera grid */}
        <View style={styles.grid}>
          {CAMERAS.map((camera) => (
            <TouchableOpacity
              key={camera.id}
              style={[
                styles.cameraCard,
                camera.hasAlert && styles.cameraCardAlert,
              ]}
              onPress={() => navigation.navigate('CameraLive', { cameraId: camera.id })}
              activeOpacity={0.8}
            >
              <View style={styles.camThumbWrap}>
                <CamThumb
                  label={camera.location}
                  alert={camera.hasAlert}
                  online={camera.online}
                  style={styles.camThumb}
                />
              </View>
              <View style={styles.cameraInfo}>
                <Text style={styles.cameraName} numberOfLines={1}>
                  {camera.name}
                </Text>
                <Text style={styles.cameraInterval}>{camera.location}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        <View style={{ height: 16 }} />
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
    fontSize: 18,
  },
  scrollContent: {
    padding: 16,
  },
  alertBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: Colors.red2,
    borderWidth: 1,
    borderColor: 'rgba(240,62,92,0.3)',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    marginBottom: 16,
  },
  alertBannerText: {
    flex: 1,
    color: Colors.redBright,
    fontFamily: Fonts.DMSans500,
    fontSize: 13.5,
  },
  alertBannerChevron: {
    color: Colors.redBright,
    fontSize: 20,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  cameraCard: {
    width: '47.5%',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: 'rgba(255,255,255,0.03)',
    overflow: 'hidden',
  },
  cameraCardAlert: {
    borderColor: 'rgba(240,62,92,0.35)',
  },
  camThumbWrap: {
    aspectRatio: 16 / 10,
  },
  camThumb: {
    flex: 1,
  },
  cameraInfo: {
    padding: 10,
    gap: 3,
  },
  cameraName: {
    color: Colors.text,
    fontFamily: Fonts.Sora600,
    fontSize: 13,
  },
  cameraInterval: {
    color: Colors.text3,
    fontFamily: Fonts.DMMono400,
    fontSize: 10.5,
  },
});

export default CamerasScreen;
