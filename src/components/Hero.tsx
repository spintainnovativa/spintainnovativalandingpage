import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';

interface HeroProps {
  onCTAClick: () => void;
}

const Hero: React.FC<HeroProps> = ({ onCTAClick }) => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-premium">
      {/* Spline Background Animation */}
      <div className="absolute inset-0 w-full h-full z-0">
        <spline-viewer 
          url="https://prod.spline.design/TT5eyud4PkfesMSv/scene.splinecode"
          className="w-full h-full object-cover"
          style={{ 
            width: '100%', 
            height: '100%', 
            display: 'block',
            objectFit: 'cover'
          }}
        ></spline-viewer>
      </div>
      
      {/* Dark overlay for text readability */}
      <div className="absolute inset-0 bg-black/30 z-5"></div>

      {/* Animated Background Elements */}
      <div className="absolute inset-0 z-10">
        {/* Dynamic gradient overlay */}
        <motion.div
          animate={{
            background: [
              'radial-gradient(circle at 20% 50%, rgba(59, 130, 246, 0.15) 0%, transparent 50%)',
              'radial-gradient(circle at 80% 50%, rgba(249, 115, 22, 0.15) 0%, transparent 50%)',
              'radial-gradient(circle at 50% 20%, rgba(59, 130, 246, 0.15) 0%, transparent 50%)',
              'radial-gradient(circle at 50% 80%, rgba(249, 115, 22, 0.15) 0%, transparent 50%)',
              'radial-gradient(circle at 20% 50%, rgba(59, 130, 246, 0.15) 0%, transparent 50%)'
            ]
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute inset-0"
        />
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary-500/15 rounded-full blur-2xl"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            rotate: [360, 180, 0],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent-500/15 rounded-full blur-2xl"
        />
        <motion.div
          animate={{
            y: [-20, 20, -20],
            x: [-10, 10, -10],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-primary-400/8 rounded-full blur-3xl"
        />
      </div>

      {/* Hero Content */}
      <div className="relative z-20 max-w-5xl mx-auto px-6 sm:px-8 lg:px-12 text-center mt-[-160px] sm:mt-0">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true, amount: 0.3, margin: "-50px" }}
          className="mb-6"
        >
          <div className="inline-flex items-center space-x-3 px-6 py-3 glass-effect rounded-full border border-white/16 mb-12">
            <Sparkles className="w-5 h-5 text-accent-400" />
            <span className="text-xs sm:text-sm font-medium text-secondary-100">Consulenza gratuita entro 24 ore</span>
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          viewport={{ once: true, amount: 0.3, margin: "-50px" }}
          className="text-2xl sm:text-display-lg md:text-display-xl lg:text-display-2xl font-bold text-white mb-8 leading-tight tracking-tight"
        >
          La tua attività merita{' '}
          <br />
          un{' '}
          <span className="bg-gradient-to-r from-primary-400 to-primary-600 bg-clip-text text-transparent" style={{ textShadow: '0 0 8px rgba(59,130,246,0.6), 0 0 16px rgba(59,130,246,0.4)' }}>
            sito moderno
          </span>{' '}
          <br />
          e un{' '}
          <span className="bg-gradient-to-r from-accent-500 to-accent-600 bg-clip-text text-transparent" style={{ textShadow: '0 0 8px rgba(249,115,22,0.6), 0 0 16px rgba(249,115,22,0.4)' }}>
            marketing intelligente
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          viewport={{ once: true, amount: 0.3, margin: "-50px" }}
          className="text-base sm:text-xl md:text-2xl text-secondary-200 mb-12 max-w-4xl mx-auto leading-relaxed font-medium"
        >
          Sono Luca e con Spinta Innovativa trasformo siti datati e social trascurati in macchine per generare clienti.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
          viewport={{ once: true, amount: 0.3, margin: "-50px" }}
        >
          <button
            onClick={onCTAClick}
            className="group btn-primary text-lg space-x-3"
          >
            <span>Richiedi la tua consulenza gratuita</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 interactive" />
          </button>
        </motion.div>

        {/* Floating Elements */}
        <motion.div
          animate={{ y: [-10, 10, -10] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-20 right-10 hidden lg:block z-30"
        >
          <div className="w-16 h-16 bg-gradient-to-r from-primary-400 to-accent-500 rounded-2xl opacity-15 blur-sm" />
        </motion.div>
        
        <motion.div
          animate={{ y: [10, -10, 10] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-20 left-10 hidden lg:block z-30"
        >
          <div className="w-12 h-12 bg-gradient-to-r from-accent-400 to-primary-500 rounded-full opacity-20 blur-sm" />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;