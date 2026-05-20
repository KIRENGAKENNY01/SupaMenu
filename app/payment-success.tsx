import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { ArrowRight, CheckCircle2 } from 'lucide-react-native';
import { Colors } from '@/constants/Colors';

export default function PaymentSuccessScreen() {
  const { amount, invoiceId } = useLocalSearchParams<{
    amount?: string;
    invoiceId?: string;
  }>();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.illustration}>
        <View style={styles.terminal}>
          <View style={styles.terminalScreen}>
            <View style={styles.eye} />
            <View style={styles.eye} />
          </View>
          <View style={styles.keypad}>
            {[...Array(6)].map((_, i) => (
              <View key={i} style={styles.key} />
            ))}
          </View>
        </View>
        <CheckCircle2 color={Colors.primary} size={48} style={styles.checkIcon} />
      </View>

      <Text style={styles.heading}>Payment Success, Yayy!</Text>
      <Text style={styles.subtext}>
        we will send order details and invoice in your contact no. and registered email
      </Text>

      <TouchableOpacity
        style={styles.detailsLink}
        onPress={() => router.push('/feedback')}>
        <Text style={styles.detailsText}>Check Details</Text>
        <ArrowRight color={Colors.primary} size={18} />
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.downloadButton}
        onPress={() => router.push('/feedback')}>
        <Text style={styles.downloadText}>Download Invoice</Text>
      </TouchableOpacity>

      {(invoiceId || amount) && (
        <Text style={styles.meta}>
          {invoiceId ? `${invoiceId} · ` : ''}
          Frw {Number(amount || 16000).toLocaleString()}
        </Text>
      )}

      <View style={styles.logoBlock}>
        <Text style={styles.logo}>
          <Text style={styles.logoSupa}>Supa</Text>
          <Text style={styles.logoMenu}>Menu</Text>
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
    paddingHorizontal: 28,
    alignItems: 'center',
  },
  illustration: {
    marginTop: 60,
    marginBottom: 32,
    alignItems: 'center',
    position: 'relative',
  },
  terminal: {
    backgroundColor: '#1A1A1A',
    borderRadius: 16,
    padding: 16,
    width: 140,
    borderWidth: 2,
    borderColor: Colors.primary,
  },
  terminalScreen: {
    flexDirection: 'row',
    gap: 8,
    justifyContent: 'center',
    marginBottom: 12,
  },
  eye: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.primary,
  },
  keypad: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    justifyContent: 'center',
  },
  key: {
    width: 28,
    height: 20,
    borderRadius: 4,
    backgroundColor: Colors.primary,
  },
  checkIcon: {
    position: 'absolute',
    right: -20,
    top: 20,
  },
  heading: {
    color: Colors.primary,
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 16,
  },
  subtext: {
    color: '#D1D5DB',
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 24,
  },
  detailsLink: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 32,
  },
  detailsText: {
    color: Colors.primary,
    fontWeight: '600',
  },
  downloadButton: {
    backgroundColor: Colors.primary,
    width: '100%',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 16,
  },
  downloadText: {
    color: Colors.light,
    fontSize: 16,
    fontWeight: 'bold',
  },
  meta: {
    color: '#6B7280',
    fontSize: 12,
    marginBottom: 24,
  },
  logoBlock: {
    marginTop: 'auto',
    marginBottom: 40,
  },
  logo: {
    fontSize: 36,
    fontWeight: 'bold',
  },
  logoSupa: {
    color: '#E5E7EB',
  },
  logoMenu: {
    color: Colors.primary,
  },
});
