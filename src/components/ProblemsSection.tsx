import React from 'react';
import { motion } from 'framer-motion';
import { X, TrendingDown, Users, DollarSign } from 'lucide-react';

const ProblemsSection = () => {
  const problems = [
    {
      icon: (props: any) => <X {...props} className={`${props.className} icon-hover`} />,
      title: 'Siti web datati e poco professionali',
      description: 'Non trasmettono credibilità e fanno perdere clienti potenziali',
      color: 'from-red-500 to-orange-500'
    },
    {
      icon: (props: any) => <TrendingDown {...props} className={`${props.className} icon-hover`} />,
      title: 'Landing page che non convertono',
      description: 'Visite sprecate senza generare contatti qualificati',
      color: 'from-orange-500 to-yellow-500'
    },
    {
      icon: (props: any) => <Users {...props} className={`${props.className} icon-hover`} />,
      title: 'Social media trascurati',
      description: 'Opportunità perse di engagement e visibilità online',
      color: 'from-yellow-500 to-red-500'
    },
    {
      icon: (props: any) => <DollarSign {...props} className={`${props.className} icon-hover`} />,
      title: 'Marketing improvvisato',
      description: 'Sprechi di tempo e soldi senza una strategia chiara',
      color: 'from-red-500 to-pink-500'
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
    <section className="section-padding bg-gradient-to-b from-transparent to-primary-950/20">
      <div className="container-premium">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center mb-20"
        >
          <h2 className="text-2xl sm:text-display-md md:text-display-lg lg:text-display-xl font-bold text-white mb-8">
            Riconosci questi{' '}
            <span className="bg-gradient-to-r from-red-400 to-accent-500 bg-clip-text text-transparent">
              problemi
            </span>?
          </h2>
          <p className="text-lg sm:text-xl text-secondary-200 max-w-4xl mx-auto font-medium leading-relaxed">
            La maggior parte delle aziende perde opportunità ogni giorno a causa di questi errori comuni
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {problems.map((problem, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ scale: 1.03, y: -12, rotateY: 5 }}
              className="group card-premium p-8"
            >
              <div className={`w-16 h-16 bg-gradient-to-r ${problem.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 interactive shadow-medium`}>
                <problem.icon className="w-7 h-7 text-white icon-hover" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-4 leading-tight">
                {problem.title}
              </h3>
              <p className="text-secondary-300 leading-relaxed">
                {problem.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ProblemsSection;