
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Navbar = () => {
  const token = localStorage.getItem('token');
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
    window.location.reload();
  };

  return (
    // A simple header with a bottom border
    <header className="border-b border-zinc-800">
      <div className="container mx-auto max-w-3xl p-4 flex justify-between items-center">
        <Link to="/" className="text-xl font-semibold tracking-tight">
          Habit Tracker
        </Link>
        {token && (
          <button
            onClick={handleLogout}
            className="text-sm text-zinc-400 hover:text-white transition-colors"
          >
            Logout
          </button>
        )}
      </div>
    </header>
  );
};

export default Navbar;