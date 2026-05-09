import React, { useState, useEffect } from 'react';
import { FlatList, View, TextInput, StyleSheet, useColorScheme, ActivityIndicator, RefreshControl, Text } from 'react-native';
import { getPopularMovies, searchMovies } from '../../api/services';
import MovieCard from '../../components/MovieCard';
import { Movie } from '../../types/movie';
import { Ionicons } from '@expo/vector-icons';

export default function HomeScreen() {
  const theme = useColorScheme() ?? 'light';
  const [movies, setMovies] = useState<Movie[]>([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [search, setSearch] = useState('');

  const pinkColor = "#FF69B4";
  const lightPink = "#FFB6C1";

  const loadMovies = async (pageNumber: number, shouldRefresh = false) => {
    if (loading) return;
    try {
      setLoading(true);
      const data = await getPopularMovies(pageNumber);
      setMovies(prev => shouldRefresh ? data.results : [...prev, ...data.results]);
      setPage(pageNumber);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const handleSearch = async (query: string) => {
    setLoading(true);
    try {
      const data = await searchMovies(query, 1);
      setMovies(data.results);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      if (search.trim().length > 0) {
        handleSearch(search);
      } else {
        loadMovies(1, true);
      }
    }, 300);

    return () => clearTimeout(delayDebounceFn);
  }, [search]);

  return (
    <View style={[styles.container, styles[theme].container]}>
      <View style={styles.header}>
        <Text style={[styles.brandText, { color: pinkColor }]}>CinePink</Text>
      </View>

      <View style={[styles.searchContainer, styles[theme].input]}>
        <Ionicons name="search" size={20} color={pinkColor} style={styles.searchIcon} />
        <TextInput
          style={[styles.searchInput, { color: theme === 'dark' ? '#fff' : '#000' }]}
          placeholder="Buscar filmes..."
          placeholderTextColor={theme === 'dark' ? lightPink : '#999'}
          value={search}
          onChangeText={setSearch}
        />
      </View>
      
      <FlatList
        data={movies}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => <MovieCard movie={item} />}
        onEndReached={() => search.length === 0 && loadMovies(page + 1)}
        onEndReachedThreshold={0.5}
        contentContainerStyle={styles.listContent}
        refreshControl={
          <RefreshControl 
            refreshing={refreshing} 
            onRefresh={() => loadMovies(1, true)} 
            tintColor={pinkColor}
            colors={[pinkColor]}
          />
        }
        ListFooterComponent={loading ? <ActivityIndicator size="large" color={pinkColor} style={{ margin: 20 }} /> : null}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    paddingHorizontal: 16,
    paddingTop: 10,
    paddingBottom: 5,
    alignItems: 'center'
  },
  brandText: {
    fontSize: 24,
    fontWeight: '900',
    letterSpacing: 2,
    textTransform: 'uppercase'
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    margin: 16,
    paddingHorizontal: 12,
    borderRadius: 25,
    borderWidth: 1.5,
    borderColor: 'rgba(255, 105, 180, 0.4)',
    height: 50,
    elevation: 4,
    shadowColor: '#FF69B4',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  searchIcon: { marginRight: 10 },
  searchInput: {
    flex: 1,
    fontSize: 16,
    fontWeight: '500'
  },
  listContent: {
    paddingBottom: 20
  },
  light: {
    container: { backgroundColor: '#FFF5F7' },
    input: { backgroundColor: '#fff' },
  },
  dark: {
    container: { backgroundColor: '#121212' },
    input: { backgroundColor: '#1e1e1e' },
  }
});