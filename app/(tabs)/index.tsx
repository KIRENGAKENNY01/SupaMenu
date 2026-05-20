import { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TextInput, SafeAreaView, FlatList, Image, TouchableOpacity, ActivityIndicator } from 'react-native';
import { Colors } from '@/constants/Colors';
import { ChevronLeft } from 'lucide-react-native';
import { router } from 'expo-router';
import { fetchRestaurants } from '@/lib/api';
import type { Restaurant } from '@/types/api';

export default function RestaurantsScreen() {
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRestaurants().then((data) => {
      setRestaurants(data);
      setLoading(false);
    });
  }, []);

  const openRestaurant = (item: Restaurant) => {
    router.push({
      pathname: '/restaurant/menu',
      params: { id: String(item.id), name: item.name },
    });
  };

  const renderItem = ({ item }: { item: Restaurant }) => (
    <TouchableOpacity style={styles.card} onPress={() => openRestaurant(item)} activeOpacity={0.85}>
      <View style={styles.imageContainer}>
        <Image source={{ uri: item.image }} style={styles.image} />
        <View style={styles.tag}>
          <Text style={styles.tagText}>Go</Text>
        </View>
      </View>
      <View style={styles.cardInfo}>
        <Text style={styles.cardTitle}>{item.name}</Text>
        <Text style={styles.cardCategory}>{item.category}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <ChevronLeft color={Colors.primary} size={24} />
        </TouchableOpacity>
        <TextInput 
          style={styles.searchInput} 
          placeholder="Search..." 
          placeholderTextColor={Colors.gray}
        />
      </View>

      <Text style={styles.sectionTitle}>Nearby Restaurant</Text>

      {loading ? (
        <ActivityIndicator size="large" color={Colors.primary} style={{marginTop: 50}} />
      ) : (
        <FlatList
          data={restaurants}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderItem}
          contentContainerStyle={styles.listContainer}
          showsVerticalScrollIndicator={false}
        />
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
    paddingTop: 40,
    paddingBottom: 20,
  },
  backButton: {
    backgroundColor: '#D1DFD1',
    padding: 8,
    borderRadius: 8,
    marginRight: 15,
  },
  searchInput: {
    flex: 1,
    color: '#000',
    fontSize: 14,
  },
  sectionTitle: {
    color: Colors.primary,
    fontSize: 14,
    fontWeight: 'bold',
    marginHorizontal: 20,
    marginBottom: 15,
  },
  listContainer: {
    paddingHorizontal: 20,
    paddingBottom: 100,
  },
  card: {
    flexDirection: 'row',
    backgroundColor: '#C8D9C8',
    borderRadius: 15,
    padding: 10,
    marginBottom: 15,
    alignItems: 'center',
  },
  imageContainer: {
    position: 'relative',
    marginRight: 15,
  },
  image: {
    width: 60,
    height: 60,
    borderRadius: 10,
  },
  tag: {
    position: 'absolute',
    bottom: -5,
    right: -5,
    backgroundColor: 'red',
    paddingHorizontal: 5,
    paddingVertical: 2,
    borderRadius: 4,
    transform: [{ rotate: '-10deg' }],
  },
  tagText: {
    color: 'white',
    fontSize: 10,
    fontWeight: 'bold',
  },
  cardInfo: {
    flex: 1,
  },
  cardTitle: {
    fontWeight: 'bold',
    fontSize: 16,
    color: '#1A1A1A',
    marginBottom: 4,
  },
  cardCategory: {
    color: Colors.gray,
    fontSize: 12,
  },
});
