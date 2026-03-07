import React from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';

const MovieList = () => {
  const movies = useSelector((state) => state.movies.searchResults);

  return (
    <div>
      {movies.map(movie => (
        <div key={movie.imdbID}>
          <h3>{movie.Title} ({movie.Year})</h3>
          <img src={movie.Poster} alt={movie.Title} />
          <Link to={/movies/$`{movie.imdbID}`}>Подробнее</Link>
        </div>
      ))}
    </div>
  );
};

export default MovieList;
