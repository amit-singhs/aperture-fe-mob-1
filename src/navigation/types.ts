import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import { CompositeNavigationProp, RouteProp } from '@react-navigation/native';

export type RootStackParamList = {
  SignIn: undefined;
  MainApp: undefined;
  IncomingAlert: undefined;
  LockScreenPreview: undefined;
};

export type MainTabParamList = {
  AlertsStack: undefined;
  CamerasStack: undefined;
  Settings: undefined;
};

export type AlertsStackParamList = {
  Alerts: undefined;
  AlertDetail: { alertId: string };
};

export type CamerasStackParamList = {
  Cameras: undefined;
  CameraLive: { cameraId: string };
};

export type RootStackNavigationProp = NativeStackNavigationProp<RootStackParamList>;

export type AlertDetailRouteProp = RouteProp<AlertsStackParamList, 'AlertDetail'>;
export type CameraLiveRouteProp = RouteProp<CamerasStackParamList, 'CameraLive'>;

export type AlertsScreenNavigationProp = CompositeNavigationProp<
  NativeStackNavigationProp<AlertsStackParamList, 'Alerts'>,
  NativeStackNavigationProp<RootStackParamList>
>;

export type AlertDetailNavigationProp = NativeStackNavigationProp<AlertsStackParamList, 'AlertDetail'>;

export type CamerasScreenNavigationProp = NativeStackNavigationProp<CamerasStackParamList, 'Cameras'>;

export type CameraLiveNavigationProp = NativeStackNavigationProp<CamerasStackParamList, 'CameraLive'>;

export type SettingsScreenNavigationProp = NativeStackNavigationProp<RootStackParamList>;
