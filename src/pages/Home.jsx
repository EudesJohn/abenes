import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import { ArrowRight, Shield, Truck, CreditCard, DollarSign, ChevronLeft, ChevronRight, Users, Package, Globe } from 'lucide-react';
import { FadeIn, ScaleIn, StaggerContainer, StaggerItem } from '../components/AnimatedSection';
import ProductCard from '../components/ProductCard';
import { categories, partners, getAllProducts } from '../data/products';

// Animated counter
function AnimatedCounter({ end, duration = 2, suffix = '' }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const increment = end / (duration * 60);
      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, 1000 / 60);
      return () => clearInterval(timer);
    }
  }, [isInView, end, duration]);

  return (
    <span ref={ref} className="font-heading text-5xl md:text-6xl font-bold gradient-text">
      +{count}{suffix}
    </span>
  );
}

// Logo ticker
function PartnerTicker() {
  return (
    <div className="relative overflow-hidden py-8">
      <div className="flex animate-[scroll_30s_linear_infinite]">
        {[...partners, ...partners, ...partners].map((partner, i) => (
          <div
            key={i}
            className="flex-shrink-0 mx-8 flex items-center justify-center h-16 w-40 grayscale hover:grayscale-0 transition-all duration-500 opacity-50 hover:opacity-100"
          >
            <img
              src={partner.logo}
              alt={partner.name}
              className="max-h-12 max-w-full object-contain"
            />
          </div>
        ))}
      </div>
      <style>{`
        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-33.333%); }
        }
      `}</style>
    </div>
  );
}

// Selection carousel
function SelectionCarousel() {
  const products = getAllProducts().filter(p =>
    ['assistance-assis-debout-abmk-at01', 'fauteuil-inclinable-abya-ds-r03', 'lit-de-long-sejour-electrique-abya-dh5-3', 'semi-automate-dhemostase-humaclot-junior', 'table-daccouchemen-abmc-c06', 'table-dexamen-gynecologique-abmc-d19'].includes(p.slug)
  );
  const [current, setCurrent] = useState(0);
  const itemsPerView = typeof window !== 'undefined' && window.innerWidth < 768 ? 1 : 3;

  const next = () => setCurrent((prev) => (prev + 1) % products.length);
  const prev = () => setCurrent((prev) => (prev - 1 + products.length) % products.length);

  return (
    <div className="relative">
      <div className="overflow-hidden rounded-[2rem]">
        <motion.div
          className="flex gap-6"
          animate={{ x: `-${current * (100 / itemsPerView + 2)}%` }}
          transition={{ type: 'spring', stiffness: 100, damping: 20 }}
        >
          {products.map((product, i) => (
            <div key={product.id} className="flex-shrink-0 w-full md:w-[calc(33.333%-1rem)]">
              <ProductCard product={product} index={i} />
            </div>
          ))}
        </motion.div>
      </div>

      {/* Navigation */}
      <div className="flex items-center justify-center gap-4 mt-8">
        <button
          onClick={prev}
          className="w-12 h-12 rounded-2xl border-2 border-gray-200 flex items-center justify-center hover:bg-accent hover:border-accent hover:text-white transition-all duration-300"
        >
          <ChevronLeft size={20} />
        </button>
        <div className="flex gap-2">
          {products.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`h-2 rounded-full transition-all duration-300 ${
                i === current ? 'w-8 bg-accent' : 'w-2 bg-gray-300'
              }`}
            />
          ))}
        </div>
        <button
          onClick={next}
          className="w-12 h-12 rounded-2xl border-2 border-gray-200 flex items-center justify-center hover:bg-accent hover:border-accent hover:text-white transition-all duration-300"
        >
          <ChevronRight size={20} />
        </button>
      </div>
    </div>
  );
}

