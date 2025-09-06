import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Mail, MapPin, Clock, Send, CheckCircle, AlertCircle } from 'lucide-react';
import { useForm } from '@formspree/react';

const Contatti = () => {
  const [state, handleSubmit] = useForm("mnnboqpj");

  const contactInfo = [
    {
      icon: Mail,
      title: 'Email',
      value: 'info@spintainnovativa.com',
      link: 'mailto:info@spintainnovativa.com'
    },
    {
      icon: MapPin,
      title: 'Zona di servizio',
      value: 'Valtellina e tutta Italia',
      link: null
    },
    {
      icon: Clock,
      title: 'Tempi di risposta',
      value: 'Entro 24 ore',
      link: null
    }
  ];

  return (
    <>
      <Helmet>
        <title>Contatti – Spinta Innovativa | Richiedi consulenza gratuita entro 24 ore</title>
        <meta name="description" content="Contattami per una consulenza gratuita: rispondo entro 24 ore. Scopri come rinnovare il tuo sito web e migliorare la tua strategia digitale con Spinta Innovativa." />
        <link rel="canonical" href="https://spintainnovativa.org/contatti" />
      </Helmet>

      <div className="pt-20 relative overflow-hidden bg-premium">
        {/* Premium Lighting Effects */}
        <div className="fixed inset-0 pointer-events-none z-0">
          <motion.div
            animate={{
              scale: [1, 1.25, 1],
              opacity: [0.15, 0.3, 0.15],
              x: [-25, 25, -25],
            }}
            transition={{
              duration: 18,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute top-[10%] left-[12%] w-96 h-96 bg-gradient-radial from-primary-400/20 via-primary-500/10 to-transparent rounded-full blur-3xl"
          />
          
          <motion.div
            animate={{
              scale: [1.3, 1, 1.3],
              opacity: [0.1, 0.25, 0.1],
              x: [20, -20, 20],
            }}
            transition={{
              duration: 22,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 6
            }}
            className="absolute top-[25%] right-[8%] w-80 h-80 bg-gradient-radial from-accent-400/18 via-accent-500/9 to-transparent rounded-full blur-3xl"
          />
          
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.18, 0.35, 0.18],
              y: [-12, 12, -12],
            }}
            transition={{
              duration: 14,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 4
            }}
            className="absolute bottom-[20%] left-[18%] w-72 h-72 bg-gradient-radial from-primary-300/25 via-primary-400/12 to-transparent rounded-full blur-3xl"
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
            className="text-center mb-16"
          >
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
              Iniziamo a{' '}
              <span className="bg-gradient-to-r from-primary-400 to-primary-600 bg-clip-text text-transparent">
                lavorare insieme
              </span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Raccontami del tuo progetto e scopri come posso aiutarti a crescere
            </p>
          </motion.div>
          
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            viewport={{ once: true, amount: 0.3, margin: "-50px" }}
            className="mb-16"
          >
              <div className="glass-effect border border-white/20 rounded-3xl p-12 shadow-strong">
                <h2 className="text-display-sm font-bold text-white mb-8">
                  Invia un messaggio
                </h2>

                {state.succeeded ? (
                  <motion.div
                    initial={{ scale: 0.8 }}
                    animate={{ scale: 1 }}
                    className="text-center py-12"
                  >
                    <CheckCircle className="w-20 h-20 text-green-400 mx-auto mb-6" />
                    <h3 className="text-3xl font-bold text-white mb-4">Messaggio inviato!</h3>
                    <p className="text-secondary-200 text-lg">Ti contatteremo entro 24 ore.</p>
                  </motion.div>
                ) : (
                  <form 
                    onSubmit={handleSubmit} 
                    className="space-y-8"
                  >

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div>
                        <label htmlFor="name" className="block text-sm font-semibold text-secondary-200 mb-3">
                          Nome *
                        </label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          required
                          className="form-input-premium"
                          placeholder="Il tuo nome"
                        />
                      </div>

                      <div>
                        <label htmlFor="email" className="block text-sm font-semibold text-secondary-200 mb-3">
                          Email *
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          required
                          className="form-input-premium"
                          placeholder="la-tua-email@esempio.it"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div>
                        <label htmlFor="phone" className="block text-sm font-semibold text-secondary-200 mb-3">
                          Telefono
                        </label>
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          className="form-input-premium"
                          placeholder="+39 123 456 7890"
                        />
                      </div>

                      <div>
                        <label htmlFor="company" className="block text-sm font-semibold text-secondary-200 mb-3">
                          Azienda
                        </label>
                        <input
                          type="text"
                          id="company"
                          name="company"
                          className="form-input-premium"
                          placeholder="Nome della tua azienda"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="message" className="block text-sm font-semibold text-secondary-200 mb-3">
                        Messaggio *
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={5}
                        required
                        className="form-input-premium resize-none"
                        placeholder="Raccontaci del tuo progetto e dei tuoi obiettivi..."
                      />
                    </div>

                    {state.errors && state.errors.length > 0 && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="flex items-center space-x-3 p-4 bg-red-500/15 border border-red-500/25 rounded-xl"
                      >
                        <AlertCircle className="w-5 h-5 text-red-400" />
                        <span className="text-red-300 font-medium">Errore nell'invio. Riprova più tardi.</span>
                      </motion.div>
                    )}

                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      type="submit"
                      disabled={state.submitting}
                      className="w-full btn-primary text-lg py-5 space-x-3 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {state.submitting ? (
                        <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white" />
                      ) : (
                        <>
                          <Send className="w-6 h-6" />
                          <span>Invia messaggio</span>
                        </>
                      )}
                    </motion.button>

                    <p className="text-sm text-secondary-400 text-center font-medium">
                      Ti contatteremo entro 24 ore per programmare la tua consulenza gratuita
                    </p>
                  </form>
                )}
              </div>
          </motion.div>

          {/* Section Divider */}
          <div className="section-divider mb-16" />

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
            viewport={{ once: true, amount: 0.3, margin: "-50px" }}
            className="max-w-4xl mx-auto text-center"
          >
            <h2 className="text-display-sm font-bold text-white mb-12 text-center">
              Informazioni di contatto
            </h2>
            
            <div className="flex flex-col md:flex-row justify-center items-center gap-8">
              {contactInfo.map((info, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.02, y: -4 }}
                  viewport={{ once: true, amount: 0.3, margin: "-50px" }}
                  className="flex items-start space-x-4 p-8 card-premium hover:shadow-strong-primary-10 h-full"
                >
                  <div className="p-3 bg-gradient-to-r from-primary-600 to-primary-700 rounded-xl shadow-medium">
                    <info.icon className="w-6 h-6 text-white icon-hover" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-white mb-2 text-lg">{info.title}</h3>
                    {info.link ? (
                      <a href={info.link} className="text-secondary-300 hover:text-primary-300 transition-colors font-medium">
                        {info.value}
                      </a>
                    ) : (
                      <p className="text-secondary-300 font-medium">{info.value}</p>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </>
  );
};

export default Contatti;