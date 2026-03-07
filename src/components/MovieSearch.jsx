import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { fetchMovies } from '../redux/moviesSlice';

const MovieSearch = () => {
  const [query, setQuery] = useState('');
  const dispatch = useDispatch();

  const handleSearch = () => {
    dispatch(fetchMovies(query));
  };

  return (
    <div>
      <input 
        type="text" 
        value={query} 
        onChange={(e) => setQuery(e.target.value)} 
        placeholder="Поиск фильмов..." 
      />
      <button onClick={handleSearch}>Поиск</button>
    </div>
  );
};

export default MovieSearch;
