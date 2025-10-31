
import React from 'react';

interface SeatProps {
  seatNumber: number;
  displayNumber: string;
  isBooked: boolean;
  isSelected: boolean;
  onSelect: (seatNumber: number) => void;
}

const Seat: React.FC<SeatProps> = ({ seatNumber, displayNumber, isBooked, isSelected, onSelect }) => {
  const baseClasses = 'w-8 h-8 rounded-t-lg text-xs font-bold flex items-center justify-center transition-all duration-200 ease-in-out';
  
  const stateClasses = isBooked
    ? 'bg-gray-600 cursor-not-allowed text-gray-400'
    : isSelected
    ? 'bg-highlight text-primary scale-110 shadow-lg ring-2 ring-offset-2 ring-offset-secondary ring-highlight'
    : 'bg-accent text-white hover:bg-highlight/80 hover:scale-105';

  return (
    <button
      onClick={() => onSelect(seatNumber)}
      disabled={isBooked}
      className={`${baseClasses} ${stateClasses}`}
      aria-label={`Seat ${displayNumber}`}
    >
      {displayNumber}
    </button>
  );
};

interface SeatLayoutProps {
  totalSeats: number;
  bookedSeats: number[];
  selectedSeats: number[];
  onSeatSelect: (seat: number) => void;
}

const SeatLayout: React.FC<SeatLayoutProps> = ({ totalSeats, bookedSeats, selectedSeats, onSeatSelect }) => {
  const seatsPerRow = 10;
  const aisleAfterSeats = [3, 7]; // Add an aisle after the 3rd and 7th seat in each row

  const renderSeatsWithAisles = () => {
    const seatElements: React.ReactNode[] = [];
    for (let i = 0; i < totalSeats; i++) {
      const seatNumber = i + 1;
      const row = String.fromCharCode(65 + Math.floor(i / seatsPerRow));
      const seatInRow = (i % seatsPerRow) + 1;
      const displayNumber = `${row}${seatInRow}`;
      
      seatElements.push(
        <Seat
          key={seatNumber}
          seatNumber={seatNumber}
          displayNumber={displayNumber}
          isBooked={bookedSeats.includes(seatNumber)}
          isSelected={selectedSeats.includes(seatNumber)}
          onSelect={onSeatSelect}
        />
      );

      if (aisleAfterSeats.includes(seatInRow)) {
        seatElements.push(<div key={`aisle-${i}`} className="w-8 h-8" aria-hidden="true" />);
      }
    }
    return seatElements;
  };

  return (
    <div className="flex flex-col items-center p-4 bg-secondary rounded-lg">
      <div className="w-full max-w-xl text-center py-2 bg-gray-800 rounded-b-lg mb-8 text-sm tracking-widest text-text_secondary shadow-lg">
        SCREEN
      </div>
      <div className="grid grid-cols-12 gap-x-2 gap-y-3">
        {renderSeatsWithAisles()}
      </div>
      <div className="mt-6 flex space-x-4 text-sm text-text_secondary">
        <div className="flex items-center space-x-2">
          <div className="w-4 h-4 rounded bg-accent"></div>
          <span>Available</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-4 h-4 rounded bg-highlight"></div>
          <span>Selected</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-4 h-4 rounded bg-gray-600"></div>
          <span>Booked</span>
        </div>
      </div>
    </div>
  );
};

export default SeatLayout;