export interface User {
  id: string;
  name: string;
  email: string;
  role: 'user' | 'admin';
}

export interface Movie {
  id: string;
  title: string;
  genre: string[];
  duration: number; // in minutes
  rating: number;
  cast: string[];
  description: string;
  posterUrl: string;
  releaseYear: number;
}

export interface Theater {
  id: string;
  name: string;
  location: string;
}

export interface Showtime {
  id: string;
  movieId: string;
  theaterId: string;
  date: string; // YYYY-MM-DD
  time: string; // HH:MM
  totalSeats: number;
  bookedSeats: number[];
}

export interface Booking {
  id: string;
  userId: string;
  showtimeId: string;
  seats: number[];
  totalPrice: number;
  bookingDate: string; // ISO string
}