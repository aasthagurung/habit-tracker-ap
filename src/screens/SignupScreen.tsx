import { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ScreenProps } from '../navigation/types';
import { globalStyles } from '../styles/globalStyles';
import { authActions } from '../utils/auth';
import { storage } from '../utils/storage';

export default function SignupScreen({ navigation }: ScreenProps<'Signup'>) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSignup = async () => {
    if (!email.trim() || !password.trim()) {
      Alert.alert('Hold on!', 'Please enter both email and password.');
      return;
    }
    if (password.length < 6) {
      Alert.alert('Weak password', 'Password must be at least 6 characters.');
      return;
    }

    setIsLoading(true);
    try {
      await authActions.signup(email.trim(), password);
      await storage.setLoginStatus(true);
      setIsLoading(false);
      navigation.replace('ProfileSetup');
    } catch (error: any) {
      setIsLoading(false);
      Alert.alert('Signup failed', error.message);
    }
  };

  return (
    <SafeAreaView style={globalStyles.container} edges={['top']}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        <ScrollView contentContainerStyle={{ flexGrow: 1, paddingHorizontal: 20 }}>
          <View style={globalStyles.loginHeader}>
            <Text style={globalStyles.title}>Create Account</Text>
            <Text style={globalStyles.subtitle}>Start your habit journey today</Text>
          </View>

          <View style={globalStyles.loginForm}>
            <Text style={globalStyles.inputLabel}>Email</Text>
            <TextInput
              style={globalStyles.inputField}
              placeholder="Enter your email"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
            />

            <Text style={globalStyles.inputLabel}>Password</Text>
            <TextInput
              style={globalStyles.inputField}
              placeholder="At least 6 characters"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
              autoCapitalize="none"
            />

            <TouchableOpacity
              style={[globalStyles.button, isLoading && globalStyles.loginDisabledButton]}
              onPress={handleSignup}
              disabled={isLoading}
            >
              <Text style={globalStyles.buttonText}>
                {isLoading ? 'Creating account...' : 'Sign Up →'}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={globalStyles.loginSignupLink}
              onPress={() => navigation.navigate('Login')}
            >
              <Text style={globalStyles.loginSignupText}>
                Already have an account?{' '}
                <Text style={globalStyles.loginSignupHighlight}>Login</Text>
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}