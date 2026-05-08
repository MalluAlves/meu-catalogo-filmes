import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, Image, StyleSheet, useColorScheme, ActivityIndicator } from 'react-native';
import { useLocalSearchParams, Stack } from 'expo-router';
import { getMovieDetails } from '../../api/services';

export default function DetailsScreen() {
  const { id } = useLocalSearchParams();
  const theme = useColorScheme() ?? 'light';
  const [movie, setMovie] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadDetails() {
      try {
        const data = await getMovieDetails(id as string);
        setMovie(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }
    loadDetails();
  }, [id]);

  if (loading) return <ActivityIndicator size="large" style={{ flex: 1 }} />;
  if (!movie) return <Text style={{ color: theme === 'dark' ? '#fff' : '#000' }}>Filme não encontrado.</Text>;

  const imageUrl = `https://image.tmdb.org/t/p/w500${movie.poster_path}`;

  return (
    <ScrollView style={[styles.container, styles[theme].container]}>
      <Stack.Screen options={{ title: movie.title }} />
      
      <Image source={{ uri: imageUrl }} style={styles.backdrop} />
      
      <View style={styles.content}>
        <Text style={[styles.title, styles[theme].text]}>{movie.title}</Text>
        
        <View style={styles.infoRow}>
          <Text style={styles.infoText}>{movie.release_date?.split('-')[0]}</Text>
          <Text style={styles.infoText}>{movie.runtime} min</Text>
          <Text style={styles.rating}>⭐ {movie.vote_average?.toFixed(1)}</Text>
        </View>

        <Text style={[styles.sectionTitle, styles[theme].text]}>Sinopse</Text>
        <Text style={[styles.overview, styles[theme].text]}>{movie.overview}</Text>

        <Text style={[styles.sectionTitle, styles[theme].text]}>Elenco Principal</Text>
        <Text style={[styles.overview, styles[theme].text]}>
          {movie.credits?.cast?.slice(0, 5).map((c: any) => c.name).join(', ')}
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  backdrop: { width: '100%', height: 400, resizeMode: 'cover' },
  content: { padding: 20 },
  title: { fontSize: 26, fontWeight: 'bold', marginBottom: 10 },
  infoRow: { flexDirection: 'row', gap: 15, marginBottom: 20 },
  infoText: { color: '#888', fontSize: 14 },
  rating: { fontWeight: 'bold', color: '#e67e22' },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', marginTop: 25, marginBottom: 10 },
  overview: { fontSize: 16, lineHeight: 24 },
  light: { 
    container: { backgroundColor: '#fff' }, 
    text: { color: '#000' } 
  },
  dark: { 
    container: { backgroundColor: '#121212' }, 
    text: { color: '#fff' } 
  }
});