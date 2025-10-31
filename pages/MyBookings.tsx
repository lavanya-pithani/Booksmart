
import React, { useEffect, useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Booking, Movie, Showtime, Theater } from '../types';
import { MOCK_BOOKINGS, MOCK_MOVIES, MOCK_SHOWTIMES, MOCK_THEATERS } from '../constants';

interface EnrichedBooking extends Booking {
  movieTitle: string;
  moviePoster: string;
  theaterName: string;
  showtimeDate: string;
  showtimeTime: string;
}

const MyBookings: React.FC = () => {
  const { user } = useAuth();
  const [bookings, setBookings] = useState<EnrichedBooking[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBookings = async () => {
      if (!user) return;
      setLoading(true);
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const userBookings = MOCK_BOOKINGS.filter(b => b.userId === user.id);
      
      const enrichedBookings = userBookings.map(booking => {
        const showtime = MOCK_SHOWTIMES.find(st => st.id === booking.showtimeId);
        const movie = MOCK_MOVIES.find(m => m.id === showtime?.movieId);
        const theater = MOCK_THEATERS.find(t => t.id === showtime?.theaterId);
        
        return {
          ...booking,
          movieTitle: movie?.title || 'Unknown Movie',
          moviePoster: movie?.posterUrl || '',
          theaterName: theater?.name || 'Unknown Theater',
          showtimeDate: showtime?.date || 'N/A',
          showtimeTime: showtime?.time || 'N/A',
        };
      });

      setBookings(enrichedBookings.sort((a,b) => new Date(b.bookingDate).getTime() - new Date(a.bookingDate).getTime()));
      setLoading(false);
    };

    fetchBookings();
  }, [user]);

  if (loading) {
    return <div className="text-center text-xl text-text_secondary">Loading your bookings...</div>;
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6 text-highlight">My Bookings</h1>
      {bookings.length === 0 ? (
        <p className="text-text_secondary">You have no bookings yet.</p>
      ) : (
        <div className="space-y-6">
          {bookings.map(booking => (
            <div key={booking.id} className="bg-secondary p-4 rounded-lg shadow-lg flex flex-col md:flex-row gap-4">
              <img src={booking.moviePoster} alt={booking.movieTitle} className="w-full md:w-32 h-48 object-cover rounded-md"/>
              <div className="flex-grow">
                <h2 className="text-2xl font-bold text-white">{booking.movieTitle}</h2>
                <p className="text-text_secondary">{booking.theaterName}</p>
                <p className="text-text_secondary">{booking.showtimeDate} at {booking.showtimeTime}</p>
                <div className="mt-2">
                  <span className="font-semibold text-white">Seats: </span>
                  <span className="text-text_secondary">{booking.seats.join(', ')}</span>
                </div>
                <div className="mt-1">
                  <span className="font-semibold text-white">Total Price: </span>
                  <span className="text-text_secondary">₹{booking.totalPrice}</span>
                </div>
                 <div className="mt-4 pt-2 border-t border-accent text-sm text-gray-400">
                    <p>Booking ID: {booking.id}</p>
                    <p>Booked on: {new Date(booking.bookingDate).toLocaleString()}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyBookings;