import { Link, useLocation } from 'react-router-dom';
import { Activity, Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Find Doctor', path: '/search' },
    { name: 'For Doctors', path: '/doctor-register' },
    { name: 'Appointments', path: '/appointments' },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="fixed w-full z-50 glass">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex items-center gap-2">
              <Activity className="h-8 w-8 text-secondary" />
              <span className="text-xl font-bold text-primary">MediConnect AI</span>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`${
                  isActive(link.path)
                    ? 'text-secondary font-semibold'
                    : 'text-slate-600 hover:text-primary'
                } transition-colors duration-200`}
              >
                {link.name}
              </Link>
            ))}
            <button className="bg-primary hover:bg-primary-light text-white px-4 py-2 rounded-lg transition-colors">
              Login
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-slate-600 hover:text-primary focus:outline-none"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden glass border-t border-slate-100">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setIsMenuOpen(false)}
                className={`${
                  isActive(link.path)
                    ? 'bg-primary/5 text-primary font-semibold'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-primary'
                } block px-3 py-2 rounded-md text-base`}
              >
                {link.name}
              </Link>
            ))}
            <button className="w-full text-left bg-primary text-white px-3 py-2 rounded-md font-medium mt-4">
              Login
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
