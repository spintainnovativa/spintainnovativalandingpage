import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, Globe, Users, Brain, BarChart } from 'lucide-react';

const SolutionsSection = () => {
  const solutions = [
    {
      icon: (props: any) => <Globe {...props} className={`${props.className} icon-hover`} />,
      title: 'Siti web e landing page ad alte conversioni',
      description: 'Design moderni e funzionali che trasformano i visitatori in clienti',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: (props: any) => <Users {...props} className={`${props.className} icon-hover`} />,
      title: 'Gestione social media strategica',
      description: 'Contenuti coinvolgenti e strategie mirate per aumentare la tua presenza online',
      color: 'from-purple-500 to-blue-500'
    },
    {
      icon: (props: any) => <Brain {...props} className={`${props.className} icon-hover`} />,
      title: 'Marketing con Intelligenza Artificiale',
      description: 'Automazioni intelligenti e analisi avanzate per ottimizzare le tue campagne',
      color: 'from-cyan-500 to-purple-500'
    },
    {
      icon: (props: any) => <BarChart {...props} className={`${props.className} icon-hover`} />,
      title: 'Strategia digitale completa',
      description: 'Approccio olistico per risultati concreti e misurabili nel tempo',
      color: 'from-purple-500 to-pink-500'
    }
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6 }
    }
  };

  return (
    <section className="section-padding">
      <div className="container-premium">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center mb-20"
        >
          <h2 className="text-2xl sm:text-display-md md:text-display-lg lg:text-display-xl font-bold text-white mb-8">
            Le nostre{' '}
            <span className="bg-gradient-to-r from-green-400 to-primary-500 bg-clip-text text-transparent">
              soluzioni
            </span>
          </h2>
          <p className="text-lg sm:text-xl text-secondary-200 max-w-4xl mx-auto font-medium leading-relaxed">
            Trasformo le sfide del tuo business in opportunità concrete di crescita
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {solutions.map((solution, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ scale: 1.03, y: -12, rotateY: -5 }}
              className="group card-premium p-8 hover:shadow-strong-primary-10"
            >
              <div className={`w-16 h-16 bg-gradient-to-r ${solution.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 interactive shadow-medium`}>
                <solution.icon className="w-7 h-7 text-white icon-hover" />
              </div>
              <div className="flex items-start mb-4">
                <CheckCircle className="w-6 h-6 text-green-400 mr-3 mt-0.5 flex-shrink-0" />
                <h3 className="text-xl font-semibold text-white leading-tight">
                  {solution.title}
                </h3>
              </div>
              <p className="text-secondary-300 leading-relaxed ml-9">
                {solution.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default SolutionsSection;