import { Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ScreenProps } from '../navigation/types';
import { COLORS, globalStyles } from '../styles/globalStyles';

export default function WelcomeScreen({ navigation }: ScreenProps<'Welcome'>) {
  return (
    <SafeAreaView style={[globalStyles.container, { paddingHorizontal: 24 }]} edges={['top', 'bottom']}>
      {/* Top Green Blob Header Accent */}
      <View
        style={{
          position: 'absolute',
          top: -20,
          alignSelf: 'center',
          width: 90,
          height: 50,
          backgroundColor: '#B5E871', // Organic green blob color from design
          borderBottomLeftRadius: 30,
          borderBottomRightRadius: 30,
        }}
      />

      {/* Hero Title Section */}
      <View style={{ marginTop: 40, marginBottom: 20 }}>
        <Text style={[globalStyles.title, { fontSize: 38, lineHeight: 44, fontWeight: '800' }]}>
          Habits{'\n'}just for your{'\n'}growth
        </Text>
      </View>

      {/* Graphic Shapes Area (Habit cards instead of Festival/Opera/Charity) */}
      <View style={{ flex: 1, position: 'relative', marginTop: 10 }}>
        
        {/* Pink Starburst-like Badge (Left) */}
        <View
          style={{
            position: 'absolute',
            left: 0,
            top: 20,
            width: 120,
            height: 120,
            backgroundColor: COLORS.pastelPink,
            borderRadius: 36,
            transform: [{ rotate: '-12deg' }],
            justifyContent: 'center',
            alignItems: 'center',
            padding: 12,
            zIndex: 2,
          }}
        >
          <Text style={{ fontSize: 16, fontWeight: '800', color: COLORS.textDark, textAlign: 'center' }}>
            Daily Workout
          </Text>
          <Text style={{ fontSize: 12, color: COLORS.textMuted, marginTop: 4 }}>
            ⚡ 12 days
          </Text>
        </View>

        {/* Big Yellow Tilted Card (Right Top) */}
        <View
          style={{
            position: 'absolute',
            right: 0,
            top: 0,
            width: 190,
            height: 210,
            backgroundColor: COLORS.pastelYellow,
            borderRadius: 28,
            transform: [{ rotate: '8deg' }],
            justifyContent: 'center',
            alignItems: 'center',
            padding: 20,
            zIndex: 1,
          }}
        >
          <Text style={{ fontSize: 22, fontWeight: '800', color: COLORS.textDark, textAlign: 'center' }}>
            Reading
          </Text>
          <Text style={{ fontSize: 13, color: COLORS.textMuted, marginTop: 8, textAlign: 'center' }}>
            "Small steps lead to big changes."
          </Text>
        </View>

        {/* Blue Circle Card (Bottom Left) */}
        <View
          style={{
            position: 'absolute',
            left: -10,
            bottom: 20,
            width: 170,
            height: 170,
            backgroundColor: COLORS.pastelBlue,
            borderRadius: 85,
            justifyContent: 'center',
            alignItems: 'center',
            padding: 20,
            transform: [{ rotate: '-6deg' }],
          }}
        >
          <Text style={{ fontSize: 18, fontWeight: '800', color: COLORS.textDark, textAlign: 'center' }}>
            Meditation
          </Text>
          <Text style={{ fontSize: 12, color: COLORS.textMuted, marginTop: 4, textAlign: 'center' }}>
            10 mins daily
          </Text>
        </View>

        {/* Motivational Prompt Text (Bottom Right) */}
        <View
          style={{
            position: 'absolute',
            right: 10,
            bottom: 70,
            width: 140,
          }}
        >
          <Text style={{ fontSize: 15, fontWeight: '600', color: COLORS.textDark, lineHeight: 20 }}>
            Ready to track your first habit?
          </Text>
        </View>
      </View>

      {/* Centered Buttons Section */}
      <View style={{ gap: 10, marginBottom: 20 }}>
        <TouchableOpacity 
          style={[globalStyles.button, { paddingVertical: 18 }]} 
          onPress={() => navigation.navigate('Login')}
        >
          <Text style={globalStyles.buttonText}>Login →</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={[globalStyles.buttonOutline, { marginTop: 0 }]} 
          onPress={() => navigation.navigate('Signup')}
        >
          <Text style={globalStyles.buttonOutlineText}>Create Account</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}