import React from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import Hero from '../components/Hero';
import ProblemsSection from '../components/ProblemsSection';
import SolutionsSection from '../components/SolutionsSection';
import BenefitsSection from '../components/BenefitsSection';
import ContactForm from '../components/ContactForm';

const Home = () => {
  const scrollToForm = () => {
    const element = document.getElementById('contatti');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <Helmet>
        <title>Spinta Innovativa – Siti Web Moderni, Landing Page e Marketing con AI in Valtellina e in Italia</title>
        <meta name="description" content="Realizzo siti web moderni, landing page performanti e strategie di marketing con intelligenza artificiale. Servizi per aziende in Valtellina e in tutta Italia. Consulenza gratuita entro 24 ore." />
        <meta name="keywords" content="siti web Valtellina, landing page Italia, gestione social media, marketing AI, web design moderno, digital marketing, Luca Spinta Innovativa" />
        <link rel="canonical" href="https://spintainnovativa.org/" />
      </Helmet>
      
      <div className="pt-20 relative overflow-hidden">
        {/* Premium Lighting Effects */}
        <div className="fixed inset-0 pointer-events-none z-0">
          {/* Hero Section - Ambient Light Orbs */}
          <motion.div
            animate={{
              scale: [1, 1.3, 1],
              opacity: [0.15, 0.25, 0.15],
              x: [-20, 20, -20],
            }}
            transition={{
              duration: 12,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute top-[10%] left-[15%] w-96 h-96 bg-gradient-radial from-primary-400/20 via-primary-500/10 to-transparent rounded-full blur-3xl"
          />
          
          <motion.div
            animate={{
              scale: [1.2, 1, 1.2],
              opacity: [0.12, 0.22, 0.12],
              x: [15, -15, 15],
            }}
            transition={{
              duration: 15,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 3
            }}
            className="absolute top-[20%] right-[10%] w-80 h-80 bg-gradient-radial from-accent-400/18 via-accent-500/8 to-transparent rounded-full blur-3xl"
          />

          {/* Mid-section - Flowing Light Streams */}
          <motion.div
            animate={{
              rotate: [0, 360],
              scale: [1, 1.1, 1],
              opacity: [0.08, 0.18, 0.08],
            }}
            transition={{
              duration: 25,
              repeat: Infinity,
              ease: "linear"
            }}
            className="absolute top-[45%] left-[5%] w-[600px] h-[200px] bg-gradient-to-r from-transparent via-primary-400/15 to-transparent rounded-full blur-2xl transform -rotate-12"
          />
          
          <motion.div
            animate={{
              rotate: [360, 0],
              scale: [1.1, 1, 1.1],
              opacity: [0.06, 0.16, 0.06],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "linear",
              delay: 5
            }}
            className="absolute top-[55%] right-[8%] w-[500px] h-[150px] bg-gradient-to-l from-transparent via-accent-400/12 to-transparent rounded-full blur-2xl transform rotate-12"
          />

          {/* Bottom Section - Subtle Glow Enhancement */}
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.1, 0.2, 0.1],
              y: [-10, 10, -10],
            }}
            transition={{
              duration: 18,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 2
            }}
            className="absolute bottom-[15%] left-[20%] w-72 h-72 bg-gradient-radial from-primary-300/15 via-primary-400/8 to-transparent rounded-full blur-3xl"
          />
          
          <motion.div
            animate={{
              scale: [1.1, 1, 1.1],
              opacity: [0.08, 0.18, 0.08],
              y: [8, -8, 8],
            }}
            transition={{
              duration: 22,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 7
            }}
            className="absolute bottom-[25%] right-[15%] w-64 h-64 bg-gradient-radial from-accent-300/12 via-accent-400/6 to-transparent rounded-full blur-3xl"
          />

          {/* Dynamic Light Rays */}
          <motion.div
            animate={{
              opacity: [0.03, 0.12, 0.03],
              scaleX: [1, 1.3, 1],
              rotate: [0, 5, 0],
            }}
            transition={{
              duration: 16,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1
            }}
            className="absolute top-[30%] left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-primary-400/20 to-transparent blur-sm"
          />
          
          <motion.div
            animate={{
              opacity: [0.02, 0.1, 0.02],
              scaleX: [1, 1.2, 1],
              rotate: [0, -3, 0],
            }}
            transition={{
              duration: 14,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 4
            }}
            className="absolute top-[70%] left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-accent-400/15 to-transparent blur-sm"
          />

          {/* Mobile-Optimized Subtle Glows */}
          <motion.div
            animate={{
              scale: [1, 1.15, 1],
              opacity: [0.12, 0.22, 0.12],
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 2.5
            }}
            className="absolute top-[35%] left-[10%] w-48 h-48 bg-gradient-radial from-primary-400/18 to-transparent rounded-full blur-2xl md:hidden"
          />
          
          <motion.div
            animate={{
              scale: [1.1, 1, 1.1],
              opacity: [0.1, 0.2, 0.1],
            }}
            transition={{
              duration: 13,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 6
            }}
            className="absolute bottom-[40%] right-[12%] w-40 h-40 bg-gradient-radial from-accent-400/15 to-transparent rounded-full blur-2xl md:hidden"
          />
        </div>
        
        {/* Floating Premium Elements */}
        <div className="fixed inset-0 pointer-events-none z-0">
          {/* Animated dots */}
          <motion.div
            animate={{
              y: [-20, 20, -20],
              opacity: [0.3, 0.7, 0.3],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute top-1/4 left-[10%] w-2 h-2 bg-primary-400 rounded-full blur-sm"
          />
          
          <motion.div
            animate={{
              y: [15, -15, 15],
              opacity: [0.2, 0.6, 0.2],
            }}
            transition={{
              duration: 12,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 2
            }}
            className="absolute top-1/3 right-[15%] w-1.5 h-1.5 bg-accent-500 rounded-full blur-sm"
          />
          
          <motion.div
            animate={{
              y: [-10, 25, -10],
              opacity: [0.4, 0.8, 0.4],
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 4
            }}
            className="absolute bottom-1/3 left-[20%] w-1 h-1 bg-primary-300 rounded-full blur-sm"
          />
          
          <motion.div
            animate={{
              y: [20, -20, 20],
              opacity: [0.3, 0.7, 0.3],
            }}
            transition={{
              duration: 14,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1
            }}
            className="absolute bottom-1/4 right-[25%] w-1.5 h-1.5 bg-accent-400 rounded-full blur-sm"
          />
          
          {/* Subtle geometric shapes */}
          <motion.div
            animate={{
              rotate: [0, 360],
              scale: [1, 1.1, 1],
              opacity: [0.1, 0.3, 0.1],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "linear"
            }}
            className="absolute top-[15%] right-[8%] w-8 h-8 border border-primary-400/20 rounded-lg"
          />
          
          <motion.div
            animate={{
              rotate: [360, 0],
              scale: [1, 1.2, 1],
              opacity: [0.15, 0.4, 0.15],
            }}
            transition={{
              duration: 25,
              repeat: Infinity,
              ease: "linear",
              delay: 3
            }}
            className="absolute bottom-[20%] left-[12%] w-6 h-6 border border-accent-500/25 rounded-full"
          />
          
          <motion.div
            animate={{
              y: [-15, 15, -15],
              x: [-5, 5, -5],
              opacity: [0.2, 0.5, 0.2],
            }}
            transition={{
              duration: 16,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 6
            }}
            className="absolute top-[60%] right-[5%] w-4 h-4 bg-gradient-to-r from-primary-400/20 to-accent-400/20 rounded-sm blur-sm"
          />
          
          {/* Mobile-optimized smaller elements */}
          <motion.div
            animate={{
              y: [-8, 12, -8],
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{
              duration: 9,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1.5
            }}
            className="absolute top-[45%] left-[5%] w-1 h-1 bg-primary-500 rounded-full blur-sm md:hidden"
          />
          
          <motion.div
            animate={{
              y: [10, -10, 10],
              opacity: [0.2, 0.5, 0.2],
            }}
            transition={{
              duration: 11,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 3.5
            }}
            className="absolute bottom-[35%] right-[8%] w-1 h-1 bg-accent-400 rounded-full blur-sm md:hidden"
          />
        </div>
        
        <Hero onCTAClick={scrollToForm} />
        <div className="section-divider" />
        <ProblemsSection />
        <div className="section-divider" />
        <SolutionsSection />
        <div className="section-divider" />
        <BenefitsSection />
        <div className="section-divider" />
        <ContactForm />
        
        {/* Sticky CTA Button */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ delay: 2, duration: 0.5, ease: "easeOut" }}
          viewport={{ once: true, amount: 0.3, margin: "-50px" }}
          className="sticky-cta"
        >
          <button
            onClick={scrollToForm}
            className="group bg-gradient-to-r from-primary-600 to-accent-600 text-white px-6 py-4 rounded-full shadow-strong hover:shadow-primary-500/30 transition-all duration-300 hover:scale-105 font-semibold text-sm flex items-center space-x-2 backdrop-blur-sm border border-white/20"
          >
            <span>Prenota la tua consulenza gratuita</span>
            <motion.div
              animate={{ x: [0, 3, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              →
            </motion.div>
          </button>
        </motion.div>
      </div>
    </>
  );
};

export default Home;