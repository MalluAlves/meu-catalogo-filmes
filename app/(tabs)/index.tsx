import React, { useState, useEffect } from 'react';
import { FlatList, View, TextInput, StyleSheet, useColorScheme, ActivityIndicator, RefreshControl } from 'react-native';
import { getPopularMovies, searchMovies } from '../../api/services';
import MovieCard from '../../components/MovieCard';
import { Movie } from '../../types/movie';

export default function HomeScreen() {
  const theme = useColorScheme() ?? 'light';
  const [movies, setMovies] = useState<Movie[]>([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [search, setSearch] = useState('');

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
      <TextInput
        style={[styles.searchInput, styles[theme].input]}
        placeholder="Buscar filmes..."
        placeholderTextColor={theme === 'dark' ? '#ccc' : '#666'}
        value={search}
        onChangeText={setSearch} // Esta linha é crucial para a busca funcionar!
      />
      
      <FlatList
        data={movies}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => <MovieCard movie={item} />}
        onEndReached={() => search.length === 0 && loadMovies(page + 1)}
        onEndReachedThreshold={0.5}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={() => loadMovies(1, true)} />
        }
        ListFooterComponent={loading ? <ActivityIndicator size="large" style={{ margin: 20 }} /> : null}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  searchInput: {
    margin: 16,
    padding: 12,
    borderRadius: 8,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#ddd'
  },
  light: {
    container: { backgroundColor: '#f5f5f5' },
    input: { backgroundColor: '#fff', color: '#000' },
  },
  dark: {
    container: { backgroundColor: '#121212' },
    input: { backgroundColor: '#1e1e1e', color: '#fff', borderColor: '#333' },
  }
});