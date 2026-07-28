import { Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS, globalStyles } from '../styles/globalStyles';

export default function WelcomeScreen({ navigation }: any) {
  return (
    <SafeAreaView style={globalStyles.welcomeContainer} edges={['top']}>
      <View style={[globalStyles.decoCircle, { backgroundColor: COLORS.pastelPink, top: -50, right: -30, width: 200, height: 200 }]} />
      <View style={[globalStyles.decoCircle, { backgroundColor: COLORS.pastelYellow, bottom: 100, left: -60, width: 180, height: 180 }]} />

      <View style={{ flex: 1, justifyContent: 'center' }}>
        <Text style={globalStyles.welcomeHeroEmoji}>🌱</Text>
        <Text style={[globalStyles.title, globalStyles.welcomeHeroTitle]}>
          Build habits{'\n'}that stick
        </Text>
        <Text style={globalStyles.subtitle}>
          Track your daily routines,{'\n'}one day at a time
        </Text>
      </View>

      <TouchableOpacity style={globalStyles.button} onPress={() => navigation.navigate('Login')}>
        <Text style={globalStyles.buttonText}>Login →</Text>
      </TouchableOpacity>

      <TouchableOpacity style={globalStyles.buttonOutline} onPress={() => navigation.navigate('Signup')}>
        <Text style={globalStyles.buttonOutlineText}>Create Account</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}