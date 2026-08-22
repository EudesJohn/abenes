import { useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Send, CheckCircle } from 'lucide-react';
import { FadeIn, StaggerContainer, StaggerItem } from '../components/AnimatedSection';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {/* Hero */}
      <section className="relative h-[40vh] min-h-[300px] overflow-hidden">
        <img
          src="/images/WhatsApp-Image-2024-12-13-at-23.54.42-1024x684.jpeg"
          alt="Contact ABENES"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/90 to-primary/60" />
        <div className="relative h-full flex items-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <span className="inline-block text-accent text-sm font-semibold uppercase tracking-wider mb-4">
                Contact
              </span>
              <h1 className="font-heading text-5xl md:text-6xl font-bold text-white">
                Nous <span className="text-accent-light">contacter</span>
              </h1>
              <p className="text-white/70 text-lg mt-4 max-w-xl">
                Contactez ABENES SARL pour des équipements médicaux de qualité. Notre équipe est à votre écoute.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Contact Info + Form */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            {/* Contact Info */}
            <FadeIn direction="left" className="lg:col-span-2">
              <div className="space-y-8">
                <div>
                  <h2 className="font-heading text-3xl font-bold text-primary mb-6">
                    Parlons de votre <span className="gradient-text">projet</span>
                  </h2>
                  <p className="text-gray-600 leading-relaxed">
                    Notre équipe est prête à répondre à vos questions et à vous fournir les meilleurs équipements médicaux pour votre établissement.
                  </p>
                </div>

                <div className="space-y-6">
                  {[
                    { icon: Phone, label: 'Téléphone', value: '+229 01 20 21 25 74', href: 'tel:+2290120212574' },
                    { icon: Mail, label: 'Email', value: 'contact@abenes.bj', href: 'mailto:contact@abenes.bj' },
                    { icon: MapPin, label: 'Adresse', value: 'Cotonou Zogbo C/1881\n06BP1280, Bénin', href: null },
                  ].map((info, i) => (
                    <div key={i} className="flex items-start gap-4 group">
                      <div className="w-12 h-12 rounded-2xl bg-accent/10 flex items-center justify-center flex-shrink-0 group-hover:bg-accent transition-colors duration-300">
                        <info.icon size={20} className="text-accent group-hover:text-white transition-colors duration-300" />
                      </div>
                      <div>
                        <span className="text-sm text-gray-400 block mb-1">{info.label}</span>
                        {info.href ? (
                          <a href={info.href} className="text-gray-800 font-medium hover:text-accent transition-colors">
                            {info.value}
                          </a>
                        ) : (
                          <span className="text-gray-800 font-medium whitespace-pre-line">{info.value}</span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Team photos */}
                <div className="grid grid-cols-2 gap-4 pt-4">
                  <div className="rounded-2xl overflow-hidden">
                    <img
                      src="/images/WhatsApp-Image-2024-12-13-at-23.54.49-1-1024x683.jpeg"
                      alt="Équipe ABENES"
                      className="w-full h-32 object-cover hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <div className="rounded-2xl overflow-hidden">
                    <img
                      src="/images/WhatsApp-Image-2024-12-13-at-23.54.50-1024x620.jpeg"
                      alt="Équipe ABENES"
                      className="w-full h-32 object-cover hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <div className="rounded-2xl overflow-hidden">
                    <img
                      src="/images/WhatsApp-Image-2024-12-13-at-23.54.51-1024x683.jpeg"
                      alt="Équipe ABENES"
                      className="w-full h-32 object-cover hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <div className="rounded-2xl overflow-hidden">
                    <img
                      src="/images/WhatsApp-Image-2024-12-13-at-23.54.52-1024x576.jpeg"
                      alt="Équipe ABENES"
                      className="w-full h-32 object-cover hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                </div>
              </div>
            </FadeIn>

            {/* Form */}
            <FadeIn direction="right" className="lg:col-span-3">
              <div className="bg-gray-50 rounded-3xl p-8 md:p-10 border border-gray-100">
                <h3 className="font-heading text-2xl font-bold text-primary mb-6">
                  Envoyez-nous un message
                </h3>

                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-12"
                  >
                    <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                      <CheckCircle size={32} className="text-green-500" />
                    </div>
                    <h4 className="text-xl font-semibold text-gray-800 mb-2">Message envoyé !</h4>
                    <p className="text-gray-500">Nous vous répondrons dans les plus brefs délais.</p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Nom complet *</label>
                        <input
                          type="text"
                          name="name"
                          required
                          value={formData.name}
                          onChange={handleChange}
                          className="w-full px-4 py-3 bg-white rounded-xl border border-gray-200 focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-all text-sm"
                          placeholder="Votre nom"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Email *</label>
                        <input
                          type="email"
                          name="email"
                          required
                          value={formData.email}
                          onChange={handleChange}
                          className="w-full px-4 py-3 bg-white rounded-xl border border-gray-200 focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-all text-sm"
                          placeholder="votre@email.com"
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Téléphone</label>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          className="w-full px-4 py-3 bg-white rounded-xl border border-gray-200 focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-all text-sm"
                          placeholder="+229 XX XX XX XX"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Sujet *</label>
                        <input
                          type="text"
                          name="subject"
                          required
                          value={formData.subject}
                          onChange={handleChange}
                          className="w-full px-4 py-3 bg-white rounded-xl border border-gray-200 focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-all text-sm"
                          placeholder="Sujet de votre message"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Message *</label>
                      <textarea
                        name="message"
                        required
                        rows={5}
                        value={formData.message}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-white rounded-xl border border-gray-200 focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-all text-sm resize-none"
                        placeholder="Décrivez votre besoin..."
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-accent to-accent-dark text-white px-8 py-4 rounded-2xl font-semibold hover:shadow-lg hover:shadow-accent/25 transition-all duration-300 hover:-translate-y-0.5"
                    >
                      <Send size={18} />
                      Envoyer le message
                    </button>
                  </form>
                )}
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Map placeholder */}
      <section className="h-96 bg-gray-200 relative">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3965.0!2d2.35!3d6.37!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNsKwMjInMDAuMCJOIDDCsDIxJzAwLjAiRQ!5e0!3m2!1sfr!2sbj!4v1"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Localisation ABENES"
        />
      </section>
    </motion.div>
  );
}
