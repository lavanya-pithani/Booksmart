import React, { useState, useEffect, FormEvent } from 'react';
// FIX: Import the 'Booking' type to be used in the ViewBookings component.
import { Movie, Booking } from '../types';
import { MOCK_MOVIES, MOCK_BOOKINGS, MOCK_USERS, MOCK_SHOWTIMES } from '../constants';
import Modal from '../components/Modal';
import { useToast } from '../contexts/ToastContext';

const AdminDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState('movies');

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6 text-highlight">Admin Dashboard</h1>
      <div className="flex border-b border-accent mb-6">
        <button
          onClick={() => setActiveTab('movies')}
          className={`px-4 py-2 text-lg font-semibold transition-colors ${activeTab === 'movies' ? 'text-highlight border-b-2 border-highlight' : 'text-text_secondary'}`}
        >
          Manage Movies
        </button>
        <button
          onClick={() => setActiveTab('bookings')}
          className={`px-4 py-2 text-lg font-semibold transition-colors ${activeTab === 'bookings' ? 'text-highlight border-b-2 border-highlight' : 'text-text_secondary'}`}
        >
          View Bookings
        </button>
      </div>
      <div>
        {activeTab === 'movies' && <ManageMovies />}
        {activeTab === 'bookings' && <ViewBookings />}
      </div>
    </div>
  );
};

// Movie Form Component for Add/Edit
interface MovieFormProps {
    movie: Partial<Movie> | null;
    onSave: (movie: Movie) => void;
    onCancel: () => void;
}

const MovieForm: React.FC<MovieFormProps> = ({ movie, onSave, onCancel }) => {
    const [formData, setFormData] = useState({
        title: movie?.title || '',
        genre: movie?.genre?.join(', ') || '',
        duration: movie?.duration || 0,
        rating: movie?.rating || 0,
        cast: movie?.cast?.join(', ') || '',
        description: movie?.description || '',
        posterUrl: movie?.posterUrl || 'https://picsum.photos/seed/newmovie/400/600',
        releaseYear: movie?.releaseYear || new Date().getFullYear(),
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value, type } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'number' ? parseFloat(value) || 0 : value,
        }));
    };

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        const finalMovie: Movie = {
            id: movie?.id || `movie-${Date.now()}`,
            ...formData,
            genre: formData.genre.split(',').map(g => g.trim()),
            cast: formData.cast.split(',').map(c => c.trim()),
        };
        onSave(finalMovie);
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input name="title" value={formData.title} onChange={handleChange} placeholder="Title" required className="bg-accent p-2 rounded-md w-full" />
                <input name="releaseYear" type="number" value={formData.releaseYear} onChange={handleChange} placeholder="Release Year" required className="bg-accent p-2 rounded-md w-full" />
                <input name="duration" type="number" value={formData.duration} onChange={handleChange} placeholder="Duration (mins)" required className="bg-accent p-2 rounded-md w-full" />
                <input name="rating" type="number" step="0.1" value={formData.rating} onChange={handleChange} placeholder="Rating" required className="bg-accent p-2 rounded-md w-full" />
            </div>
            <input name="genre" value={formData.genre} onChange={handleChange} placeholder="Genres (comma-separated)" required className="bg-accent p-2 rounded-md w-full" />
            <input name="cast" value={formData.cast} onChange={handleChange} placeholder="Cast (comma-separated)" required className="bg-accent p-2 rounded-md w-full" />
            <textarea name="description" value={formData.description} onChange={handleChange} placeholder="Description" required className="bg-accent p-2 rounded-md w-full h-24" />
            <div className="flex justify-end space-x-4 pt-4">
              <button type="button" onClick={onCancel} className="bg-gray-600 text-white px-4 py-2 rounded-md hover:bg-gray-700 transition-colors">Cancel</button>
              <button type="submit" className="bg-highlight text-primary font-bold px-4 py-2 rounded-md transition-all filter hover:brightness-90">Save Movie</button>
            </div>
        </form>
    );
};


