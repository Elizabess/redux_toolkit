// src/components/Favorites.jsx
import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { removeFromFavorites } from '../redux/moviesSlice';
import { Link } from 'react-router-dom';

const Favorites = () => {
  const dispatch = useDispatch();
  const favorites = useSelector((state) => state.movies.favorites);

  const handleRemoveFromFavorites = (movie) => {
    dispatch(removeFromFavorites(movie));
  };

  return (
    <div>
      <h2>Избранные фильмы</h2>
      {favorites.length === 0 ? (
        <p>У вас нет избранных фильмов.</p>
      ) : (
        <ul>
          {favorites.map(movie => (
            <li key={movie.imdbID}>
              <h3>{movie.Title} ({movie.Year})</h3>
              <img src={movie.Poster} alt={movie.Title} />
              <Link to={`/movies/${movie.imdbID}`}>Подробнее</Link>
              <button onClick={() => handleRemoveFromFavorites(movie)}>
                Удалить из избранного
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Favorites;
