import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView } from 'react-native';
import { router } from 'expo-router';
import { Colors } from '@/constants/Colors';
import { User, Phone, Mail } from 'lucide-react-native';

export default function WelcomeScreen() {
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
        <Text style={styles.welcomeText}>Welcome ...</Text>
        <Text style={styles.subtitleText}>Please fill in the information</Text>
        
        <View style={styles.inputContainer}>
          <User color={Colors.gray} size={20} style={styles.icon} pointerEvents="none" />
          <TextInput
            style={styles.input}
            placeholder="Full Name"
            placeholderTextColor={Colors.gray}
          />
        </View>

        <View style={styles.inputContainer}>
          <Phone color={Colors.gray} size={20} style={styles.icon} pointerEvents="none" />
          <TextInput
            style={styles.input}
            placeholder="Phone Number"
            placeholderTextColor={Colors.gray}
            keyboardType="phone-pad"
          />
        </View>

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
        
        <TouchableOpacity style={styles.primaryButton} onPress={() => router.push('/(tabs)')}>
          <Text style={styles.primaryButtonText}>Proceed</Text>
        </TouchableOpacity>
        
        <Text style={styles.orText}>OR</Text>
        
        <Text style={styles.helperText}>If you have a PMG account</Text>
        
        <TouchableOpacity style={styles.secondaryButton} onPress={() => router.push('/login')}>
          <Text style={styles.secondaryButtonText}>Sign In</Text>
        </TouchableOpacity>
        
        <Text style={styles.footerText}>
          Don't have a account? <Text style={styles.registerText}>Register</Text>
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
    backgroundColor: '#C8D9C8', // slightly darker green for input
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
  helperText: {
    color: Colors.gray,
    marginBottom: 15,
  },
  secondaryButton: {
    backgroundColor: Colors.primary,
    width: '100%',
    height: 50,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  secondaryButtonText: {
    color: Colors.light,
    fontSize: 16,
    fontWeight: 'bold',
  },
  footerText: {
    marginTop: 20,
    color: Colors.gray,
  },
  registerText: {
    color: Colors.primary,
    fontWeight: 'bold',
  },
});