const ManageMovies: React.FC = () => {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingMovie, setEditingMovie] = useState<Partial<Movie> | null>(null);
  const { addToast } = useToast();

  useEffect(() => {
    setMovies(MOCK_MOVIES);
  }, []);
  
  const handleAddMovie = () => {
      setEditingMovie(null);
      setIsModalOpen(true);
  };

  const handleEditMovie = (movie: Movie) => {
      setEditingMovie(movie);
      setIsModalOpen(true);
  };

  const handleDeleteMovie = (movieId: string) => {
      if(window.confirm('Are you sure you want to delete this movie?')) {
        const newMovies = movies.filter(m => m.id !== movieId);
        setMovies(newMovies);
        // In real app, you'd update the source MOCK_MOVIES
        const movieIndex = MOCK_MOVIES.findIndex(m => m.id === movieId);
        if (movieIndex > -1) {
            MOCK_MOVIES.splice(movieIndex, 1);
        }
        addToast('Movie deleted successfully!', 'success');
      }
  };

  const handleSaveMovie = (movie: Movie) => {
      let newMovies;
      if (editingMovie?.id) { // Editing
        newMovies = movies.map(m => m.id === movie.id ? movie : m);
        const movieIndex = MOCK_MOVIES.findIndex(m => m.id === movie.id);
        if (movieIndex > -1) MOCK_MOVIES[movieIndex] = movie;
        addToast('Movie updated successfully!', 'success');
      } else { // Adding
        newMovies = [...movies, movie];
        MOCK_MOVIES.push(movie);
        addToast('Movie added successfully!', 'success');
      }
      setMovies(newMovies);
      setIsModalOpen(false);
      setEditingMovie(null);
  };

  return (
    <div className="bg-secondary p-4 rounded-lg">
        <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl text-white">Movies List</h2>
            <button onClick={handleAddMovie} className="bg-highlight text-primary font-bold px-4 py-2 rounded-md transition-all filter hover:brightness-90">Add Movie</button>
        </div>
      <div className="overflow-x-auto">
        <table className="min-w-full">
          <thead className="bg-accent">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-text_secondary uppercase tracking-wider">Title</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-text_secondary uppercase tracking-wider">Genre</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-text_secondary uppercase tracking-wider">Duration</th>
              <th className="px-6 py-3 text-right text-xs font-medium text-text_secondary uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-accent">
            {movies.map(movie => (
              <tr key={movie.id}>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-white">{movie.title}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-text_secondary">{movie.genre.join(', ')}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-text_secondary">{movie.duration} min</td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                  <button onClick={() => handleEditMovie(movie)} className="text-blue-400 hover:text-blue-600 mr-4">Edit</button>
                  <button onClick={() => handleDeleteMovie(movie.id)} className="text-red-400 hover:text-red-600">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Modal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingMovie ? 'Edit Movie' : 'Add New Movie'}
      >
        <MovieForm
            movie={editingMovie}
            onSave={handleSaveMovie}
            onCancel={() => setIsModalOpen(false)}
        />
      </Modal>
    </div>
  );
};

const ViewBookings: React.FC = () => {
    const [bookings, setBookings] = useState<(Booking & {userName: string; movieTitle: string})[]>([]);

    useEffect(() => {
        const enrichedBookings = MOCK_BOOKINGS.map(b => {
            const user = MOCK_USERS.find(u => u.id === b.userId);
            const showtime = MOCK_SHOWTIMES.find(st => st.id === b.showtimeId);
            const movie = MOCK_MOVIES.find(m => m.id === showtime?.movieId);
            return {
                ...b,
                userName: user?.name || 'N/A',
                movieTitle: movie?.title || 'N/A'
            };
        });
        setBookings(enrichedBookings);
    }, []);

    return (
    <div className="bg-secondary p-4 rounded-lg">
      <h2 className="text-xl text-white mb-4">All User Bookings</h2>
      <div className="overflow-x-auto">
        <table className="min-w-full">
          <thead className="bg-accent">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-text_secondary uppercase tracking-wider">Booking ID</th>
              <th className="px-6 py-3 text-left text-xs font--medium text-text_secondary uppercase tracking-wider">User</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-text_secondary uppercase tracking-wider">Movie</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-text_secondary uppercase tracking-wider">Seats</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-text_secondary uppercase tracking-wider">Total Price</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-accent">
            {bookings.map(booking => (
              <tr key={booking.id}>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-white">{booking.id}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-text_secondary">{booking.userName}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-text_secondary">{booking.movieTitle}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-text_secondary">{booking.seats.join(', ')}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-text_secondary">₹{booking.totalPrice}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default AdminDashboard;