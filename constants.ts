import { User, Movie, Theater, Showtime, Booking } from './types';

export const MOCK_USERS: User[] = [
  { id: 'user-1', name: 'John Doe', email: 'user@example.com', role: 'user' },
  { id: 'admin-1', name: 'Admin', email: 'admin@example.com', role: 'admin' },
];

export const MOCK_MOVIES: Movie[] = [
  {
    id: 'movie-1',
    title: 'Inception',
    genre: ['Sci-Fi', 'Action', 'Thriller'],
    duration: 148,
    rating: 8.8,
    cast: ['Leonardo DiCaprio', 'Joseph Gordon-Levitt', 'Elliot Page'],
    description: 'A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.',
    posterUrl: 'https://picsum.photos/seed/inception/400/600',
    releaseYear: 2010,
  },
  {
    id: 'movie-2',
    title: 'The Dark Knight',
    genre: ['Action', 'Crime', 'Drama'],
    duration: 152,
    rating: 9.0,
    cast: ['Christian Bale', 'Heath Ledger', 'Aaron Eckhart'],
    description: 'When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.',
    posterUrl: 'https://picsum.photos/seed/darkknight/400/600',
    releaseYear: 2008,
  },
    {
    id: 'movie-3',
    title: 'Interstellar',
    genre: ['Sci-Fi', 'Adventure', 'Drama'],
    duration: 169,
    rating: 8.6,
    cast: ['Matthew McConaughey', 'Anne Hathaway', 'Jessica Chastain'],
    description: "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival.",
    posterUrl: 'https://picsum.photos/seed/interstellar/400/600',
    releaseYear: 2014,
  },
   {
    id: 'movie-4',
    title: 'The Matrix',
    genre: ['Action', 'Sci-Fi'],
    duration: 136,
    rating: 8.7,
    cast: ['Keanu Reeves', 'Laurence Fishburne', 'Carrie-Anne Moss'],
    description: 'A computer hacker learns from mysterious rebels about the true nature of his reality and his role in the war against its controllers.',
    posterUrl: 'https://picsum.photos/seed/matrix/400/600',
    releaseYear: 1999,
  },
   {
    id: 'movie-5',
    title: 'Pulp Fiction',
    genre: ['Crime', 'Drama'],
    duration: 154,
    rating: 8.9,
    cast: ['John Travolta', 'Uma Thurman', 'Samuel L. Jackson'],
    description: 'The lives of two mob hitmen, a boxer, a gangster and his wife, and a pair of diner bandits intertwine in four tales of violence and redemption.',
    posterUrl: 'https://picsum.photos/seed/pulpfiction/400/600',
    releaseYear: 1994,
  },
  {
    id: 'movie-6',
    title: 'Forrest Gump',
    genre: ['Drama', 'Romance'],
    duration: 142,
    rating: 8.8,
    cast: ['Tom Hanks', 'Robin Wright', 'Gary Sinise'],
    description: 'The presidencies of Kennedy and Johnson, the Vietnam War, the Watergate scandal and other historical events unfold from the perspective of an Alabama man with an IQ of 75, whose only desire is to be reunited with his childhood sweetheart.',
    posterUrl: 'https://picsum.photos/seed/forrestgump/400/600',
    releaseYear: 1994,
  },
  {
    id: 'movie-7',
    title: 'The Shawshank Redemption',
    genre: ['Drama'],
    duration: 142,
    rating: 9.3,
    cast: ['Tim Robbins', 'Morgan Freeman', 'Bob Gunton'],
    description: 'Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency.',
    posterUrl: 'https://picsum.photos/seed/shawshank/400/600',
    releaseYear: 1994,
  },
  {
    id: 'movie-8',
    title: 'The Godfather',
    genre: ['Crime', 'Drama'],
    duration: 175,
    rating: 9.2,
    cast: ['Marlon Brando', 'Al Pacino', 'James Caan'],
    description: 'The aging patriarch of an organized crime dynasty transfers control of his clandestine empire to his reluctant son.',
    posterUrl: 'https://picsum.photos/seed/godfather/400/600',
    releaseYear: 1972,
  },
  {
    id: 'movie-9',
    title: 'Fight Club',
    genre: ['Drama'],
    duration: 139,
    rating: 8.8,
    cast: ['Brad Pitt', 'Edward Norton', 'Meat Loaf'],
    description: 'An insomniac office worker and a devil-may-care soap maker form an underground fight club that evolves into something much, much more.',
    posterUrl: 'https://picsum.photos/seed/fightclub/400/600',
    releaseYear: 1999,
  },
    {
    id: 'movie-10',
    title: 'Parasite',
    genre: ['Thriller', 'Comedy', 'Drama'],
    duration: 132,
    rating: 8.5,
    cast: ['Song Kang-ho', 'Lee Sun-kyun', 'Cho Yeo-jeong'],
    description: 'Greed and class discrimination threaten the newly formed symbiotic relationship between the wealthy Park family and the destitute Kim clan.',
    posterUrl: 'https://picsum.photos/seed/parasite/400/600',
    releaseYear: 2019,
  },
   {
    id: 'movie-11',
    title: 'Joker',
    genre: ['Crime', 'Drama', 'Thriller'],
    duration: 122,
    rating: 8.4,
    cast: ['Joaquin Phoenix', 'Robert De Niro', 'Zazie Beetz'],
    description: 'In Gotham City, mentally troubled comedian Arthur Fleck is disregarded and mistreated by society. He then embarks on a downward spiral of revolution and bloody crime. This path brings him face-to-face with his alter-ego: the Joker.',
    posterUrl: 'https://picsum.photos/seed/joker/400/600',
    releaseYear: 2019,
  },
   {
    id: 'movie-12',
    title: 'The Lord of the Rings: The Fellowship of the Ring',
    genre: ['Action', 'Adventure', 'Drama', 'Fantasy'],
    duration: 178,
    rating: 8.8,
    cast: ['Elijah Wood', 'Ian McKellen', 'Orlando Bloom'],
    description: 'A meek Hobbit from the Shire and eight companions set out on a journey to destroy the powerful One Ring and save Middle-earth from the Dark Lord Sauron.',
    posterUrl: 'https://picsum.photos/seed/lotr/400/600',
    releaseYear: 2001,
  }
];

