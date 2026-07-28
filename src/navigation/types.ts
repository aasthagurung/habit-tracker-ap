import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { CompositeScreenProps } from '@react-navigation/native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

// One combined list of every screen name in the whole app —
// both root-stack screens and tab screens together.
export type AllScreens = {
  Welcome: undefined;
  Login: undefined;
  Signup: undefined;
  ProfileSetup: { isEditing?: boolean } | undefined;
  MainTabs: undefined;
};

export type MainTabParamList = {
  Dashboard: undefined;
  Add: undefined;
  Stats: undefined;
  Profile: undefined;
  Settings: undefined;
};

export type ScreenProps<T extends keyof AllScreens> =
  NativeStackScreenProps<AllScreens, T>;

export type TabScreenProps<T extends keyof MainTabParamList> =
  CompositeScreenProps<
    BottomTabScreenProps<MainTabParamList, T>,
    NativeStackScreenProps<AllScreens, 'MainTabs'>
  >;

// ProfileSetupScreen special case (used two different ways — see earlier explanation)
export type ProfileSetupNavigation = {
  goBack: () => void;
  replace: (screen: keyof AllScreens, params?: any) => void;
};

export type ProfileSetupRouteProp = {
  params?: { isEditing?: boolean };
};