export default function Home() {
  const { scrollYProgress } = useScroll();
  const heroScale = useTransform(scrollYProgress, [0, 0.3], [1, 1.1]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]);

  const advantages = [
    { icon: Truck, title: 'Livraisons rapides', desc: 'Recevez vos produits en un temps record grâce à notre service de livraison efficace et fiable.' },
    { icon: Shield, title: 'Garanties légales', desc: 'Des produits avec une couverture de garanties légales conforme à la réglementation.' },
    { icon: CreditCard, title: 'Paiements sécurisés', desc: 'Transactions en ligne 100% sûres grâce à notre système de paiement protégé.' },
    { icon: DollarSign, title: 'Coûts raisonnables', desc: 'Des produits aux meilleurs tarifs et sans frais cachés pour un excellent rapport qualité-prix.' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {/* Hero Section */}
      <section className="relative h-screen overflow-hidden">
        {/* Background image with parallax */}
        <motion.div
          className="absolute inset-0"
          style={{ scale: heroScale }}
        >
          <img
            src="/images/abenesFamille-scaled.jpeg"
            alt="Équipe ABENES"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/70 to-primary/40" />
        </motion.div>

        {/* Animated decorative shapes */}
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
            className="absolute -top-20 -right-20 w-96 h-96 border border-white/10 rounded-full"
          />
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 80, repeat: Infinity, ease: 'linear' }}
            className="absolute -bottom-40 -left-40 w-[500px] h-[500px] border border-white/5 rounded-full"
          />
        </div>

        {/* Content */}
        <motion.div
          style={{ opacity: heroOpacity }}
          className="relative h-full flex items-center"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <div className="max-w-2xl">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl px-5 py-2.5 mb-6"
              >
                <div className="w-2 h-2 bg-accent rounded-full animate-pulse" />
                <span className="text-white/80 text-sm font-medium">Fournisseur d'équipements médicaux</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.8 }}
                className="font-heading text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 leading-[1.1]"
              >
                Bienvenue chez votre
                <span className="block text-accent-light">équipementier</span>
                <span className="block text-accent">médical</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.8 }}
                className="text-white/70 text-lg mb-10 leading-relaxed max-w-lg"
              >
                ABENES SARL, votre partenaire de confiance pour la vente et la distribution d'équipements médicaux et de laboratoires de qualité au Bénin et en Afrique de l'Ouest.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8, duration: 0.8 }}
                className="flex flex-col sm:flex-row gap-4"
              >
                <Link
                  to="/a-propos"
                  className="group inline-flex items-center gap-3 bg-white text-primary px-8 py-4 rounded-2xl font-semibold hover:shadow-2xl hover:shadow-white/20 transition-all duration-500 hover:-translate-y-1"
                >
                  Qui sommes-nous ?
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  to="/nos-produits"
                  className="group inline-flex items-center gap-3 bg-white/10 backdrop-blur-sm border border-white/20 text-white px-8 py-4 rounded-2xl font-semibold hover:bg-white/20 transition-all duration-500"
                >
                  Nos produits
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </Link>
              </motion.div>
            </div>
          </div>

          {/* Scroll indicator */}
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute bottom-8 left-1/2 -translate-x-1/2"
          >
            <div className="w-7 h-11 border-2 border-white/30 rounded-full flex justify-center pt-2">
              <motion.div
                animate={{ y: [0, 12, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="w-1.5 h-1.5 bg-white rounded-full"
              />
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* Mission Section */}
      <section className="py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="text-center mb-16">
              <span className="inline-block text-accent text-sm font-semibold uppercase tracking-wider mb-4">
                Notre Mission
              </span>
              <h2 className="font-heading text-4xl md:text-5xl font-bold text-primary">
                Ce qui nous <span className="gradient-text">anime</span>
              </h2>
            </div>
          </FadeIn>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: 'Support et Formation', desc: 'Fournir un soutien technique expert et des programmes de formation pour maximiser l\'utilisation et l\'impact de nos équipements.', color: 'from-accent to-accent-dark' },
              { title: 'Innovation Continue', desc: 'Développer et offrir des solutions de pointe qui répondent aux besoins changeants de la recherche et des soins de santé.', color: 'from-medical-green to-medical-green-light' },
              { title: 'Engagement Vers la Qualité', desc: 'Garantir des produits fiables et performants, tout en respectant les normes les plus élevées de sécurité et d\'efficacité.', color: 'from-primary to-primary-light' },
            ].map((mission, i) => (
              <StaggerItem key={i}>
                <div className="group relative bg-white rounded-[2rem] p-8 shadow-soft hover:shadow-soft-xl transition-all duration-500 border border-gray-100/80 h-full hover:-translate-y-1">
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${mission.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                    <span className="text-white font-bold text-xl font-heading">{i + 1}</span>
                  </div>
                  <h3 className="font-heading text-xl font-bold text-gray-800 mb-3">{mission.title}</h3>
                  <p className="text-gray-500 leading-relaxed">{mission.desc}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Why choose us */}
      <section className="py-28 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="text-center mb-16">
              <span className="inline-block text-accent text-sm font-semibold uppercase tracking-wider mb-4">
                Pourquoi nous choisir
              </span>
              <h2 className="font-heading text-4xl md:text-5xl font-bold text-primary">
                Des avantages <span className="gradient-text">inégalés</span>
              </h2>
            </div>
          </FadeIn>

          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {advantages.map((adv, i) => (
              <StaggerItem key={i}>
                <div className="group text-center p-8 rounded-[2rem] bg-white hover:shadow-soft-xl transition-all duration-500 border border-gray-100/80 h-full hover:-translate-y-1">
                  <div className="w-16 h-16 rounded-2xl bg-accent/10 flex items-center justify-center mx-auto mb-6 group-hover:bg-accent group-hover:scale-110 transition-all duration-500 shadow-sm group-hover:shadow-lg">
                    <adv.icon size={28} className="text-accent group-hover:text-white transition-colors duration-500" />
                  </div>
                  <h3 className="font-semibold text-gray-800 mb-3">{adv.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{adv.desc}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Partners */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="text-center mb-12">
              <span className="inline-block text-accent text-sm font-semibold uppercase tracking-wider mb-4">
                Nos Partenaires
              </span>
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary">
                Ils nous font <span className="gradient-text">confiance</span>
              </h2>
            </div>
          </FadeIn>
          <PartnerTicker />
        </div>
      </section>

      {/* Selection Exclusive */}
      <section className="py-28 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="text-center mb-16">
              <span className="inline-block text-accent text-sm font-semibold uppercase tracking-wider mb-4">
                Notre Sélection Exclusive
              </span>
              <h2 className="font-heading text-4xl md:text-5xl font-bold text-primary mb-4">
                Produits <span className="gradient-text">vedettes</span>
              </h2>
              <p className="text-gray-500 max-w-2xl mx-auto">
                Découvrez notre sélection d'équipements médicaux les plus demandés.
              </p>
            </div>
          </FadeIn>
          <SelectionCarousel />
        </div>
      </section>

      {/* Categories */}
      <section className="py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="text-center mb-16">
              <span className="inline-block text-accent text-sm font-semibold uppercase tracking-wider mb-4">
                Nos Catégories
              </span>
              <h2 className="font-heading text-4xl md:text-5xl font-bold text-primary">
                Explorez notre <span className="gradient-text">catalogue</span>
              </h2>
            </div>
          </FadeIn>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {categories.map((cat, i) => (
              <StaggerItem key={cat.id}>
                <Link
                  to={`/categorie/${cat.slug}`}
                  className="group block relative rounded-[2rem] overflow-hidden h-80 cursor-pointer shadow-soft hover:shadow-soft-xl transition-all duration-500 hover:-translate-y-1"
                >
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/40 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-8">
                    <h3 className="font-heading text-2xl font-bold text-white mb-2">{cat.name}</h3>
                    <p className="text-white/70 text-sm mb-4">{cat.description}</p>
                    <span className="inline-flex items-center gap-2 text-accent text-sm font-semibold group-hover:gap-3 transition-all duration-300">
                      Lire plus <ArrowRight size={16} />
                    </span>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-28 relative overflow-hidden rounded-t-[2.5rem] mx-4 sm:mx-6 lg:mx-8 mb-8">
        <div className="absolute inset-0 animated-gradient rounded-[2.5rem]" />
        <div className="absolute inset-0 rounded-[2.5rem]">
          <div className="absolute top-0 left-0 w-96 h-96 bg-white/5 rounded-full -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/5 rounded-full translate-x-1/2 translate-y-1/2" />
        </div>
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <FadeIn>
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-white mb-6">
              Prêt à équiper votre établissement ?
            </h2>
            <p className="text-white/70 text-lg mb-10 max-w-2xl mx-auto">
              Contactez-nous dès aujourd'hui pour découvrir notre gamme complète d'équipements médicaux et obtenir un devis personnalisé.
            </p>
            <Link
              to="/nous-contacter"
              className="group inline-flex items-center gap-3 bg-white text-primary px-10 py-4 rounded-2xl font-bold hover:shadow-2xl hover:shadow-white/20 transition-all duration-500 hover:-translate-y-1"
            >
              Demander un devis
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </FadeIn>
        </div>
      </section>
    </motion.div>
  );
}
