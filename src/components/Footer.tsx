import React from 'react';
import { Link } from 'react-router-dom';
import { Mail } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-primary-950/60 backdrop-blur-lg border-t border-white/10">
      <div className="container-premium py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Logo e Nome */}
          <div className="text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start space-x-3 mb-4">
              <img 
                src="/logosenzasfondo.png" 
                alt="Spinta Innovativa Logo" 
                className="h-10 w-auto interactive hover:scale-105"
              />
              <span className="text-xl font-bold text-white">Spinta Innovativa</span>
            </div>
            <p className="text-secondary-300 text-sm max-w-xs mx-auto md:mx-0">
              La spinta digitale che trasforma il tuo business
            </p>
          </div>

          {/* Menu Rapido */}
          <div className="text-center">
            <h3 className="text-white font-semibold mb-4">Menu</h3>
            <nav className="space-y-2">
              <Link to="/" className="block text-secondary-300 hover:text-white interactive font-medium">
                Home
              </Link>
              <Link to="/servizi" className="block text-secondary-300 hover:text-white interactive font-medium">
                Servizi
              </Link>
              <Link to="/chi-siamo" className="block text-secondary-300 hover:text-white interactive font-medium">
                Chi sono
              </Link>
              <Link to="/contatti" className="block text-secondary-300 hover:text-white interactive font-medium">
                Contatti
              </Link>
            </nav>
          </div>

          {/* Contatti */}
          <div className="text-center md:text-right">
            <h3 className="text-white font-semibold mb-4">Contatti</h3>
            <div className="flex items-center justify-center md:justify-end space-x-2 mb-4">
              <Mail className="w-4 h-4 text-primary-400" />
              <a 
                href="mailto:info@spintainnovativa.com" 
                className="text-secondary-300 hover:text-white interactive font-medium"
              >
                info@spintainnovativa.com
              </a>
            </div>
            <p className="text-secondary-400 text-sm">Valtellina, Italia</p>
          </div>
        </div>

        {/* Pulsante Sito Principale */}
        <div className="text-center mb-8">
          <a
            href="https://www.spintainnovativa.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-primary-600 to-primary-700 text-white font-semibold rounded-xl hover:from-primary-700 hover:to-primary-800 transition-all duration-200 hover:scale-[1.02] shadow-medium hover:shadow-strong"
          >
            Visita il mio sito principale
          </a>
        </div>

        {/* Copyright */}
        <div className="border-t border-white/10 pt-6 text-center">
          <p className="text-secondary-400 text-sm font-medium">
            &copy; 2025 Spinta Innovativa. Tutti i diritti riservati.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;