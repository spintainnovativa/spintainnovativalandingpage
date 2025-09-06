import React from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Users, Award, Lightbulb, Target } from 'lucide-react';

const ChiSiamo = () => {
  const values = [
    {
      icon: Lightbulb,
      title: 'Innovazione',
      description: 'Utilizziamo le tecnologie più avanzate per creare soluzioni all\'avanguardia'
    },
    {
      icon: Target,
      title: 'Risultati',
      description: 'Focus sui risultati concreti e misurabili per il successo del tuo business'
    },
    {
      icon: Users,
      title: 'Collaborazione',
      description: 'Lavoriamo a stretto contatto con i nostri clienti per raggiungere gli obiettivi'
    },
    {
      icon: Award,
      title: 'Qualità',
      description: 'Standard elevati in ogni progetto, dalla strategia all\'implementazione'
    }
  ];

  return (
    <>
      <Helmet>
        <title>Chi sono – Luca di Spinta Innovativa, esperto in siti web e marketing digitale</title>
        <meta name="description" content="Mi chiamo Luca e con Spinta Innovativa aiuto imprese e professionisti a rinnovare la loro presenza online con siti web moderni e strategie di marketing intelligenti." />
        <link rel="canonical" href="https://spintainnovativa.org/chi-siamo" />
      </Helmet>

      <div className="pt-20 relative overflow-hidden bg-premium">
        {/* Premium Lighting Effects */}
        <div className="fixed inset-0 pointer-events-none z-0">
          <motion.div
            animate={{
              scale: [1, 1.3, 1],
              opacity: [0.12, 0.25, 0.12],
              x: [-20, 20, -20],
            }}
            transition={{
              duration: 16,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute top-[20%] left-[15%] w-96 h-96 bg-gradient-radial from-primary-400/18 via-primary-500/9 to-transparent rounded-full blur-3xl"
          />
          
          <motion.div
            animate={{
              scale: [1.2, 1, 1.2],
              opacity: [0.1, 0.2, 0.1],
              x: [15, -15, 15],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 5
            }}
            className="absolute top-[30%] right-[10%] w-80 h-80 bg-gradient-radial from-accent-400/15 via-accent-500/7 to-transparent rounded-full blur-3xl"
          />

          <motion.div
            animate={{
              scale: [1, 1.1, 1],
              opacity: [0.15, 0.3, 0.15],
              y: [-10, 10, -10],
            }}
            transition={{
              duration: 12,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 3
            }}
            className="absolute bottom-[25%] left-[25%] w-64 h-64 bg-gradient-radial from-primary-300/20 via-primary-400/10 to-transparent rounded-full blur-3xl"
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
              Chi{' '}
              <span className="bg-gradient-to-r from-primary-400 to-primary-600 bg-clip-text text-transparent">
                sono
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-secondary-200 max-w-4xl mx-auto font-medium leading-relaxed">
              Luca, esperto digitale con la passione per l'innovazione
            </p>
          </motion.div>

          {/* Mission Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            viewport={{ once: true, amount: 0.3, margin: "-50px" }}
            className="card-premium p-12 md:p-16 mb-20 text-center"
          >
            <h2 className="text-display-sm md:text-display-md font-bold text-white mb-8">
              La mia missione
            </h2>
            <p className="text-xl text-secondary-200 leading-relaxed max-w-4xl mx-auto mb-8 font-medium">
              Sono Luca, fondatore di Spinta Innovativa. Ho creato questa realtà dalla convinzione che ogni business, 
              dalle piccole attività locali della Valtellina alle grandi aziende italiane, meriti una presenza digitale moderna e 
              strategie di marketing efficaci.
            </p>
            <p className="text-xl text-secondary-200 leading-relaxed max-w-4xl mx-auto font-medium">
              Combino creatività, tecnologia e intelligenza artificiale per creare soluzioni 
              digitali che generano risultati concreti e misurabili per i miei clienti.
            </p>
          </motion.div>

          {/* Values Grid */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
            viewport={{ once: true, amount: 0.3, margin: "-50px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20"
          >
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 + index * 0.1, ease: "easeOut" }}
                viewport={{ once: true, amount: 0.3, margin: "-50px" }}
                whileHover={{ scale: 1.05, y: -8, rotateY: 5 }}
                className="group card-premium p-8 text-center hover:shadow-strong-primary-10"
              >
                <div className="w-16 h-16 bg-gradient-to-r from-primary-600 to-primary-700 rounded-2xl flex items-center justify-center mb-6 mx-auto group-hover:scale-110 transition-transform duration-300 shadow-medium">
                  <value.icon className="w-7 h-7 text-white icon-hover" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-4 leading-tight">
                  {value.title}
                </h3>
                <p className="text-secondary-300 leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </motion.div>

          {/* Section Divider */}
          <div className="section-divider mb-16" />

          {/* Team Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8, ease: "easeOut" }}
            viewport={{ once: true, amount: 0.3, margin: "-50px" }}
            className="card-premium p-12 md:p-16 text-center"
          >
            <h2 className="text-display-sm md:text-display-md font-bold text-white mb-8">
              Chi sono
            </h2>
            <div className="max-w-4xl mx-auto">
              <p className="text-xl text-secondary-200 leading-relaxed mb-8 font-medium">
                Sono Luca, un professionista multidisciplinare con competenze in sviluppo web, design, marketing e intelligenza artificiale, 
                con anni di esperienza nel settore digitale. La mia base in Valtellina mi permette 
                di comprendere le esigenze del territorio locale, mentre la mia visione globale 
                mi consente di servire clienti in tutta Italia.
              </p>
              <p className="text-xl text-secondary-200 leading-relaxed font-medium">
                Le mie competenze specifiche si combinano per offrire 
                soluzioni complete e innovative. Dalla strategia digitale all'implementazione tecnica, 
                mi occupo di ogni aspetto del tuo progetto con professionalità e passione.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </>
  );
};

export default ChiSiamo;