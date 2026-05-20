import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView } from 'react-native';
import { router } from 'expo-router';
import { Colors } from '@/constants/Colors';
import { Mail, Lock } from 'lucide-react-native';

export default function LoginScreen() {
  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled">
      <View style={styles.header}>
        <Text style={styles.logoText}>
          <Text style={styles.blackText}>Supa</Text>
          <Text style={styles.whiteText}>Menu</Text>
        </Text>
      </View>
      
      <View style={styles.card}>
        <Text style={styles.welcomeText}>Welcome...</Text>
        <Text style={styles.subtitleText}>Sign in to continue</Text>
        
        <View style={styles.inputContainer}>
          <Mail color={Colors.gray} size={20} style={styles.icon} pointerEvents="none" />
          <TextInput
            style={styles.input}
            placeholder="Your Email"
            placeholderTextColor={Colors.gray}
            keyboardType="email-address"
            autoCapitalize="none"
          />
        </View>

        <View style={styles.inputContainer}>
          <Lock color={Colors.gray} size={20} style={styles.icon} pointerEvents="none" />
          <TextInput
            style={styles.input}
            placeholder="Password"
            placeholderTextColor={Colors.gray}
            secureTextEntry
          />
        </View>
        
        <TouchableOpacity style={styles.primaryButton} onPress={() => router.push('/(tabs)')}>
          <Text style={styles.primaryButtonText}>Sign In</Text>
        </TouchableOpacity>
        
        <Text style={styles.orText}>OR</Text>
        
        <TouchableOpacity style={styles.socialButton}>
          <Text style={[styles.socialIcon, {color: '#4285F4'}]}>G</Text>
          <Text style={styles.socialButtonText}>Login with Google</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.socialButton}>
          <Text style={[styles.socialIcon, {color: '#3B5998'}]}>f</Text>
          <Text style={styles.socialButtonText}>Login with facebook</Text>
        </TouchableOpacity>
        
        <TouchableOpacity>
          <Text style={styles.forgotText}>Forgot Password?</Text>
        </TouchableOpacity>
        
        <Text style={styles.footerText}>
          Don't have a account? <Text style={styles.registerText} onPress={() => router.push('/welcome')}>Register</Text>
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.primary,
  },
  contentContainer: {
    flexGrow: 1,
  },
  header: {
    height: '25%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoText: {
    fontSize: 32,
    fontWeight: 'bold',
  },
  blackText: {
    color: '#000000',
  },
  whiteText: {
    color: '#FFFFFF',
  },
  card: {
    flex: 1,
    backgroundColor: Colors.secondary,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    padding: 30,
    alignItems: 'center',
  },
  welcomeText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1E293B',
    marginBottom: 8,
  },
  subtitleText: {
    fontSize: 14,
    color: Colors.gray,
    marginBottom: 30,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#C8D9C8',
    borderRadius: 8,
    marginBottom: 15,
    paddingHorizontal: 15,
    width: '100%',
    height: 50,
  },
  icon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    color: '#000',
    fontSize: 14,
    height: '100%',
    paddingVertical: 0,
  },
  primaryButton: {
    backgroundColor: Colors.primary,
    width: '100%',
    height: 50,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
  },
  primaryButtonText: {
    color: Colors.light,
    fontSize: 16,
    fontWeight: 'bold',
  },
  orText: {
    color: Colors.gray,
    marginVertical: 15,
    fontWeight: 'bold',
  },
  socialButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    height: 50,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#C8D9C8',
    marginBottom: 10,
    backgroundColor: '#D1E1D1', // Slightly lighter than input background
  },
  socialIcon: {
    fontWeight: 'bold',
    fontSize: 20,
    position: 'absolute',
    left: 20,
  },
  socialButtonText: {
    color: Colors.gray,
    fontWeight: 'bold',
  },
  forgotText: {
    color: Colors.primary,
    fontWeight: 'bold',
    marginTop: 15,
  },
  footerText: {
    marginTop: 10,
    color: Colors.gray,
  },
  registerText: {
    color: Colors.primary,
    fontWeight: 'bold',
  },
});
