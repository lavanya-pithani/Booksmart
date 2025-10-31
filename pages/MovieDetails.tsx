import React, { useEffect, useState, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Movie, Showtime, Theater } from '../types';
import { MOCK_MOVIES, MOCK_SHOWTIMES, MOCK_THEATERS } from '../constants';
import { useAuth } from '../contexts/AuthContext';

const MovieDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  
  const [movie, setMovie] = useState<Movie | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedDate, setSelectedDate] = useState('');

  // Memoize theaters map for performance
  const theatersMap = useMemo(() => MOCK_THEATERS.reduce((acc, theater) => {
    acc[theater.id] = theater;
    return acc;
  }, {} as Record<string, Theater>), []);

  // Memoize movie's showtimes for performance
  const movieShowtimes = useMemo(() => MOCK_SHOWTIMES.filter(st => st.movieId === id), [id]);

  // Generate date options for the next 7 days
  const dateOptions = useMemo(() => {
    const options = [];
    for (let i = 0; i < 7; i++) {
      const date = new Date();
      date.setDate(date.getDate() + i);
      options.push({
        value: date.toISOString().split('T')[0],
        label: i === 0 ? 'Today' : i === 1 ? 'Tomorrow' : date.toLocaleDateString('en-US', { weekday: 'short' }),
        fullDate: date.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })
      });
    }
    return options;
  }, []);

  useEffect(() => {
    // Simulate API call
    const fetchData = async () => {
      setLoading(true);
      await new Promise(resolve => setTimeout(resolve, 300));
      const foundMovie = MOCK_MOVIES.find(m => m.id === id);
      setMovie(foundMovie || null);
      if (dateOptions.length > 0) {
        setSelectedDate(dateOptions[0].value);
      }
      setLoading(false);
    };

    fetchData();
  }, [id, dateOptions]);
  
  const handleBookClick = (showtimeId: string) => {
      if(!user) {
          navigate('/login');
          return;
      }
      navigate(`/book/${showtimeId}`);
  };

  const showtimesByDate = useMemo(() => {
    return movieShowtimes.filter(st => st.date === selectedDate);
  }, [movieShowtimes, selectedDate]);

  const showtimesByTheater = useMemo(() => {
    return showtimesByDate.reduce((acc, st) => {
        if (!acc[st.theaterId]) {
            acc[st.theaterId] = [];
        }
        acc[st.theaterId].push(st);
        return acc;
    }, {} as Record<string, Showtime[]>);
  }, [showtimesByDate]);

  if (loading) {
    return <div className="text-center text-xl text-text_secondary">Loading movie details...</div>;
  }

  if (!movie) {
    return <div className="text-center text-xl text-red-500">Movie not found.</div>;
  }
  
  const selectedDateInfo = dateOptions.find(d => d.value === selectedDate);

  return (
    <div className="p-4">
      <div className="flex flex-col md:flex-row gap-8">
        <div className="md:w-1/3">
          <img src={movie.posterUrl} alt={movie.title} className="rounded-lg w-full shadow-lg" />
        </div>
        <div className="md:w-2/3 text-white">
          <h1 className="text-4xl font-bold mb-2 text-highlight">{movie.title}</h1>
          <div className="flex items-center space-x-4 mb-4 text-text_secondary">
            <span>{movie.duration} min</span>
            <span>|</span>
            <span>{movie.genre.join(', ')}</span>
            <span>|</span>
            <span className="flex items-center">
              <svg className="w-4 h-4 text-yellow-400 mr-1" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path></svg>
              {movie.rating}
            </span>
          </div>
          <p className="text-text_secondary mb-6">{movie.description}</p>
          <div className="mb-6">
            <h3 className="text-xl font-semibold mb-2">Cast</h3>
            <p className="text-text_secondary">{movie.cast.join(', ')}</p>
          </div>
        </div>
      </div>

      <div className="mt-10">
        <h2 className="text-2xl font-bold text-highlight">Showtimes</h2>
        <div className="flex space-x-2 bg-secondary p-2 rounded-lg my-4 overflow-x-auto">
            {dateOptions.map(date => (
                <button
                    key={date.value}
                    onClick={() => setSelectedDate(date.value)}
                    className={`px-4 py-2 rounded-md font-semibold transition-colors text-sm whitespace-nowrap ${selectedDate === date.value ? 'bg-highlight text-primary' : 'bg-accent text-text_secondary hover:bg-accent/70'}`}
                >
                    {date.label}
                </button>
            ))}
        </div>
        
        {selectedDateInfo && <p className="text-lg text-text_secondary font-semibold mb-4">{selectedDateInfo.fullDate}</p>}

        {Object.keys(showtimesByTheater).length > 0 ? (
          <div className="space-y-4">
            {Object.entries(showtimesByTheater).map(([theaterId, theaterShowtimes]) => {
                const theater = theatersMap[theaterId];
                if (!theater) return null;

                return (
                <div key={theater.id} className="bg-secondary p-4 rounded-lg">
                    <h3 className="text-xl font-bold text-white">{theater.name} - <span className="text-sm font-normal text-text_secondary">{theater.location}</span></h3>
                    <div className="flex flex-wrap gap-3 mt-4">
                    {theaterShowtimes.sort((a,b) => a.time.localeCompare(b.time)).map(st => (
                        <button
                        key={st.id}
                        onClick={() => handleBookClick(st.id)}
                        className="bg-accent text-white font-semibold py-2 px-5 rounded-lg hover:bg-highlight hover:text-primary transition-colors duration-200"
                        >
                        {st.time}
                        </button>
                    ))}
                    </div>
                </div>
                )
            })}
          </div>
        ) : (
          <div className="text-center py-10 bg-secondary rounded-lg">
            <p className="text-xl text-text_secondary">No showtimes available for this movie on the selected day.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default MovieDetails;
