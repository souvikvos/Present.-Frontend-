import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  KeyboardAvoidingView,
  Platform,
  StatusBar,
  Image,
  ImageBackground
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import MeshGradient from '../components/MeshGradient';

const { width, height } = Dimensions.get('window');
const BOTTOM_HEIGHT = height * 0.35;



// High-visibility dot grid (Equidistant blue dots for tactile texture)
const DotGrid = () => {
  const dotSpacing = 40;
  const dotSize = 3;
  const cols = Math.ceil(width / dotSpacing) + 1;
  const rows = Math.ceil(height / dotSpacing) + 1;

  const dots = [];
  for (let i = 0; i < rows; i++) {
    for (let j = 0; j < cols; j++) {
      dots.push(
        <View
          key={`${i}-${j}`}
          style={[
            styles.dot,
            {
              left: j * dotSpacing + (i % 2 === 0 ? 0 : dotSpacing / 2),
              top: i * dotSpacing
            }
          ]}
        />
      );
    }
  }
  return <View style={StyleSheet.absoluteFill}>{dots}</View>;
};

export default function LoginScreen({ navigation }) {
  const [phoneNumber, setPhoneNumber] = useState('');

  return (
    <View style={styles.container}>
      <MeshGradient />
      <DotGrid />
      <StatusBar barStyle="dark-content" />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.flex}
      >
        <View style={styles.topSection}>
          <Image
            source={require('../assets/mascots.png')}
            style={styles.mascotImage}
            resizeMode="contain"
          />
          <Text style={styles.brandTitle}>PRESENT</Text>
          <Text style={styles.brandSubtitle}>Smart Attendance Solution</Text>
        </View>

        {/* 35% Green Action Box */}
        <View style={styles.bottomBox}>
          <View style={styles.formContainer}>
            <Text style={styles.label}>ENTER MOBILE NUMBER</Text>
            <View style={styles.inputContainer}>
              <Text style={styles.prefix}>+91</Text>
              <TextInput
                style={styles.input}
                placeholder="00000 00000"
                placeholderTextColor="rgba(0,0,0,0.4)"
                keyboardType="phone-pad"
                value={phoneNumber}
                onChangeText={setPhoneNumber}
                maxLength={10}
              />
            </View>

            <TouchableOpacity
              style={styles.otpButton}
              onPress={() => navigation.navigate('OTP')}
              activeOpacity={0.8}
            >
              <Text style={styles.otpButtonText}>Send OTP</Text>
            </TouchableOpacity>

            <Text style={styles.footerText}>Ready for Attendance? Let's go!</Text>
          </View>
        </View>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  dot: {
    position: 'absolute',
    width: 3,
    height: 3,
    borderRadius: 1.5,
    backgroundColor: '#444cf7',
    opacity: 0.45,
  },
  flex: {
    flex: 1,
  },
  topSection: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 40,
  },
  mascotImage: {
    width: 380,
    height: 380,
    marginBottom: 10,
    alignSelf: 'center',
  },
  brandTitle: {
    fontSize: 48,
    fontWeight: '900',
    color: '#000000',
    letterSpacing: -2,
  },
  brandSubtitle: {
    fontSize: 18,
    color: '#666',
    fontWeight: '500',
    marginTop: 5,
  },
  bottomBox: {
    height: BOTTOM_HEIGHT,
    backgroundColor: '#22C55E', // Vibrant Green
    borderTopLeftRadius: 50,
    borderTopRightRadius: 50,
    paddingTop: 40,
    paddingHorizontal: 30,
    shadowColor: '#22C55E',
    shadowOffset: { width: 0, height: -10 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 20,
  },
  formContainer: {
    flex: 1,
  },
  label: {
    fontSize: 12,
    fontWeight: '800',
    color: 'rgba(255,255,255,0.9)',
    letterSpacing: 1.5,
    marginBottom: 15,
    marginLeft: 5,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    height: 65,
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  prefix: {
    fontSize: 20,
    fontWeight: '700',
    color: '#000',
    marginRight: 10,
  },
  input: {
    flex: 1,
    fontSize: 20,
    fontWeight: '600',
    color: '#000',
  },
  otpButton: {
    backgroundColor: '#000000', // Black button on green looks very premium
    borderRadius: 20,
    height: 65,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
  },
  otpButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '800',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  footerText: {
    textAlign: 'center',
    color: 'rgba(255,255,255,0.7)',
    fontSize: 14,
    fontWeight: '600',
    marginTop: 20,
  }
});
