
import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const Header: React.FC = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `px-3 py-2 rounded-md text-sm font-bold transition-colors ${
      isActive ? 'bg-highlight text-primary' : 'text-text_secondary hover:bg-accent hover:text-text_primary'
    }`;

  return (
    <header className="bg-secondary shadow-lg">
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex-shrink-0">
            <NavLink to="/" className="text-2xl font-bold text-highlight">
              CineBook
            </NavLink>
          </div>
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              <NavLink to="/" className={navLinkClass}>
                Home
              </NavLink>
              {user && (
                <>
                  <NavLink to="/bookings" className={navLinkClass}>
                    My Bookings
                  </NavLink>
                  <NavLink to="/profile" className={navLinkClass}>
                    Profile
                  </NavLink>
                </>
              )}
              {user?.role === 'admin' && (
                <NavLink to="/admin" className={navLinkClass}>
                  Admin Dashboard
                </NavLink>
              )}
            </div>
          </div>
          <div className="hidden md:block">
            {user ? (
              <div className="flex items-center space-x-4">
                <span className="text-text_secondary">Welcome, {user.name}</span>
                <button
                  onClick={handleLogout}
                  className="bg-highlight text-primary font-bold px-3 py-2 rounded-md text-sm transition-all filter hover:brightness-90"
                >
                  Logout
                </button>
              </div>
            ) : (
              <NavLink to="/login" className={navLinkClass}>
                Login / Register
              </NavLink>
            )}
          </div>
          {/* Mobile menu button can be added here if needed */}
        </div>
      </nav>
    </header>
  );
};

export default Header;