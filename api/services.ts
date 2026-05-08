import axios from 'axios';

const API_KEY = process.env.EXPO_PUBLIC_API_KEY;

export const api = axios.create({
  baseURL: 'https://api.themoviedb.org/3',
  params: {
    api_key: API_KEY,
    language: 'pt-BR',
  },
});

export const getPopularMovies = async (page: number) => {
  const response = await api.get('/movie/popular', {
    params: { page },
  });
  return response.data;
};

export const getMovieDetails = async (id: string) => {
  const response = await api.get(`/movie/${id}`, {
    params: { append_to_response: 'credits' },
  });
  return response.data;
};

export const searchMovies = async (query: string, page: number) => {
  const response = await api.get('/search/movie', {
    params: { query, page },
  });
  return response.data;
};