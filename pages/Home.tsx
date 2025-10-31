
import React, { useState, useEffect, useMemo } from 'react';
import { Movie } from '../types';
import { MOCK_MOVIES } from '../constants';
import MovieCard from '../components/MovieCard';

const Home: React.FC = () => {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('');
  const [minRating, setMinRating] = useState(0);

  useEffect(() => {
    // Simulate API call
    const fetchMovies = async () => {
      setLoading(true);
      await new Promise(resolve => setTimeout(resolve, 500));
      setMovies(MOCK_MOVIES);
      setLoading(false);
    };

    fetchMovies();
  }, []);

  const allGenres = useMemo(() => {
    const genres = new Set<string>();
    MOCK_MOVIES.forEach(movie => movie.genre.forEach(g => genres.add(g)));
    return Array.from(genres).sort();
  }, []);

  const filteredMovies = useMemo(() => {
    return movies.filter(movie => {
      const matchesSearch = movie.title.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesGenre = selectedGenre ? movie.genre.includes(selectedGenre) : true;
      const matchesRating = movie.rating >= minRating;
      return matchesSearch && matchesGenre && matchesRating;
    });
  }, [movies, searchQuery, selectedGenre, minRating]);

  if (loading) {
    return <div className="text-center text-xl text-text_secondary">Loading movies...</div>;
  }

  return (
    <div>
      <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
        <h1 className="text-3xl font-bold text-highlight shrink-0">Now Showing</h1>
        <div className="flex flex-col sm:flex-row items-center gap-4 w-full md:w-auto">
          <input
            type="text"
            placeholder="Search for a movie..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="w-full md:w-64 px-4 py-2 bg-accent border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-highlight text-white"
          />
          <select
            value={selectedGenre}
            onChange={e => setSelectedGenre(e.target.value)}
            className="w-full sm:w-auto px-4 py-2 bg-accent border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-highlight text-white"
          >
            <option value="">All Genres</option>
            {allGenres.map(genre => <option key={genre} value={genre}>{genre}</option>)}
          </select>
          <select
            value={minRating}
            onChange={e => setMinRating(Number(e.target.value))}
            className="w-full sm:w-auto px-4 py-2 bg-accent border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-highlight text-white"
          >
            <option value="0">All Ratings</option>
            <option value="9">9+ Stars</option>
            <option value="8">8+ Stars</option>
            <option value="7">7+ Stars</option>
            <option value="6">6+ Stars</option>
          </select>
        </div>
      </div>
      
      {filteredMovies.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {filteredMovies.map(movie => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <h2 className="text-2xl font-semibold text-white">No Movies Found</h2>
          <p className="text-text_secondary mt-2">Try adjusting your search or filter criteria.</p>
        </div>
      )}
    </div>
  );
};

export default Home;