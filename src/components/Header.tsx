import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Zap } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'Servizi', path: '/servizi' },
    { name: 'Chi sono', path: '/chi-siamo' },
    { name: 'Contatti', path: '/contatti' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="fixed top-0 w-full bg-black/10 backdrop-blur-xl border-b border-white/10 z-50">
      <div className="container-premium">
        <div className="flex justify-center items-center py-6 min-h-[88px] space-x-12">
          {/* Logo */}
          <Link to="/" className="flex items-center group flex-shrink-0">
            <img 
              src="/logosenzasfondo.png" 
              alt="Spinta Innovativa Logo" 
              className="h-10 w-auto group-hover:scale-105 interactive"
            />
            <span className="ml-3 text-xl font-bold text-white">Spinta Innovativa</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-2 h-full flex-shrink-0">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className={`px-6 py-3 rounded-xl interactive flex items-center font-medium ${
                  isActive(item.path)
                    ? 'bg-white/20 text-white shadow-soft'
                    : 'text-secondary-200 hover:text-white hover:bg-white/10'
                }`}
              >
                {item.name}
              </Link>
            ))}
            <a
              href="https://www.spintainnovativa.com"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-accent flex items-center space-x-2"
            >
              <span>Sito principale</span>
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden absolute right-6 p-3 text-white hover:bg-white/12 rounded-xl interactive flex items-center justify-center"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.nav
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="lg:hidden pb-4 overflow-hidden"
            >
              <div className="space-y-3">
                {navItems.map((item) => (
                  <Link
                    key={item.name}
                    to={item.path}
                    onClick={() => setIsMenuOpen(false)}
                    className={`block px-6 py-4 rounded-xl interactive font-medium ${
                      isActive(item.path)
                        ? 'bg-white/20 text-white shadow-soft'
                        : 'text-secondary-200 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    {item.name}
                  </Link>
                ))}
                <a
                  href="https://www.spintainnovativa.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-accent text-center font-medium"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Sito principale
                </a>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
};

export default Header;