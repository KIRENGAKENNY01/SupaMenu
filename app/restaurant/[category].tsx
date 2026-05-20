import { useEffect, useMemo, useState } from 'react';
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
import { ChevronLeft, ChevronRight, Minus, Plus } from 'lucide-react-native';
import { Colors } from '@/constants/Colors';
import { fetchDrinks } from '@/lib/api';
import type { DrinkItem } from '@/types/api';

export default function CategoryScreen() {
  const { name, title, category } = useLocalSearchParams<{
    name?: string;
    title?: string;
    category?: string;
  }>();
  const [items, setItems] = useState<DrinkItem[]>([]);
  const [loading, setLoading] = useState(true);

  const screenTitle = title ?? (category === 'drink' ? 'Drinks' : title ?? 'Menu');

  useEffect(() => {
    if (category === 'drink') {
      fetchDrinks().then((data) => {
        setItems(data);
        setLoading(false);
      });
    } else {
      setItems([]);
      setLoading(false);
    }
  }, [category]);

  const updateQuantity = (id: number, delta: number) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, quantity: Math.max(0, item.quantity + delta) }
          : item,
      ),
    );
  };

  const total = useMemo(
    () => items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [items],
  );

  const activeItems = items.filter((i) => i.quantity > 0);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <ChevronLeft color={Colors.primary} size={24} />
        </TouchableOpacity>
        <View style={styles.headerTitles}>
          <Text style={styles.restaurantName}>{name ?? 'Choose Kigali'}</Text>
          <Text style={styles.categoryTitle}>{screenTitle}</Text>
        </View>
      </View>

      {loading ? (
        <ActivityIndicator size="large" color={Colors.primary} style={styles.loader} />
      ) : category !== 'drink' ? (
        <View style={styles.emptyState}>
          <Text style={styles.emptyText}>{screenTitle} items coming soon.</Text>
          <TouchableOpacity onPress={() => router.back()}>
            <Text style={styles.linkText}>Back to menu</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <>
          <ScrollView
            style={styles.list}
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}>
            {items.map((item) => (
              <View key={item.id} style={styles.card}>
                <Image source={{ uri: item.image }} style={styles.thumbnail} />
                <View style={styles.cardBody}>
                  <Text style={styles.ingredients} numberOfLines={2}>
                    {item.ingredients}
                  </Text>
                  <Text style={styles.itemName}>
                    {item.name} - {item.volume}
                  </Text>
                  <Text style={styles.price}>Frw {item.price.toLocaleString()}</Text>
                </View>
                <View style={styles.quantityControl}>
                  <TouchableOpacity onPress={() => updateQuantity(item.id, -1)}>
                    <Minus color={Colors.primary} size={18} />
                  </TouchableOpacity>
                  <Text style={styles.quantity}>{item.quantity}</Text>
                  <TouchableOpacity onPress={() => updateQuantity(item.id, 1)}>
                    <Plus color={Colors.primary} size={18} />
                  </TouchableOpacity>
                </View>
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
              <Text style={styles.totalAmount}>
                Frw {(total || 16000).toLocaleString()}
              </Text>
            </View>
            <TouchableOpacity
              style={styles.checkoutButton}
              onPress={() =>
                router.push({
                  pathname: '/checkout',
                  params: { total: String(total || 16000), count: String(activeItems.length) },
                })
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
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 16,
    gap: 12,
  },
  backButton: {
    backgroundColor: '#D1DFD1',
    padding: 8,
    borderRadius: 8,
  },
  headerTitles: {
    flex: 1,
    alignItems: 'center',
    marginRight: 44,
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
    marginTop: 2,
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
  quantityControl: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  quantity: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.primary,
    minWidth: 20,
    textAlign: 'center',
  },
  moreLink: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    marginTop: 8,
    marginBottom: 16,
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
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 16,
  },
  emptyText: {
    color: Colors.gray,
    fontSize: 16,
  },
  linkText: {
    color: Colors.primary,
    fontWeight: 'bold',
  },
});
