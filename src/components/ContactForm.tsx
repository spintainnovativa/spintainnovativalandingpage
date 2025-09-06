import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, CheckCircle, AlertCircle } from 'lucide-react';
import { useForm } from '@formspree/react';

const ContactForm = () => {
  const [state, handleSubmit] = useForm("mnnboqpj");

  return (
    <section id="contatti" className="section-padding bg-gradient-to-b from-transparent to-primary-950/30">
      <div className="max-w-5xl mx-auto px-6 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center mb-16"
        >
          <h2 className="text-2xl sm:text-display-md md:text-display-lg lg:text-display-xl font-bold text-white mb-8">
            Parlaci del tuo progetto e ricevi una{' '}
            <span className="bg-gradient-to-r from-primary-400 to-accent-500 bg-clip-text text-transparent">
              consulenza gratuita
            </span>{' '}
            entro 24 ore
          </h2>
          <p className="text-lg sm:text-xl text-secondary-200 font-medium">
            Il primo passo verso il successo digitale inizia da qui
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
          className="glass-effect border border-white/20 rounded-3xl p-12 shadow-strong"
        >
          {state.succeeded ? (
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              className="text-center py-12"
            >
              <CheckCircle className="w-20 h-20 text-green-400 mx-auto mb-6" />
              <h3 className="text-3xl font-bold text-white mb-4">Messaggio inviato con successo!</h3>
              <p className="text-secondary-200 text-lg">Ti contatteremo entro 24 ore per la tua consulenza gratuita.</p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-8">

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
                  <label htmlFor="project" className="block text-sm font-semibold text-secondary-200 mb-3">
                    Tipo di progetto *
                  </label>
                  <select
                    id="project"
                    name="project"
                    required
                    className="form-input-premium"
                  >
                    <option value="">Seleziona il tipo di progetto</option>
                    <option value="sito-web">Sito web</option>
                    <option value="landing-page">Landing page</option>
                    <option value="gestione-social">Gestione social media</option>
                    <option value="marketing-ai">Marketing con AI</option>
                    <option value="strategia-completa">Strategia digitale completa</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-semibold text-secondary-200 mb-3">
                  Messaggio
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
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
                whileHover={{ scale: 1.01 }}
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
                    <span>Richiedi la tua consulenza gratuita</span>
                  </>
                )}
              </motion.button>

              <p className="text-sm text-secondary-400 text-center font-medium">
                Ti contatteremo entro 24 ore per programmare la tua consulenza gratuita
              </p>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
};

export default ContactForm;