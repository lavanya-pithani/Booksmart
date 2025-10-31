
import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Movie, Showtime, Theater, Booking as BookingType } from '../types';
import { MOCK_MOVIES, MOCK_SHOWTIMES, MOCK_THEATERS, MOCK_BOOKINGS } from '../constants';
import SeatLayout from '../components/SeatLayout';
import { useAuth } from '../contexts/AuthContext';
import { useToast } from '../contexts/ToastContext';
import Modal from '../components/Modal';

const TICKET_PRICE = 250;

// Helper to convert seat number (e.g., 1) to display format (e.g., "A1")
const getSeatDisplayFormat = (seatNumber: number, seatsPerRow: number = 10): string => {
    if(seatNumber <= 0) return '';
    const row = String.fromCharCode(65 + Math.floor((seatNumber - 1) / seatsPerRow));
    const seatInRow = ((seatNumber - 1) % seatsPerRow) + 1;
    return `${row}${seatInRow}`;
};

const Booking: React.FC = () => {
  const { showtimeId } = useParams<{ showtimeId: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { addToast } = useToast();

  const [showtime, setShowtime] = useState<Showtime | null>(null);
  const [movie, setMovie] = useState<Movie | null>(null);
  const [theater, setTheater] = useState<Theater | null>(null);
  const [selectedSeats, setSelectedSeats] = useState<number[]>([]);
  const [loading, setLoading] = useState(true);
  const [booking, setBooking] = useState(false);
  const [confirmedBooking, setConfirmedBooking] = useState<BookingType | null>(null);


  useEffect(() => {
    // Simulate API call
    const fetchData = async () => {
      setLoading(true);
      await new Promise(resolve => setTimeout(resolve, 500));
      const foundShowtime = MOCK_SHOWTIMES.find(st => st.id === showtimeId);
      if (foundShowtime) {
        setShowtime(foundShowtime);
        const foundMovie = MOCK_MOVIES.find(m => m.id === foundShowtime.movieId);
        setMovie(foundMovie || null);
        const foundTheater = MOCK_THEATERS.find(t => t.id === foundShowtime.theaterId);
        setTheater(foundTheater || null);
      }
      setLoading(false);
    };

    fetchData();
  }, [showtimeId]);

  const handleSeatSelect = (seat: number) => {
    setSelectedSeats(prev =>
      prev.includes(seat) ? prev.filter(s => s !== seat) : [...prev, seat]
    );
  };

  const handleBooking = async () => {
    if (selectedSeats.length === 0) {
      addToast('Please select at least one seat.', 'error');
      return;
    }
    if (!user || !showtime) return;

    setBooking(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const newBooking: BookingType = {
      id: `booking-${Date.now()}`,
      userId: user.id,
      showtimeId: showtime.id,
      seats: selectedSeats,
      totalPrice: selectedSeats.length * TICKET_PRICE,
      bookingDate: new Date().toISOString(),
    };
    MOCK_BOOKINGS.push(newBooking);
    const showtimeIndex = MOCK_SHOWTIMES.findIndex(st => st.id === showtime.id);
    if(showtimeIndex !== -1) {
        MOCK_SHOWTIMES[showtimeIndex].bookedSeats.push(...selectedSeats);
    }
    
    setBooking(false);
    addToast('Booking successful!', 'success');
    setConfirmedBooking(newBooking);
  };

  const handleModalClose = () => {
    setConfirmedBooking(null);
    navigate('/bookings');
  };

  if (loading) {
    return <div className="text-center text-xl text-text_secondary">Loading booking details...</div>;
  }

  if (!showtime || !movie || !theater) {
    return <div className="text-center text-xl text-red-500">Showtime not found.</div>;
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-2 text-highlight">Book Your Seats</h1>
      <p className="text-lg text-text_secondary mb-6">{movie.title} at {theater.name} ({showtime.date} - {showtime.time})</p>
      
      <div className="flex flex-col lg:flex-row gap-8">
        <div className="lg:w-2/3">
          <SeatLayout
            totalSeats={showtime.totalSeats}
            bookedSeats={showtime.bookedSeats}
            selectedSeats={selectedSeats}
            onSeatSelect={handleSeatSelect}
          />
        </div>
        <div className="lg:w-1/3">
          <div className="bg-secondary p-6 rounded-lg shadow-lg">
            <h2 className="text-2xl font-bold text-white mb-4">Booking Summary</h2>
            <div className="space-y-3 text-text_secondary">
              <p><span className="font-semibold text-white">Movie:</span> {movie.title}</p>
              <p><span className="font-semibold text-white">Theater:</span> {theater.name}</p>
              <p><span className="font-semibold text-white">Showtime:</span> {showtime.date} at {showtime.time}</p>
              <p><span className="font-semibold text-white">Selected Seats:</span> {selectedSeats.length > 0 ? selectedSeats.sort((a, b) => a - b).map(s => getSeatDisplayFormat(s, 10)).join(', ') : 'None'}</p>
              <p><span className="font-semibold text-white">Tickets:</span> {selectedSeats.length}</p>
              <hr className="border-accent my-3"/>
              <p className="text-xl font-bold text-white">
                Total Price: ₹{selectedSeats.length * TICKET_PRICE}
              </p>
            </div>
            <button
              onClick={handleBooking}
              disabled={selectedSeats.length === 0 || booking}
              className="mt-6 w-full bg-highlight text-primary font-bold py-3 px-4 rounded-lg transition-all filter hover:brightness-90 disabled:bg-gray-500 disabled:cursor-not-allowed disabled:text-white"
            >
              {booking ? 'Confirming...' : 'Confirm Booking'}
            </button>
          </div>
        </div>
      </div>
      
      <Modal
        isOpen={!!confirmedBooking}
        onClose={handleModalClose}
        title="Booking Confirmed!"
      >
        {confirmedBooking && (
          <div>
            <p className="text-center text-text_secondary mb-6">Your ticket is ready. Thank you for booking with CineBook.</p>
            
            <div className="border-t border-b border-accent py-6">
              <div className="flex flex-col md:flex-row gap-6">
                <img src={movie.posterUrl} alt={movie.title} className="w-32 h-48 object-cover rounded-md mx-auto md:mx-0 shadow-lg"/>
                <div className="flex-grow space-y-2 text-center md:text-left">
                  <h2 className="text-2xl font-bold text-highlight">{movie.title}</h2>
                  <p><span className="font-semibold text-text_secondary">Theater:</span> {theater.name}</p>
                  <p><span className="font-semibold text-text_secondary">Date & Time:</span> {showtime.date} at {showtime.time}</p>
                  <p><span className="font-semibold text-text_secondary">Seats:</span> {confirmedBooking.seats.sort((a, b) => a - b).map(s => getSeatDisplayFormat(s, 10)).join(', ')}</p>
                  <p className="text-xl font-bold pt-2"><span className="font-semibold text-text_secondary">Total Price:</span> ₹{confirmedBooking.totalPrice}</p>
                </div>
              </div>
            </div>

            <div className="text-center mt-6">
              <p className="text-sm text-text_secondary">Booking ID</p>
              <p className="text-lg font-mono bg-accent p-2 rounded-md inline-block tracking-widest mt-1">{confirmedBooking.id}</p>
            </div>

            <div className="mt-8 text-center">
              <button
                onClick={handleModalClose}
                className="w-full max-w-xs bg-highlight text-primary font-bold py-3 px-4 rounded-lg transition-all filter hover:brightness-90"
              >
                View All My Bookings
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default Booking;
