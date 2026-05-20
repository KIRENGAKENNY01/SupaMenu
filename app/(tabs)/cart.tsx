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
import { router } from 'expo-router';
import { ChevronRight } from 'lucide-react-native';
import { Colors } from '@/constants/Colors';
import { fetchCart } from '@/lib/api';
import type { CartItem } from '@/types/api';

export default function CartScreen() {
  const [items, setItems] = useState<CartItem[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCart().then((data) => {
      setItems(data.items);
      setTotal(data.total);
      setLoading(false);
    });
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.restaurantName}>Choose Kigali</Text>
        <Text style={styles.categoryTitle}>Your Cart</Text>
      </View>

      {loading ? (
        <ActivityIndicator size="large" color={Colors.primary} style={styles.loader} />
      ) : (
        <>
          <ScrollView
            style={styles.list}
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}>
            {items.map((item) => (
              <View key={item.id} style={styles.card}>
                {item.image ? (
                  <Image source={{ uri: item.image }} style={styles.thumbnail} />
                ) : (
                  <View style={[styles.thumbnail, styles.thumbnailPlaceholder]} />
                )}
                <View style={styles.cardBody}>
                  {item.ingredients ? (
                    <Text style={styles.ingredients} numberOfLines={2}>
                      {item.ingredients}
                    </Text>
                  ) : null}
                  <Text style={styles.itemName}>
                    {item.name}
                    {item.volume ? ` - ${item.volume}` : ''}
                  </Text>
                  <Text style={styles.price}>Frw {item.price.toLocaleString()}</Text>
                </View>
                <Text style={styles.quantity}>x{item.quantity}</Text>
              </View>
            ))}

            <TouchableOpacity
              style={styles.moreLink}
              onPress={() => router.push('/restaurant/menu')}>
              <Text style={styles.moreText}>more drinks</Text>
              <ChevronRight color={Colors.primary} size={18} />
            </TouchableOpacity>
          </ScrollView>

          <View style={styles.footer}>
            <View style={styles.totalRow}>
              <Text style={styles.totalLabel}>Total</Text>
              <Text style={styles.totalAmount}>Frw {total.toLocaleString()}</Text>
            </View>
            <TouchableOpacity
              style={styles.checkoutButton}
              onPress={() =>
                router.push({ pathname: '/checkout', params: { total: String(total) } })
              }>
              <Text style={styles.checkoutText}>Proceed to checkout</Text>
            </TouchableOpacity>
          </View>
        </>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.secondary,
  },
  header: {
    alignItems: 'center',
    paddingTop: 48,
    paddingBottom: 16,
  },
  restaurantName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.dark,
  },
  categoryTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.primary,
    marginTop: 4,
  },
  loader: {
    marginTop: 40,
  },
  list: {
    flex: 1,
  },
  listContent: {
    paddingHorizontal: 20,
    paddingBottom: 24,
  },
  card: {
    flexDirection: 'row',
    backgroundColor: '#E8EFE8',
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
    alignItems: 'center',
  },
  thumbnail: {
    width: 56,
    height: 56,
    borderRadius: 8,
  },
  thumbnailPlaceholder: {
    backgroundColor: '#C8D9C8',
  },
  cardBody: {
    flex: 1,
    marginHorizontal: 10,
  },
  ingredients: {
    fontSize: 10,
    color: Colors.gray,
    marginBottom: 4,
  },
  itemName: {
    fontSize: 13,
    fontWeight: 'bold',
    color: Colors.dark,
  },
  price: {
    fontSize: 14,
    fontWeight: 'bold',
    color: Colors.primary,
    marginTop: 4,
  },
  quantity: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.primary,
  },
  moreLink: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    marginTop: 8,
  },
  moreText: {
    color: Colors.primary,
    fontWeight: '600',
  },
  footer: {
    paddingHorizontal: 20,
    paddingBottom: 100,
    paddingTop: 8,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  totalLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.dark,
  },
  totalAmount: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.primary,
  },
  checkoutButton: {
    backgroundColor: Colors.primary,
    borderRadius: 10,
    paddingVertical: 16,
    alignItems: 'center',
  },
  checkoutText: {
    color: Colors.light,
    fontSize: 16,
    fontWeight: 'bold',
  },
});