export const MOCK_THEATERS: Theater[] = [
  { id: 'theater-1', name: 'Cinema World', location: 'Downtown' },
  { id: 'theater-2', name: 'Movie Palace', location: 'Uptown' },
  { id: 'theater-3', name: 'Grand Cinemax', location: 'Suburbia' },
];

const generateShowtimes = (): Showtime[] => {
  const showtimes: Showtime[] = [];
  const today = new Date();
  const showTimesOfDay = ['14:00', '17:30', '21:00'];
  let showtimeIdCounter = 1;

  for (let day = 0; day < 7; day++) {
    const date = new Date(today);
    date.setDate(today.getDate() + day);
    const dateString = date.toISOString().split('T')[0];

    for (const movie of MOCK_MOVIES) {
      for (const theater of MOCK_THEATERS) {
        // Not all movies play in all theaters every day
        if (Math.random() > 0.3) {
            for (const time of showTimesOfDay) {
                const totalSeats = theater.id === 'theater-2' ? 80 : 60;
                const bookedCount = Math.floor(Math.random() * (totalSeats / 2));
                const bookedSeats: number[] = [];
                while (bookedSeats.length < bookedCount) {
                    const seat = Math.floor(Math.random() * totalSeats) + 1;
                    if (!bookedSeats.includes(seat)) {
                        bookedSeats.push(seat);
                    }
                }
                
                showtimes.push({
                    id: `st-${showtimeIdCounter++}`,
                    movieId: movie.id,
                    theaterId: theater.id,
                    date: dateString,
                    time: time,
                    totalSeats,
                    bookedSeats: bookedSeats.sort((a, b) => a - b),
                });
            }
        }
      }
    }
  }
  return showtimes;
};

export const MOCK_SHOWTIMES: Showtime[] = generateShowtimes();

export let MOCK_BOOKINGS: Booking[] = [];

// Create some initial mock bookings for user-1 if showtimes are available
if (MOCK_SHOWTIMES.length > 2) {
    const firstShowtime = MOCK_SHOWTIMES[0];
    const secondShowtime = MOCK_SHOWTIMES.find(st => st.movieId !== firstShowtime.movieId) || MOCK_SHOWTIMES[1];

    if (firstShowtime) {
        const seats1 = firstShowtime.bookedSeats.slice(0, 2).length > 0 ? firstShowtime.bookedSeats.slice(0, 2) : [1, 2];
        MOCK_BOOKINGS.push({
            id: 'booking-1',
            userId: 'user-1',
            showtimeId: firstShowtime.id,
            seats: seats1,
            totalPrice: seats1.length * 250,
            bookingDate: new Date().toISOString()
        });
    }

    if (secondShowtime) {
        const seats2 = secondShowtime.bookedSeats.slice(0, 3).length > 0 ? secondShowtime.bookedSeats.slice(0, 3) : [5, 6, 7];
        MOCK_BOOKINGS.push({
            id: 'booking-2',
            userId: 'user-1',
            showtimeId: secondShowtime.id,
            seats: seats2,
            totalPrice: seats2.length * 250,
            bookingDate: new Date(Date.now() - 86400000).toISOString() // Yesterday
        });
    }
}
