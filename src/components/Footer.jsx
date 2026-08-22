import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, ArrowUpRight } from 'lucide-react';
import { categories } from '../data/products';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-primary text-white overflow-hidden rounded-t-[2rem]">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-medical-green/5 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Link to="/" className="flex items-center gap-3 mb-6 group">
              <motion.div
                whileHover={{ rotate: [0, -10, 10, 0] }}
                transition={{ duration: 0.5 }}
              >
                <img
                  src="/images/logo_abanes-300x246.png"
                  alt="ABENES"
                  className="h-12 w-auto brightness-0 invert"
                />
              </motion.div>
              <div>
                <span className="text-xl font-bold font-heading block">ABENES</span>
                <span className="text-[10px] text-white/50 tracking-widest uppercase">
                  SARL
                </span>
              </div>
            </Link>
            <p className="text-white/60 text-sm leading-relaxed mb-6">
              Votre partenaire de confiance pour la vente et la distribution d'équipements médicaux et de laboratoires de qualité.
            </p>
            <div className="flex items-center gap-2 text-sm text-white/40">
              <img
                src="https://ethixbase360.com/wp-content/uploads/2023/03/Tcertified-Logo-002.png"
                alt="Tcertified"
                className="h-8 brightness-0 invert opacity-50"
              />
            </div>
          </motion.div>

          {/* Quick links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <h3 className="text-sm font-semibold uppercase tracking-wider text-accent mb-6">
              Navigation
            </h3>
            <ul className="space-y-3">
              {[
                { name: 'Accueil', path: '/' },
                { name: 'À propos', path: '/a-propos' },
                { name: 'Nos produits', path: '/nos-produits' },
                { name: 'Blog', path: '/blog' },
                { name: 'Nous contacter', path: '/nous-contacter' },
              ].map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-white/60 hover:text-accent transition-all duration-300 text-sm flex items-center gap-1 group"
                  >
                    <ArrowUpRight size={14} className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Categories */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h3 className="text-sm font-semibold uppercase tracking-wider text-accent mb-6">
              Catégories
            </h3>
            <ul className="space-y-3">
              {categories.map((cat) => (
                <li key={cat.id}>
                  <Link
                    to={`/categorie/${cat.slug}`}
                    className="text-white/60 hover:text-accent transition-all duration-300 text-sm flex items-center gap-1 group"
                  >
                    <ArrowUpRight size={14} className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <h3 className="text-sm font-semibold uppercase tracking-wider text-accent mb-6">
              Contact
            </h3>
            <ul className="space-y-4">
              <li>
                <a href="tel:+2290120212574" className="flex items-start gap-3 text-white/60 hover:text-accent transition-all group">
                  <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center flex-shrink-0 group-hover:bg-accent/20 transition-all">
                    <Phone size={16} />
                  </div>
                  <span className="text-sm pt-2">+229 01 20 21 25 74</span>
                </a>
              </li>
              <li>
                <a href="mailto:contact@abenes.bj" className="flex items-start gap-3 text-white/60 hover:text-accent transition-all group">
                  <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center flex-shrink-0 group-hover:bg-accent/20 transition-all">
                    <Mail size={16} />
                  </div>
                  <span className="text-sm pt-2">contact@abenes.bj</span>
                </a>
              </li>
              <li>
                <div className="flex items-start gap-3 text-white/60">
                  <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center flex-shrink-0">
                    <MapPin size={16} />
                  </div>
                  <span className="text-sm pt-2 whitespace-pre-line">Cotonou Zogbo C/1881{'\n'}06BP1280, Bénin</span>
                </div>
              </li>
            </ul>
          </motion.div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/40 text-sm">
            © {currentYear} ABENES SARL. Tous droits réservés.
          </p>
          <p className="text-white/40 text-sm flex items-center gap-1">
            Fait par Eudes Johnson
          </p>
        </div>
      </div>
    </footer>
  );
}
