import AsyncStorage from '@react-native-async-storage/async-storage';
import { Movie } from '../types/movie';

const FAVORITES_KEY = '@movies_favorites';

export const saveFavorite = async (movie: Movie) => {
  try {
    const stored = await AsyncStorage.getItem(FAVORITES_KEY);
    const favorites: Movie[] = stored ? JSON.parse(stored) : [];
    
    const isAlreadyFavorite = favorites.some(fav => fav.id === movie.id);
    
    if (!isAlreadyFavorite) {
      const newFavorites = [...favorites, movie];
      await AsyncStorage.setItem(FAVORITES_KEY, JSON.stringify(newFavorites));
    }
  } catch (error) {
    console.error("Erro ao salvar favorito:", error);
  }
};

export const removeFavorite = async (movieId: number) => {
  try {
    const stored = await AsyncStorage.getItem(FAVORITES_KEY);
    if (stored) {
      const favorites: Movie[] = JSON.parse(stored);
      const newFavorites = favorites.filter(fav => fav.id !== movieId);
      await AsyncStorage.setItem(FAVORITES_KEY, JSON.stringify(newFavorites));
    }
  } catch (error) {
    console.error("Erro ao remover favorito:", error);
  }
};

export const getFavorites = async (): Promise<Movie[]> => {
  try {
    const stored = await AsyncStorage.getItem(FAVORITES_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error("Erro ao buscar favoritos:", error);
    return [];
  }
};