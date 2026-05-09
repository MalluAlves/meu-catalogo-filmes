import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, Image, StyleSheet, useColorScheme, ActivityIndicator, TouchableOpacity } from 'react-native';
import { useLocalSearchParams, Stack } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { getMovieDetails } from '../../api/services';
import { getFavorites, saveFavorite, removeFavorite } from '../../services/storage';

export default function DetailsScreen() {
  const { id } = useLocalSearchParams();
  const theme = useColorScheme() ?? 'light';
  const [movie, setMovie] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [isFavorite, setIsFavorite] = useState(false);

  const pinkColor = "#FF69B4";
  const lightPink = "#FFB6C1";

  useEffect(() => {
    async function loadDetails() {
      try {
        const data = await getMovieDetails(id as string);
        setMovie(data);
        const favorites = await getFavorites();
        const found = favorites.some((fav: any) => fav.id.toString() === id?.toString());
        setIsFavorite(found);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }
    loadDetails();
  }, [id]);

  const handleToggleFavorite = async () => {
    if (isFavorite) {
      await removeFavorite(movie.id);
    } else {
      await saveFavorite(movie);
    }
    setIsFavorite(!isFavorite);
  };

  if (loading) return <ActivityIndicator size="large" color={pinkColor} style={{ flex: 1, backgroundColor: theme === 'dark' ? '#121212' : '#fff' }} />;
  if (!movie) return <Text style={{ color: pinkColor, textAlign: 'center', marginTop: 20 }}>Filme não encontrado.</Text>;

  const imageUrl = `https://image.tmdb.org/t/p/w500${movie.poster_path}`;

  return (
    <ScrollView style={[styles.container, styles[theme].container]}>
      <Stack.Screen options={{ title: movie.title, headerTintColor: pinkColor }} />
      
      <View style={styles.imageContainer}>
        <Image source={{ uri: imageUrl }} style={styles.backdrop} />
        <View style={styles.overlay} />
      </View>
      
      <View style={styles.content}>
        <View style={styles.headerRow}>
          <Text style={[styles.title, styles[theme].text, { flex: 1 }]}>{movie.title}</Text>
          <TouchableOpacity 
            onPress={handleToggleFavorite} 
            style={[styles.favoriteCircle, { backgroundColor: theme === 'dark' ? '#1E1E1E' : '#FFF0F5' }]}
          >
            <Ionicons 
              name={isFavorite ? "heart" : "heart-outline"} 
              size={28} 
              color={pinkColor} 
            />
          </TouchableOpacity>
        </View>
        
        <View style={styles.infoRow}>
          <Text style={[styles.infoText, { color: lightPink }]}>{movie.release_date?.split('-')[0]}</Text>
          <Text style={[styles.infoText, { color: lightPink }]}>{movie.runtime} min</Text>
          <View style={styles.ratingBadge}>
            <Text style={styles.ratingText}>⭐ {movie.vote_average?.toFixed(1)}</Text>
          </View>
        </View>

        <Text style={[styles.sectionTitle, { color: pinkColor }]}>Sinopse</Text>
        <Text style={[styles.overview, styles[theme].text]}>{movie.overview}</Text>

        <Text style={[styles.sectionTitle, { color: pinkColor }]}>Elenco Principal</Text>
        <Text style={[styles.overview, styles[theme].text, { marginBottom: 30 }]}>
          {movie.credits?.cast?.slice(0, 5).map((c: any) => c.name).join(', ')}
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  imageContainer: { width: '100%', height: 450, position: 'relative' },
  backdrop: { width: '100%', height: '100%', resizeMode: 'cover' },
  overlay: { position: 'absolute', bottom: 0, width: '100%', height: 100 },
  content: { padding: 25, marginTop: -30, borderTopLeftRadius: 30, borderTopRightRadius: 30, backgroundColor: 'transparent' },
  headerRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 15 },
  title: { fontSize: 28, fontWeight: '900', letterSpacing: -0.5 },
  favoriteCircle: { width: 50, height: 50, borderRadius: 25, justifyContent: 'center', alignItems: 'center', elevation: 5, shadowColor: '#FF69B4', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.3, shadowRadius: 4 },
  infoRow: { flexDirection: 'row', alignItems: 'center', gap: 15, marginBottom: 25 },
  infoText: { fontSize: 15, fontWeight: '600' },
  ratingBadge: { backgroundColor: 'rgba(255, 105, 180, 0.2)', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8 },
  ratingText: { color: '#FF69B4', fontWeight: 'bold' },
  sectionTitle: { fontSize: 20, fontWeight: 'bold', marginTop: 10, marginBottom: 12, textTransform: 'uppercase', letterSpacing: 1 },
  overview: { fontSize: 16, lineHeight: 26, opacity: 0.9 },
  light: { 
    container: { backgroundColor: '#FFF5F7' }, 
    text: { color: '#2D3436' } 
  },
  dark: { 
    container: { backgroundColor: '#121212' }, 
    text: { color: '#FFFFFF' } 
  }
});