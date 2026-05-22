import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Platform,
} from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BlurView } from 'expo-blur';

import { Colors, Fonts } from '../constants/theme';
import {
  RootStackParamList,
  MainTabParamList,
  AlertsStackParamList,
  CamerasStackParamList,
} from './types';

import SignInScreen from '../screens/SignInScreen';
import AlertsScreen from '../screens/AlertsScreen';
import AlertDetailScreen from '../screens/AlertDetailScreen';
import CamerasScreen from '../screens/CamerasScreen';
import CameraLiveScreen from '../screens/CameraLiveScreen';
import SettingsScreen from '../screens/SettingsScreen';
import IncomingAlertScreen from '../screens/IncomingAlertScreen';
import LockScreen from '../screens/LockScreen';

const RootStack = createNativeStackNavigator<RootStackParamList>();
const MainTab = createBottomTabNavigator<MainTabParamList>();
const AlertsStack = createNativeStackNavigator<AlertsStackParamList>();
const CamerasStack = createNativeStackNavigator<CamerasStackParamList>();

function AlertsNavigator() {
  return (
    <AlertsStack.Navigator screenOptions={{ headerShown: false }}>
      <AlertsStack.Screen name="Alerts" component={AlertsScreen} />
      <AlertsStack.Screen name="AlertDetail" component={AlertDetailScreen} />
    </AlertsStack.Navigator>
  );
}

function CamerasNavigator() {
  return (
    <CamerasStack.Navigator screenOptions={{ headerShown: false }}>
      <CamerasStack.Screen name="Cameras" component={CamerasScreen} />
      <CamerasStack.Screen name="CameraLive" component={CameraLiveScreen} />
    </CamerasStack.Navigator>
  );
}

interface TabBarProps {
  state: { index: number; routes: Array<{ key: string; name: string }> };
  navigation: { navigate: (name: string) => void };
  alertCount?: number;
}

function BottomTabBar({ state, navigation, alertCount = 2 }: TabBarProps) {
  const insets = useSafeAreaInsets();

  const tabs = [
    { name: 'AlertsStack', label: 'Alerts', icon: '△' },
    { name: 'CamerasStack', label: 'Cameras', icon: '◉' },
    { name: 'Settings', label: 'Settings', icon: '◎' },
  ];

  const content = (
    <View style={[styles.tabBarInner, { paddingBottom: Math.max(insets.bottom, 8) }]}>
      {tabs.map((tab, index) => {
        const isActive = state.index === index;
        return (
          <TouchableOpacity
            key={tab.name}
            style={styles.tabItem}
            onPress={() => navigation.navigate(tab.name)}
          >
            <View style={styles.tabIconWrap}>
              <Text
                style={[
                  styles.tabIcon,
                  { color: isActive ? Colors.accentBright : Colors.text3 },
                  isActive && styles.tabIconGlow,
                ]}
              >
                {tab.icon}
              </Text>
              {tab.name === 'AlertsStack' && alertCount > 0 && (
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>{alertCount}</Text>
                </View>
              )}
            </View>
            <Text
              style={[
                styles.tabLabel,
                { color: isActive ? Colors.accentBright : Colors.text3 },
              ]}
            >
              {tab.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );

  if (Platform.OS === 'ios') {
    return (
      <View style={styles.tabBar}>
        <BlurView intensity={80} tint="dark" style={StyleSheet.absoluteFillObject} />
        {content}
      </View>
    );
  }

  return (
    <View style={[styles.tabBar, { backgroundColor: 'rgba(10,17,42,0.97)' }]}>
      {content}
    </View>
  );
}

function MainApp() {
  return (
    <MainTab.Navigator
      screenOptions={{ headerShown: false }}
      tabBar={(props) => (
        <BottomTabBar
          state={props.state}
          navigation={props.navigation}
          alertCount={2}
        />
      )}
    >
      <MainTab.Screen name="AlertsStack" component={AlertsNavigator} />
      <MainTab.Screen name="CamerasStack" component={CamerasNavigator} />
      <MainTab.Screen name="Settings" component={SettingsScreen} />
    </MainTab.Navigator>
  );
}

export default function AppNavigation() {
  return (
    <NavigationContainer>
      <RootStack.Navigator
        initialRouteName="SignIn"
        screenOptions={{ headerShown: false }}
      >
        <RootStack.Screen name="SignIn" component={SignInScreen} />
        <RootStack.Screen name="MainApp" component={MainApp} />
        <RootStack.Screen
          name="IncomingAlert"
          component={IncomingAlertScreen}
          options={{ presentation: 'fullScreenModal' }}
        />
        <RootStack.Screen
          name="LockScreenPreview"
          component={LockScreen}
          options={{ presentation: 'fullScreenModal' }}
        />
      </RootStack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  tabBarInner: {
    flexDirection: 'row',
    paddingTop: 10,
    paddingHorizontal: 16,
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    gap: 3,
  },
  tabIconWrap: {
    position: 'relative',
  },
  tabIcon: {
    fontSize: 22,
  },
  tabIconGlow: {
    textShadowColor: Colors.accentBright,
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 8,
  },
  tabLabel: {
    fontFamily: Fonts.Sora500,
    fontSize: 10.5,
    letterSpacing: 0.01,
  },
  badge: {
    position: 'absolute',
    top: -4,
    right: -10,
    backgroundColor: Colors.red,
    borderRadius: 8,
    minWidth: 16,
    height: 16,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 3,
  },
  badgeText: {
    color: '#fff',
    fontSize: 9,
    fontFamily: Fonts.Sora700,
  },
});
