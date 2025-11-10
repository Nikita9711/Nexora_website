import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm shadow-sm z-50">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link to="/" className="flex items-center space-x-2">
            <div className="text-2xl font-bold text-slate-900">
              NEXORA<span className="text-blue-600">TECH</span>
            </div>
          </Link>

          <div className="hidden md:flex items-center space-x-8">
            <Link
              to="/"
              className={`text-sm font-medium transition-colors ${
                isActive('/') ? 'text-blue-600' : 'text-slate-700 hover:text-blue-600'
              }`}
            >
              Home
            </Link>
            <Link
              to="/about"
              className={`text-sm font-medium transition-colors ${
                isActive('/about') ? 'text-blue-600' : 'text-slate-700 hover:text-blue-600'
              }`}
            >
              About Us
            </Link>
            <a
              href="mailto:aparna@nexoratechsolutions.com"
              className="px-6 py-2.5 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors"
            >
              Let's Talk
            </a>
          </div>

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 text-slate-700"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden py-4 space-y-4 border-t">
            <Link
              to="/"
              onClick={() => setIsMenuOpen(false)}
              className={`block text-sm font-medium ${
                isActive('/') ? 'text-blue-600' : 'text-slate-700'
              }`}
            >
              Home
            </Link>
            <Link
              to="/about"
              onClick={() => setIsMenuOpen(false)}
              className={`block text-sm font-medium ${
                isActive('/about') ? 'text-blue-600' : 'text-slate-700'
              }`}
            >
              About Us
            </Link>
            <a
              href="mailto:aparna@nexoratechsolutions.com"
              className="block w-full px-6 py-2.5 bg-blue-600 text-white text-sm font-medium rounded-lg text-center"
            >
              Let's Talk
            </a>
          </div>
        )}
      </nav>
    </header>
  );
}

