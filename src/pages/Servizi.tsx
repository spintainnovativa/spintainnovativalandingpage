import React from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Globe, Users, Brain, BarChart, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Servizi = () => {
  const services = [
    {
      icon: Globe,
      title: 'Siti Web e Landing Page',
      description: 'Design moderni e funzionali che convertono visitatori in clienti. Ottimizzati per SEO e performance.',
      features: ['Design responsive', 'SEO ottimizzato', 'Caricamento veloce', 'Analisi conversioni'],
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: Users,
      title: 'Gestione Social Media',
      description: 'Strategie complete per aumentare engagement, followers e generare lead attraverso i social network.',
      features: ['Contenuti coinvolgenti', 'Pubblicazione programmata', 'Community management', 'Report mensili'],
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: Brain,
      title: 'Marketing con AI',
      description: 'Automazioni intelligenti e strategie data-driven per ottimizzare le tue campagne marketing.',
      features: ['Automazioni intelligenti', 'Analisi predittive', 'Personalizzazione contenuti', 'ROI optimization'],
      color: 'from-cyan-500 to-blue-500'
    }
  ];

  return (
    <>
      <Helmet>
        <title>I miei servizi – Creazione siti web, landing page e marketing digitale con AI</title>
        <meta name="description" content="Offro servizi professionali: creazione di siti web, landing page ottimizzate, gestione social media e marketing con intelligenza artificiale. Trasforma la tua attività in una macchina clienti." />
        <link rel="canonical" href="https://spintainnovativa.org/servizi" />
      </Helmet>

      <div className="pt-20 relative overflow-hidden bg-premium">
        {/* Premium Lighting Effects */}
        <div className="fixed inset-0 pointer-events-none z-0">
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.1, 0.2, 0.1],
              x: [-15, 15, -15],
            }}
            transition={{
              duration: 14,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute top-[15%] left-[10%] w-80 h-80 bg-gradient-radial from-primary-400/15 via-primary-500/8 to-transparent rounded-full blur-3xl"
          />
          
          <motion.div
            animate={{
              scale: [1.1, 1, 1.1],
              opacity: [0.08, 0.18, 0.08],
              x: [10, -10, 10],
            }}
            transition={{
              duration: 18,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 4
            }}
            className="absolute top-[25%] right-[15%] w-64 h-64 bg-gradient-radial from-accent-400/12 via-accent-500/6 to-transparent rounded-full blur-3xl"
          />

          <motion.div
            animate={{
              scale: [1, 1.15, 1],
              opacity: [0.12, 0.22, 0.12],
              y: [-8, 8, -8],
            }}
            transition={{
              duration: 16,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 2
            }}
            className="absolute bottom-[20%] left-[20%] w-72 h-72 bg-gradient-radial from-primary-300/12 via-primary-400/6 to-transparent rounded-full blur-3xl"
          />
        </div>

        <div className="container-premium relative z-10">
          {/* Section Divider */}
          <div className="section-divider mb-16" />
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true, amount: 0.3, margin: "-50px" }}
            className="text-center mb-20"
          >
            <h1 className="text-display-md md:text-display-lg lg:text-display-xl font-bold text-white mb-8 leading-tight tracking-tight">
              I miei{' '}
              <span className="bg-gradient-to-r from-primary-400 to-primary-600 bg-clip-text text-transparent">
                servizi
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-secondary-200 max-w-4xl mx-auto font-medium leading-relaxed">
              Soluzioni digitali complete per trasformare il tuo business
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 mb-20">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2, ease: "easeOut" }}
                viewport={{ once: true, amount: 0.3, margin: "-50px" }}
                whileHover={{ scale: 1.03, y: -12, rotateY: 5 }}
                className="group card-premium p-10 hover:shadow-strong-primary-10"
              >
                <div className={`w-16 h-16 bg-gradient-to-r ${service.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                  <service.icon className="w-7 h-7 text-white icon-hover" />
                </div>
                
                <h3 className="text-2xl font-bold text-white mb-6 group-hover:text-primary-300 transition-colors leading-tight">
                  {service.title}
                </h3>
                
                <p className="text-secondary-300 mb-8 leading-relaxed text-lg">
                  {service.description}
                </p>

                <ul className="space-y-3">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center space-x-3 text-secondary-300">
                      <div className="w-2 h-2 bg-gradient-to-r from-green-400 to-primary-500 rounded-full shadow-soft" />
                      <span className="font-medium">{feature}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>

          {/* Section Divider */}
          <div className="section-divider mb-20" />

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
            viewport={{ once: true, amount: 0.3, margin: "-50px" }}
            className="text-center mb-8"
          >
            <Link
              to="/contatti"
              className="group btn-primary text-lg space-x-3"
            >
              <span>Inizia il tuo progetto</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 interactive" />
            </Link>
          </motion.div>
        </div>
      </div>
    </>
  );
};

export default Servizi;