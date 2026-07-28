import { Alert, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS, globalStyles } from '../styles/globalStyles';
import { authActions } from '../utils/auth';
import { storage } from '../utils/storage';

export default function SettingsScreen() {
  const clearAllData = () => {
    Alert.alert("Clear data?", "This removes all your habits forever.", [
      { text: "Cancel" },
      { text: "Reset Everything", onPress: async () => await storage.saveHabits([]) }
    ]);
  };

  const handleLogout = () => {
    Alert.alert("Log out?", "Are you sure you want to log out?", [
      { text: "Cancel" },
      {
        text: "Log out",
        style: "destructive",
        onPress: async () => {
          await authActions.logout();
        },
      },
    ]);
  };

  return (
    <SafeAreaView style={globalStyles.container} edges={['top']}>
      <Text style={globalStyles.title}>Settings</Text>
      <Text style={globalStyles.subtitle}>Manage your account and data</Text>

      <TouchableOpacity style={[globalStyles.button, { backgroundColor: COLORS.pastelPink }]} onPress={clearAllData}>
        <Text style={[globalStyles.buttonText, { color: COLORS.textDark }]}>Clear All Application Data</Text>
      </TouchableOpacity>

      <TouchableOpacity style={globalStyles.buttonDanger} onPress={handleLogout}>
        <Text style={globalStyles.buttonDangerText}>Log Out</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}