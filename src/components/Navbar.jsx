import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronDown, Phone, Mail } from 'lucide-react';
import { categories } from '../data/products';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
    setActiveDropdown(null);
  }, [location]);

  const navLinks = [
    { name: 'Accueil', path: '/' },
    { name: 'À propos', path: '/a-propos' },
    { name: 'Nos produits', path: '/nos-produits', hasDropdown: true },
    { name: 'Blog', path: '/blog' },
    { name: 'Nous contacter', path: '/nous-contacter' },
  ];

  return (
    <>
      {/* Top bar */}
      <motion.div
        initial={{ y: -40 }}
        animate={{ y: 0 }}
        className="bg-primary text-white text-sm py-2 hidden lg:block"
      >
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
          <div className="flex items-center gap-6">
            <a href="tel:+2290120212574" className="flex items-center gap-2 hover:text-accent transition-colors">
              <Phone size={14} />
              <span>+229 01 20 21 25 74</span>
            </a>
            <a href="mailto:contact@abenes.bj" className="flex items-center gap-2 hover:text-accent transition-colors">
              <Mail size={14} />
              <span>contact@abenes.bj</span>
            </a>
          </div>
          <div className="text-white/60">
            Cotonou, Bénin
          </div>
        </div>
      </motion.div>

      {/* Main navbar */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ type: 'spring', stiffness: 100, damping: 20 }}
        className={`sticky top-0 z-50 transition-all duration-500 ${
          isScrolled
            ? 'bg-white/80 backdrop-blur-xl shadow-lg shadow-black/5'
            : 'bg-white'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 group">
              <motion.div
                whileHover={{ rotate: [0, -10, 10, 0] }}
                transition={{ duration: 0.5 }}
              >
                <img
                  src="/images/logo_abanes-300x246.png"
                  alt="ABENES"
                  className="h-14 w-auto"
                />
              </motion.div>
              <div className="hidden sm:block">
                <span className="text-xl font-bold font-heading text-primary block leading-tight">
                  ABENES
                </span>
                <span className="text-[10px] text-gray-500 tracking-widest uppercase">
                  Équipements Médicaux
                </span>
              </div>
            </Link>

            {/* Desktop nav */}
            <div className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <div
                  key={link.name}
                  className="relative"
                  onMouseEnter={() => link.hasDropdown && setActiveDropdown(link.name)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <Link
                    to={link.path}
                    className={`relative px-4 py-2 text-sm font-medium transition-colors duration-300 flex items-center gap-1 ${
                      location.pathname === link.path
                        ? 'text-accent'
                        : 'text-gray-700 hover:text-accent'
                    }`}
                  >
                    {link.name}
                    {link.hasDropdown && <ChevronDown size={14} />}
                    {location.pathname === link.path && (
                      <motion.div
                        layoutId="navbar-indicator"
                        className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-accent to-medical-green rounded-full"
                      />
                    )}
                  </Link>

                  {/* Dropdown */}
                  <AnimatePresence>
                    {link.hasDropdown && activeDropdown === link.name && (
                      <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                        transition={{ duration: 0.2 }}
                        className="absolute top-full left-0 w-80 bg-white rounded-2xl shadow-2xl shadow-black/10 border border-gray-100 py-4 mt-2"
                      >
                        {categories.map((cat) => (
                          <Link
                            key={cat.id}
                            to={`/categorie/${cat.slug}`}
                            className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition-colors group"
                          >
                            <div className="w-10 h-10 rounded-xl overflow-hidden bg-gray-100 flex-shrink-0">
                              <img
                                src={cat.image}
                                alt={cat.name}
                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                              />
                            </div>
                            <div>
                              <span className="text-sm font-medium text-gray-800 group-hover:text-accent transition-colors">
                                {cat.name}
                              </span>
                              <span className="block text-xs text-gray-400">
                                {cat.subcategories.length} sous-catégories
                              </span>
                            </div>
                          </Link>
                        ))}
                        <div className="border-t border-gray-100 mt-2 pt-2 px-4">
                          <Link
                            to="/nos-produits"
                            className="text-sm text-accent font-medium hover:text-accent-dark transition-colors"
                          >
                            Voir tout le catalogue →
                          </Link>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>

            {/* CTA + Mobile toggle */}
            <div className="flex items-center gap-3">
              <Link
                to="/nous-contacter"
                className="hidden lg:flex items-center gap-2 bg-gradient-to-r from-accent to-accent-dark text-white px-6 py-2.5 rounded-full text-sm font-semibold hover:shadow-lg hover:shadow-accent/25 transition-all duration-300 hover:-translate-y-0.5"
              >
                <Phone size={16} />
                Nous contacter
              </Link>

              <button
                onClick={() => setIsOpen(!isOpen)}
                className="lg:hidden p-2 rounded-xl hover:bg-gray-100 transition-colors"
              >
                {isOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="lg:hidden overflow-hidden border-t border-gray-100"
            >
              <div className="py-4 px-4 space-y-1">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    to={link.path}
                    className={`block px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                      location.pathname === link.path
                        ? 'bg-accent/10 text-accent'
                        : 'text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    {link.name}
                  </Link>
                ))}
                <Link
                  to="/nous-contacter"
                  className="block px-4 py-3 bg-gradient-to-r from-accent to-accent-dark text-white rounded-xl text-sm font-semibold text-center mt-4"
                >
                  Nous contacter
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </>
  );
}
