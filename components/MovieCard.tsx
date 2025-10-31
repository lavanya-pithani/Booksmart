import React from 'react';
import { Link } from 'react-router-dom';
import { Movie } from '../types';

interface MovieCardProps {
  movie: Movie;
}

const MovieCard: React.FC<MovieCardProps> = ({ movie }) => {
  const shortDescription = movie.description.length > 100
    ? movie.description.substring(0, 97) + '...'
    : movie.description;

  return (
    <Link to={`/movie/${movie.id}`} className="block group h-full">
      <div className="bg-secondary rounded-lg overflow-hidden shadow-lg transform transition-all duration-300 group-hover:scale-105 group-hover:shadow-2xl flex flex-col h-full">
        <div className="relative">
          <img
            src={movie.posterUrl}
            alt={movie.title}
            className="w-full h-96 object-cover"
          />
          <div className="absolute top-2 right-2 bg-highlight/90 text-white text-sm font-bold px-2 py-1 rounded-md flex items-center">
             <svg className="w-4 h-4 text-yellow-300 mr-1" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path></svg>
            {movie.rating}
          </div>
        </div>
        <div className="p-4 flex flex-col flex-grow">
          <h3 className="text-lg font-bold text-white mb-1">{movie.title} ({movie.releaseYear})</h3>
          <p className="text-sm text-text_secondary mb-2">{movie.genre.join(', ')}</p>
          <p className="text-xs text-text_secondary flex-grow">
            {shortDescription}
          </p>
        </div>
      </div>
    </Link>
  );
};

export default MovieCard;