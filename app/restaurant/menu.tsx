import { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  SafeAreaView,
} from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { ChevronLeft, ChevronRight, Hand, UtensilsCrossed } from 'lucide-react-native';
import { Colors } from '@/constants/Colors';
import { fetchMenu } from '@/lib/api';
import type { MenuResponse } from '@/types/api';

export default function RestaurantMenuScreen() {
  const { name } = useLocalSearchParams<{ name?: string }>();
  const [menu, setMenu] = useState<MenuResponse | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMenu().then((data) => {
      setMenu({
        ...data,
        categories: data.categories.map((c) => ({
          ...c,
          slug: c.slug ?? c.name.toLowerCase().replace(/\s+/g, '-'),
        })),
      });
      setLoading(false);
    });
  }, []);

  const restaurantName = name ?? menu?.restaurant ?? 'Choose Kigali';

  const openCategory = (slug: string, label: string) => {
    router.push({
      pathname: '/restaurant/[category]',
      params: { category: slug, name: restaurantName, title: label },
    });
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <ChevronLeft color={Colors.primary} size={24} />
        </TouchableOpacity>
        <View style={styles.centered}>
          <ActivityIndicator size="large" color={Colors.primary} />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <ChevronLeft color={Colors.primary} size={24} />
        </TouchableOpacity>
        <Text style={styles.title}>{restaurantName}</Text>
        <View style={styles.headerSpacer} />
      </View>

      <View style={styles.statusBar}>
        <View style={styles.statusHalf}>
          <View style={styles.statusRow}>
            <UtensilsCrossed color={Colors.primary} size={28} />
            <Text style={styles.tableNumber}>{menu?.tableNumber ?? 'N8'}</Text>
          </View>
          <Text style={styles.orderStatus}>{menu?.orderStatus ?? 'Ordered'}</Text>
        </View>

        <View style={styles.divider} />

        <TouchableOpacity style={styles.statusHalf} activeOpacity={0.7}>
          <Hand color={Colors.primary} size={32} />
          <Text style={styles.orderStatus}>Call waiter</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.menuHeading}>menu</Text>

      <View style={styles.categoryList}>
        {menu?.categories.map((category) => (
          <TouchableOpacity
            key={category.id}
            style={styles.categoryRow}
            onPress={() => openCategory(category.slug, category.name)}
            activeOpacity={0.7}>
            <Text style={styles.categoryName}>{category.name}</Text>
            <ChevronRight color="#B0B0B0" size={22} />
          </TouchableOpacity>
        ))}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
    paddingHorizontal: 24,
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
    marginBottom: 32,
  },
  backButton: {
    backgroundColor: 'rgba(217, 119, 6, 0.2)',
    padding: 8,
    borderRadius: 8,
  },
  headerSpacer: {
    width: 40,
  },
  title: {
    flex: 1,
    color: Colors.primary,
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  statusBar: {
    flexDirection: 'row',
    marginBottom: 40,
  },
  statusHalf: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  divider: {
    width: 1,
    backgroundColor: Colors.primary,
    marginVertical: 4,
  },
  tableNumber: {
    color: '#D1D5DB',
    fontSize: 22,
    fontWeight: '400',
  },
  orderStatus: {
    color: Colors.light,
    fontSize: 18,
    fontWeight: 'semibold',
  },
  callWaiter: {
    color: '#9CA3AF',
    fontSize: 14,
    marginTop: 4,
  },
  menuHeading: {
    color: Colors.primary,
    fontSize: 32,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 24,
  },
  categoryList: {
    flex: 1,
    paddingTop: 8,
  },
  categoryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 18,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#333',
  },
  categoryName: {
    color: '#D1D5DB',
    fontSize: 18,
  },
});
