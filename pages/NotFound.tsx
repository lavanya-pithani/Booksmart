
import React from 'react';
import { Link } from 'react-router-dom';

const NotFound: React.FC = () => {
  return (
    <div className="text-center py-20">
      <h1 className="text-6xl font-bold text-highlight">404</h1>
      <p className="text-2xl mt-4 text-text_secondary">Page Not Found</p>
      <p className="mt-2 text-text_secondary">The page you are looking for does not exist.</p>
      <Link
        to="/"
        className="mt-6 inline-block bg-highlight text-primary font-bold py-3 px-6 rounded-lg transition-all filter hover:brightness-90"
      >
        Go to Home
      </Link>
    </div>
  );
};

export default NotFound;