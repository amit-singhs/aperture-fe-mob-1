import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Animated,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';
import { Colors, Fonts } from '../constants/theme';
import ApLogo from '../components/ApLogo';

interface Props {
  navigation: NativeStackNavigationProp<RootStackParamList>;
}

const SignInScreen: React.FC<Props> = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const rippleScale = useRef(new Animated.Value(1)).current;
  const rippleOpacity = useRef(new Animated.Value(0.4)).current;
  const [showPassword, setShowPassword] = useState(false);
  const [pairCode, setPairCode] = useState('');

  useEffect(() => {
    const pulse = Animated.loop(
      Animated.parallel([
        Animated.sequence([
          Animated.timing(rippleScale, {
            toValue: 1.6,
            duration: 1800,
            useNativeDriver: true,
          }),
          Animated.timing(rippleScale, {
            toValue: 1,
            duration: 1800,
            useNativeDriver: true,
          }),
        ]),
        Animated.sequence([
          Animated.timing(rippleOpacity, {
            toValue: 0,
            duration: 1800,
            useNativeDriver: true,
          }),
          Animated.timing(rippleOpacity, {
            toValue: 0.4,
            duration: 1800,
            useNativeDriver: true,
          }),
        ]),
      ])
    );
    pulse.start();
    return () => pulse.stop();
  }, [rippleScale, rippleOpacity]);

  return (
    <LinearGradient
      colors={[Colors.bgDeeper, Colors.bgDeep, Colors.bg]}
      style={styles.grad}
    >
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView
          contentContainerStyle={[
            styles.scroll,
            { paddingTop: insets.top + 32, paddingBottom: insets.bottom + 32 },
          ]}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {/* Logo area */}
          <View style={styles.logoSection}>
            <View style={styles.logoWrap}>
              {/* Ripple */}
              <Animated.View
                style={[
                  styles.ripple,
                  {
                    transform: [{ scale: rippleScale }],
                    opacity: rippleOpacity,
                  },
                ]}
              />
              {/* Logo circle */}
              <View style={styles.logoBg}>
                <ApLogo size={40} glowing />
              </View>
            </View>
            <Text style={styles.appTitle}>Aperture</Text>
            <Text style={styles.appSubtitle}>AI CCTV Monitoring · Mobile</Text>
          </View>

          {/* Form */}
          <View style={styles.form}>
            {/* Email */}
            <Text style={styles.fieldLabel}>EMAIL</Text>
            <View style={styles.inputWrap}>
              <TextInput
                style={styles.input}
                defaultValue="alex@acme.com"
                keyboardType="email-address"
                autoCapitalize="none"
                placeholderTextColor={Colors.text3}
              />
            </View>

            {/* Password */}
            <Text style={[styles.fieldLabel, { marginTop: 14 }]}>PASSWORD</Text>
            <View style={styles.inputWrap}>
              <TextInput
                style={[styles.input, { flex: 1 }]}
                defaultValue="••••••••••"
                secureTextEntry={!showPassword}
                placeholderTextColor={Colors.text3}
              />
              <TouchableOpacity
                style={styles.eyeBtn}
                onPress={() => setShowPassword(!showPassword)}
              >
                <Text style={styles.eyeIcon}>{showPassword ? '👁' : '👁‍🗨'}</Text>
              </TouchableOpacity>
            </View>

            {/* Sign in button */}
            <TouchableOpacity
              style={styles.signInBtn}
              onPress={() => navigation.replace('MainApp')}
            >
              <Text style={styles.signInBtnText}>Sign in</Text>
            </TouchableOpacity>

            {/* Forgot password */}
            <TouchableOpacity style={styles.forgotWrap}>
              <Text style={styles.forgotText}>Forgot password?</Text>
            </TouchableOpacity>

            {/* OR separator */}
            <View style={styles.orRow}>
              <View style={styles.orLine} />
              <Text style={styles.orText}>or</Text>
              <View style={styles.orLine} />
            </View>

            {/* Pair with code card */}
            <View style={styles.pairCard}>
              <View style={styles.pairHeader}>
                <View style={styles.pairIconWrap}>
                  <Text style={styles.pairIcon}>◎</Text>
                </View>
                <View style={styles.pairTitleWrap}>
                  <Text style={styles.pairTitle}>Pair with web account</Text>
                  <Text style={styles.pairDesc}>
                    Enter the 8-character code from your Aperture web dashboard
                  </Text>
                </View>
              </View>
              <TextInput
                style={styles.codeInput}
                placeholder="____  –  ____"
                placeholderTextColor={Colors.text3}
                value={pairCode}
                onChangeText={setPairCode}
                maxLength={9}
                autoCapitalize="characters"
              />
            </View>
          </View>

          {/* Version */}
          <Text style={styles.versionText}>v2.4.1 · Encrypted · End-to-end</Text>
        </ScrollView>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  grad: {
    flex: 1,
  },
  scroll: {
    paddingHorizontal: 24,
    alignItems: 'center',
  },
  logoSection: {
    alignItems: 'center',
    marginBottom: 36,
  },
  logoWrap: {
    width: 76,
    height: 76,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  ripple: {
    position: 'absolute',
    width: 76,
    height: 76,
    borderRadius: 38,
    borderWidth: 2,
    borderColor: Colors.accent,
  },
  logoBg: {
    width: 76,
    height: 76,
    borderRadius: 38,
    borderWidth: 2,
    borderColor: Colors.accent,
    backgroundColor: 'rgba(232,112,63,0.08)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  appTitle: {
    color: Colors.text,
    fontFamily: Fonts.Sora700,
    fontSize: 32,
    letterSpacing: -0.025,
    marginBottom: 4,
  },
  appSubtitle: {
    color: Colors.text2,
    fontFamily: Fonts.DMSans400,
    fontSize: 13,
  },
  form: {
    width: '100%',
  },
  fieldLabel: {
    color: Colors.text3,
    fontFamily: Fonts.DMMono400,
    fontSize: 10,
    letterSpacing: 0.1,
    marginBottom: 6,
    textTransform: 'uppercase',
  },
  inputWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface3,
    borderWidth: 1,
    borderColor: Colors.border2,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  input: {
    color: Colors.text,
    fontFamily: Fonts.DMSans400,
    fontSize: 15,
    flex: 1,
  },
  eyeBtn: {
    padding: 4,
  },
  eyeIcon: {
    fontSize: 16,
  },
  signInBtn: {
    backgroundColor: Colors.accent,
    borderRadius: 12,
    paddingVertical: 15,
    alignItems: 'center',
    marginTop: 20,
    shadowColor: Colors.accent,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 10,
    elevation: 6,
  },
  signInBtnText: {
    color: '#fff',
    fontFamily: Fonts.Sora700,
    fontSize: 16,
  },
  forgotWrap: {
    alignItems: 'center',
    marginTop: 12,
    marginBottom: 8,
  },
  forgotText: {
    color: Colors.accent,
    fontFamily: Fonts.DMSans500,
    fontSize: 14,
  },
  orRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 16,
    gap: 10,
  },
  orLine: {
    flex: 1,
    height: 1,
    backgroundColor: Colors.border,
  },
  orText: {
    color: Colors.text3,
    fontFamily: Fonts.DMSans400,
    fontSize: 13,
  },
  pairCard: {
    backgroundColor: 'rgba(0,189,190,0.06)',
    borderWidth: 1,
    borderColor: 'rgba(0,189,190,0.25)',
    borderRadius: 14,
    padding: 16,
    gap: 14,
  },
  pairHeader: {
    flexDirection: 'row',
    gap: 12,
    alignItems: 'flex-start',
  },
  pairIconWrap: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: 'rgba(0,189,190,0.12)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  pairIcon: {
    color: Colors.teal,
    fontSize: 18,
  },
  pairTitleWrap: {
    flex: 1,
  },
  pairTitle: {
    color: Colors.text,
    fontFamily: Fonts.Sora600,
    fontSize: 14,
    marginBottom: 4,
  },
  pairDesc: {
    color: Colors.text2,
    fontFamily: Fonts.DMSans400,
    fontSize: 12,
    lineHeight: 18,
  },
  codeInput: {
    color: Colors.text,
    fontFamily: Fonts.DMMono400,
    fontSize: 18,
    letterSpacing: 0.3,
    borderWidth: 1.5,
    borderColor: Colors.border2,
    borderStyle: 'dashed',
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 14,
    textAlign: 'center',
  },
  versionText: {
    color: Colors.text3,
    fontFamily: Fonts.DMMono400,
    fontSize: 12,
    marginTop: 28,
    textAlign: 'center',
  },
});

export default SignInScreen;
