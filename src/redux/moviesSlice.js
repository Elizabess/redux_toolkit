import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

export const fetchMovies = createAsyncThunk(
  'movies/fetchMovies',
  async (query) => {
    const response = await axios.get('https://www.omdbapi.com', {
      params: {
        apikey: '64405bd2',
        s: query,
      },
    });
    return response.data.Search || [];
  }
);

export const fetchMovieDetails = createAsyncThunk(
  'movies/fetchMovieDetails',
  async (id) => {
    const response = await axios.get('https://www.omdbapi.com', {
      params: {
        apikey: '64405bd2',
        i: id,
      },
    });
    return response.data;
  }
);

const moviesSlice = createSlice({
  name: 'movies',
  initialState: {
    searchResults: [],
    selectedMovie: null,
    favorites: [],
    loading: false,
  },
  reducers: {
    setSelectedMovie(state, action) {
      state.selectedMovie = action.payload;
    },
    addToFavorites(state, action) {
      state.favorites.push(action.payload);
    },
    removeFromFavorites(state, action) {
      state.favorites = state.favorites.filter(movie => movie.imdbID !== action.payload.imdbID);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchMovies.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchMovies.fulfilled, (state, action) => {
        state.loading = false;
        state.searchResults = action.payload;
      })
      .addCase(fetchMovies.rejected, (state) => {
        state.loading = false;
      })
      .addCase(fetchMovieDetails.fulfilled, (state, action) => {
        state.selectedMovie = action.payload;
      });
  },
});

export const { setSelectedMovie, addToFavorites, removeFromFavorites } = moviesSlice.actions;
export default moviesSlice.reducer;
