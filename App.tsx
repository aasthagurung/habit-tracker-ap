import { Ionicons } from '@expo/vector-icons';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AuthProvider, useAuth } from './src/context/AuthContext';
import { AllScreens, MainTabParamList, TabScreenProps } from './src/navigation/types';

// Import Screens
import AddHabitScreen from './src/screens/AddHabitScreen';
import DashboardScreen from './src/screens/DashboardScreen';
import LoginScreen from './src/screens/LoginScreen';
import ProfileSetupScreen from './src/screens/ProfileSetupScreen';
import SettingsScreen from './src/screens/SettingsScreen';
import SignupScreen from './src/screens/SignupScreen';
import StatsScreen from './src/screens/StatsScreen';
import WelcomeScreen from './src/screens/WelcomeScreen';

const Stack = createNativeStackNavigator<AllScreens>();
const Tab = createBottomTabNavigator<MainTabParamList>();

function ProfileTab({ navigation }: TabScreenProps<'Profile'>) {
  return <ProfileSetupScreen navigation={navigation} route={{ params: { isEditing: true } }} />;
}

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarShowLabel: false,
        tabBarStyle: {
          position: 'absolute',
          bottom: 25,
          left: 20,
          right: 20,
          height: 64,
          borderRadius: 30,
          backgroundColor: '#FFFFFF',
          borderTopWidth: 0,
          paddingHorizontal: 8,
          // Drop shadow for iOS & Android
          shadowColor: '#000',
          shadowOpacity: 0.08,
          shadowRadius: 15,
          shadowOffset: { width: 0, height: 6 },
          elevation: 8,
          alignItems: 'center',
          justifyContent: 'space-around',
        },
        tabBarIcon: ({ focused }) => {
          const icons: Record<keyof MainTabParamList, keyof typeof Ionicons.glyphMap> = {
            Dashboard: focused ? 'home' : 'home-outline',
            Stats: focused ? 'bar-chart' : 'bar-chart-outline',
            Add: focused ? 'walk' : 'walk-outline',
            Settings: focused ? 'radio' : 'radio-outline',
            Profile: focused ? 'person' : 'person-outline',
          };

          return (
            <View
              style={{
                width: 48,
                height: 48,
                borderRadius: 16,
                backgroundColor: focused ? '#C8C8F8' : '#F5F5F8',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Ionicons 
                name={icons[route.name]} 
                size={20} 
                color="#000000" 
              />
            </View>
          );
        },
      })}
    >
      <Tab.Screen name="Dashboard" component={DashboardScreen} />
      <Tab.Screen name="Stats" component={StatsScreen} />
      <Tab.Screen name="Add" component={AddHabitScreen} />
      <Tab.Screen name="Settings" component={SettingsScreen} />
      <Tab.Screen name="Profile" component={ProfileTab} />
    </Tab.Navigator>
  );
}

function RootNavigator() {
  const { user, loading } = useAuth();

  if (loading) {
    return null;
  }

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {!user ? (
          <>
            <Stack.Screen name="Welcome" component={WelcomeScreen} />
            <Stack.Screen name="Login" component={LoginScreen} />
            <Stack.Screen name="Signup" component={SignupScreen} />
            <Stack.Screen name="ProfileSetup" component={ProfileSetupScreen} />
          </>
        ) : (
          <>
            <Stack.Screen name="MainTabs" component={MainTabs} />
            <Stack.Screen name="ProfileSetup" component={ProfileSetupScreen} />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <AuthProvider>
        <RootNavigator />
      </AuthProvider>
    </SafeAreaProvider>
  );
}