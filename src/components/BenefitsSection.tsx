import React from 'react';
import { motion } from 'framer-motion';
import { Rocket, Target, DollarSign, Clock } from 'lucide-react';

const BenefitsSection = () => {
  const benefits = [
    {
      icon: (props: any) => <Rocket {...props} className={`${props.className} icon-hover`} />,
      title: 'Più contatti qualificati',
      description: 'Attrai e converti lead di qualità con strategie mirate e landing page ottimizzate'
    },
    {
      icon: (props: any) => <Target {...props} className={`${props.className} icon-hover`} />,
      title: 'Immagine professionale e moderna',
      description: 'Trasmetti credibilità e competenza con un design all\'avanguardia'
    },
    {
      icon: (props: any) => <DollarSign {...props} className={`${props.className} icon-hover`} />,
      title: 'Miglior ritorno sugli investimenti',
      description: 'Massimizza il ROI con strategie data-driven e campagne ottimizzate'
    },
    {
      icon: (props: any) => <Clock {...props} className={`${props.className} icon-hover`} />,
      title: 'Risparmio di tempo con automazioni AI',
      description: 'Automatizza processi ripetitivi e focus sulle attività ad alto valore'
    }
  ];

  return (
    <section className="section-padding bg-gradient-to-b from-primary-950/20 to-transparent">
      <div className="container-premium">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center mb-20"
        >
          <h2 className="text-2xl sm:text-display-md md:text-display-lg lg:text-display-xl font-bold text-white mb-8">
            I{' '}
            <span className="bg-gradient-to-r from-green-400 to-primary-500 bg-clip-text text-transparent">
              vantaggi
            </span>{' '}
            che otterrai
          </h2>
          <p className="text-lg sm:text-xl text-secondary-200 max-w-4xl mx-auto font-medium leading-relaxed">
            Risultati concreti e misurabili per la crescita del tuo business
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ scale: 1.02, y: -8, rotateX: 5 }}
              className="group card-premium p-10 hover:shadow-strong-green-10"
            >
              <div className="flex items-start space-x-6">
                <div className="p-4 bg-gradient-to-r from-green-500 to-primary-500 rounded-2xl group-hover:scale-110 interactive shadow-medium flex-shrink-0">
                  <benefit.icon className="w-7 h-7 text-white icon-hover" />
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-semibold text-white mb-4 group-hover:text-green-300 interactive leading-tight">
                    {benefit.title}
                  </h3>
                  <p className="text-secondary-200 leading-relaxed text-lg">
                    {benefit.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;