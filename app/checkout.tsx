import { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  ScrollView,
  ActivityIndicator,
  SafeAreaView,
} from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { ChevronLeft, Lock } from 'lucide-react-native';
import { Colors } from '@/constants/Colors';
import { fetchPaymentMethods, payOrder } from '@/lib/api';
import type { PaymentMethod } from '@/types/api';

type PaymentTab = 'card' | 'mobile';

export default function CheckoutScreen() {
  const { total } = useLocalSearchParams<{ total?: string }>();
  const [tab, setTab] = useState<PaymentTab>('mobile');
  const [methods, setMethods] = useState<PaymentMethod[]>([]);
  const [selectedId, setSelectedId] = useState<number>(2);
  const [loading, setLoading] = useState(true);
  const [paying, setPaying] = useState(false);

  const amount = Number(total) || 16000;

  useEffect(() => {
    fetchPaymentMethods().then((data) => {
      setMethods(data);
      if (data.length > 1) setSelectedId(data[1].id);
      setLoading(false);
    });
  }, []);

  const handlePay = async () => {
    setPaying(true);
    const result = await payOrder();
    setPaying(false);
    router.replace({
      pathname: '/payment-success',
      params: {
        amount: String(result.amount),
        invoiceId: result.invoiceId,
      },
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
        <ChevronLeft color={Colors.dark} size={22} />
      </TouchableOpacity>

      <View style={styles.titleRow}>
        <Text style={styles.title}>Checkout 💳</Text>
        <View style={styles.amountBlock}>
          <Text style={styles.amount}>Frw {amount.toLocaleString()}</Text>
          <Text style={styles.vat}>Including VAT (18%)</Text>
        </View>
      </View>

      <View style={styles.tabs}>
        <TouchableOpacity
          style={[styles.tab, tab === 'card' && styles.tabActive]}
          onPress={() => setTab('card')}>
          <Text style={[styles.tabText, tab === 'card' && styles.tabTextActive]}>
            Credit card
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, tab === 'mobile' && styles.tabActive]}
          onPress={() => setTab('mobile')}>
          <Text style={[styles.tabText, tab === 'mobile' && styles.tabTextActive]}>
            Mobile & Cash
          </Text>
        </TouchableOpacity>
      </View>

      {loading ? (
        <ActivityIndicator color={Colors.primary} style={{ marginTop: 40 }} />
      ) : tab === 'card' ? (
        <View style={styles.cardPlaceholder}>
          <Text style={styles.placeholderText}>Credit card payment coming soon.</Text>
        </View>
      ) : (
        <ScrollView style={styles.methodList} showsVerticalScrollIndicator={false}>
          {methods.map((method) => (
            <TouchableOpacity
              key={method.id}
              style={[
                styles.methodRow,
                selectedId === method.id && styles.methodRowSelected,
              ]}
              onPress={() => setSelectedId(method.id)}>
              <Image source={{ uri: method.logo }} style={styles.methodLogo} />
              <Text style={styles.methodName}>{method.name}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      )}

      <View style={styles.footer}>
        <Text style={styles.disclaimer}>
          We will send you order details to your email after successful payment
        </Text>
        <TouchableOpacity
          style={styles.payButton}
          onPress={handlePay}
          disabled={paying || tab === 'card'}>
          {paying ? (
            <ActivityIndicator color={Colors.light} />
          ) : (
            <>
              <Lock color={Colors.light} size={18} />
              <Text style={styles.payText}>Pay for the order</Text>
            </>
          )}
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#E8F0E8',
    paddingHorizontal: 20,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: '#D1E7D1',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginTop: 20,
    marginBottom: 24,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: Colors.dark,
    flex: 1,
  },
  amountBlock: {
    alignItems: 'flex-end',
  },
  amount: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#16A34A',
  },
  vat: {
    fontSize: 11,
    color: Colors.gray,
    marginTop: 4,
  },
  tabs: {
    flexDirection: 'row',
    backgroundColor: '#F0F4F0',
    borderRadius: 10,
    padding: 4,
    marginBottom: 20,
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  tabActive: {
    backgroundColor: '#4ADE80',
  },
  tabText: {
    fontWeight: '600',
    color: Colors.dark,
  },
  tabTextActive: {
    color: Colors.light,
  },
  methodList: {
    flex: 1,
  },
  methodRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 10,
    marginBottom: 8,
    gap: 16,
  },
  methodRowSelected: {
    backgroundColor: '#D1DFD1',
  },
  methodLogo: {
    width: 48,
    height: 32,
    resizeMode: 'contain',
  },
  methodName: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.dark,
  },
  cardPlaceholder: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholderText: {
    color: Colors.gray,
  },
  footer: {
    paddingBottom: 32,
    paddingTop: 12,
  },
  disclaimer: {
    textAlign: 'center',
    color: Colors.gray,
    fontSize: 12,
    marginBottom: 16,
    lineHeight: 18,
  },
  payButton: {
    backgroundColor: '#22C55E',
    borderRadius: 12,
    paddingVertical: 16,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  payText: {
    color: Colors.light,
    fontSize: 16,
    fontWeight: 'bold',
  },
});
