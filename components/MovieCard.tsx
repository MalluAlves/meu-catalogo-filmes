import React from 'react';
import { View, Text, Image, StyleSheet, useColorScheme } from 'react-native';
import { Movie } from '../types/movie';
import { Link } from 'expo-router';

interface Props {
  movie: Movie;
}

export default function MovieCard({ movie }: Props) {
  const theme = useColorScheme() ?? 'light';
  const imageUrl = `https://image.tmdb.org/t/p/w500${movie.poster_path}`;
  const releaseYear = movie.release_date ? movie.release_date.split('-')[0] : 'N/A';

  return (
    <View style={[styles.card, styles[theme].card]}>
      <Image source={{ uri: imageUrl }} style={styles.poster} />
      
      <View style={styles.info}>
        <Text style={[styles.title, styles[theme].text]} numberOfLines={2}>
          {movie.title}
        </Text>
        
        <View style={styles.detailsRow}>
          <Text style={styles.year}>{releaseYear}</Text>
          <Text style={styles.rating}>⭐ {movie.vote_average.toFixed(1)}</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    marginHorizontal: 16,
    marginVertical: 8,
    borderRadius: 12,
    overflow: 'hidden',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  poster: {
    width: 100,
    height: 150,
  },
  info: {
    flex: 1,
    padding: 12,
    justifyContent: 'space-between',
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  detailsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  year: {
    color: '#666',
    fontSize: 14,
  },
  rating: {
    fontWeight: '600',
    color: '#e67e22',
  },
  light: {
    card: { backgroundColor: '#fff' },
    text: { color: '#000' },
  },
  dark: {
    card: { backgroundColor: '#1e1e1e' },
    text: { color: '#fff' },
  },
});