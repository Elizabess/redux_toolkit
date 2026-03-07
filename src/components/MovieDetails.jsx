import React, { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchMovieDetails, addToFavorites } from '../redux/moviesSlice';

const MovieDetails = () => {
  const { id } = useParams();
  const dispatch = useDispatch();  const movie = useSelector((state) => state.movies.selectedMovie);

  useEffect(() => {
    dispatch(fetchMovieDetails(id));
  }, [id, dispatch]);

  const handleAddToFavorites = () => {
    if (movie) {
      dispatch(addToFavorites(movie));
    }
  };

  if (!movie) return <div>Загрузка...</div>;

  return (
    <div>
      <h2>{movie.Title} ({movie.Year})</h2>
      <img src={movie.Poster} alt={movie.Title} />
      <p><strong>Жанр:</strong> {movie.Genre}</p>
      <p><strong>Продолжительность:</strong> {movie.Runtime}</p>
      <p><strong>Режиссер:</strong> {movie.Director}</p>
      <p><strong>Актеры:</strong> {movie.Actors}</p>
      <p><strong>Рейтинг:</strong> {movie.imdbRating}</p>
      <button onClick={handleAddToFavorites}>Добавить в избранное</button>
    </div>
  );
};

export default MovieDetails;

