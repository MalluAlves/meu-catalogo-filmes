import React, { useState, useCallback } from 'react';
import { View, Text, FlatList, StyleSheet, useColorScheme, TouchableOpacity, Image } from 'react-native';
import { useFocusEffect, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { getFavorites, removeFavorite } from '../../services/storage';

export default function TabTwoScreen() {
  const [favorites, setFavorites] = useState<any[]>([]);
  const theme = useColorScheme() ?? 'light';
  const router = useRouter();

  useFocusEffect(
    useCallback(() => {
      const loadFavorites = async () => {
        const data = await getFavorites();
        setFavorites(data);
      };
      loadFavorites();
    }, [])
  );

  const handleRemove = async (id: number) => {
    await removeFavorite(id);
    const updated = await getFavorites();
    setFavorites(updated);
  };

  const renderItem = ({ item }: { item: any }) => (
    <View style={[styles.card, styles[theme].card]}>
      <TouchableOpacity 
        style={styles.cardContent} 
        onPress={() => router.push(`/details/${item.id}`)}
      >
        <Image 
          source={{ uri: `https://image.tmdb.org/t/p/w200${item.poster_path}` }} 
          style={styles.poster} 
        />
        <View style={styles.info}>
          <Text style={[styles.title, styles[theme].text]}>{item.title}</Text>
          <Text style={styles.rating}>⭐ {item.vote_average?.toFixed(1)}</Text>
        </View>
      </TouchableOpacity>
      
      <TouchableOpacity onPress={() => handleRemove(item.id)} style={styles.removeButton}>
        <Ionicons name="trash-outline" size={24} color="#e74c3c" />
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={[styles.container, styles[theme].container]}>
      {favorites.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Ionicons name="heart-dislike-outline" size={64} color="#888" />
          <Text style={styles.emptyText}>Nenhum filme favorito ainda.</Text>
        </View>
      ) : (
        <FlatList
          data={favorites}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderItem}
          contentContainerStyle={styles.list}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  list: { padding: 20 },
  card: { 
    flexDirection: 'row', 
    borderRadius: 10, 
    marginBottom: 15, 
    overflow: 'hidden',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    alignItems: 'center'
  },
  cardContent: { flexDirection: 'row', flex: 1, alignItems: 'center' },
  poster: { width: 80, height: 120 },
  info: { padding: 15, flex: 1 },
  title: { fontSize: 18, fontWeight: 'bold' },
  rating: { marginTop: 5, color: '#e67e22', fontWeight: 'bold' },
  removeButton: { padding: 20 },
  emptyContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  emptyText: { marginTop: 10, fontSize: 16, color: '#888' },
  light: { 
    container: { backgroundColor: '#f5f5f5' }, 
    card: { backgroundColor: '#fff' },
    text: { color: '#000' } 
  },
  dark: { 
    container: { backgroundColor: '#121212' }, 
    card: { backgroundColor: '#1e1e1e' },
    text: { color: '#fff' } 
  }
});