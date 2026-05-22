import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors, Fonts } from '../constants/theme';

interface PhHeaderProps {
  title: string;
  sub?: string;
  right?: React.ReactNode;
  back?: boolean;
  large?: boolean;
  onBack?: () => void;
}

const PhHeader: React.FC<PhHeaderProps> = ({
  title,
  sub,
  right,
  back = false,
  large = false,
  onBack,
}) => {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { paddingTop: insets.top + 8 }]}>
      <View style={styles.row}>
        {back && (
          <TouchableOpacity style={styles.backBtn} onPress={onBack}>
            <Text style={styles.backIcon}>‹</Text>
          </TouchableOpacity>
        )}
        <View style={styles.titleArea}>
          <Text style={[styles.title, large ? styles.titleLarge : styles.titleSmall]}>
            {title}
          </Text>
          {sub ? <Text style={styles.sub}>{sub}</Text> : null}
        </View>
        {right ? <View style={styles.rightSlot}>{right}</View> : null}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    paddingBottom: 12,
    backgroundColor: Colors.bgDeep,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  backBtn: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backIcon: {
    color: Colors.text,
    fontSize: 22,
    marginTop: -2,
  },
  titleArea: {
    flex: 1,
  },
  title: {
    color: Colors.text,
    fontFamily: Fonts.Sora700,
    letterSpacing: -0.025,
  },
  titleLarge: {
    fontSize: 26,
  },
  titleSmall: {
    fontSize: 18,
  },
  sub: {
    color: Colors.text3,
    fontFamily: Fonts.DMMono400,
    fontSize: 11,
    marginTop: 1,
  },
  rightSlot: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
});

export default PhHeader;
