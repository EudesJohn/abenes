import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView } from 'framer-motion';
import { ArrowRight, Target, Eye, Award, Users, Package, Globe } from 'lucide-react';
import { FadeIn, ScaleIn, StaggerContainer, StaggerItem } from '../components/AnimatedSection';
import { team, institutionalPartners } from '../data/products';

function AnimatedCounter({ end, duration = 2 }) {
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

  return <span ref={ref}>{count}</span>;
}

export default function About() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {/* Hero */}
      <section className="relative h-[60vh] min-h-[400px] overflow-hidden">
        <img
          src="/images/abenesFamille-scaled.jpeg"
          alt="À propos d'ABENES"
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
                À propos
              </span>
              <h1 className="font-heading text-5xl md:text-6xl font-bold text-white">
                Découvrez qui<br />
                <span className="text-accent-light">nous sommes</span>
              </h1>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Who we are */}
      <section className="py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <FadeIn direction="left">
              <div>
                <span className="inline-block text-accent text-sm font-semibold uppercase tracking-wider mb-4">
                  Qui sommes-nous ?
                </span>
                <h2 className="font-heading text-4xl font-bold text-primary mb-6">
                  Une entreprise <span className="gradient-text">béninoise</span> d'excellence
                </h2>
                <p className="text-gray-600 leading-relaxed mb-6">
                  Située dans la sous-région ouest africaine, ABENES SARL est une entreprise Béninoise dont le siège est à Cotonou. Nous sommes spécialisées dans l'importation, la distribution des équipements médicaux, équipements de laboratoires, produits chimiques et réactifs de laboratoires.
                </p>
                <p className="text-gray-600 leading-relaxed mb-6">
                  A travers une équipe d'ingénieurs et de techniciens qualifiés formés auprès de nos partenaires, nous assurons la maintenance et les différents services après-vente liés à nos activités, ce qui fait de nous un partenaire fiable auprès de nos clients.
                </p>
                <p className="text-gray-600 leading-relaxed">
                  Notre engagement aux côtés des institutions étatiques, partenaires techniques et financiers actifs dans le domaine de la santé et de la recherche scientifique fait de nous des acteurs expérimentés.
                </p>
              </div>
            </FadeIn>

            <FadeIn direction="right">
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-br from-accent/10 to-medical-green/10 rounded-[2rem] blur-xl" />
                <img
                  src="/images/WhatsApp-Image-2024-12-13-at-23.54.42-1024x684.jpeg"
                  alt="Équipe ABENES"
                  className="relative rounded-[2rem] shadow-soft-xl w-full"
                />
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Vision */}
      <section className="py-28 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="text-center max-w-3xl mx-auto">
              <div className="w-16 h-16 rounded-2xl bg-accent/10 flex items-center justify-center mx-auto mb-6 shadow-sm">
                <Eye size={28} className="text-accent" />
              </div>
              <h2 className="font-heading text-4xl font-bold text-primary mb-6">Notre Vision</h2>
              <p className="text-xl text-gray-600 leading-relaxed mb-8">
                Devenir le leader innovant dans la fourniture d'équipements médicaux et de laboratoires de hautes qualités, permettant aux chercheurs et aux professionnels de la santé du Bénin et de la sous-région de repousser les limites de la science et de la médecine.
              </p>
              <Link
                to="/nos-produits"
                className="group inline-flex items-center gap-2 bg-accent text-white px-8 py-4 rounded-2xl font-semibold hover:shadow-lg hover:shadow-accent/25 transition-all duration-300 hover:-translate-y-0.5"
              >
                Voir Nos Produits
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Mission */}
      <section className="py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="text-center mb-16">
              <span className="inline-block text-accent text-sm font-semibold uppercase tracking-wider mb-4">
                Notre Mission
              </span>
              <h2 className="font-heading text-4xl font-bold text-primary">
                Trois piliers <span className="gradient-text">fondamentaux</span>
              </h2>
            </div>
          </FadeIn>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Award, title: 'Support et Formation', desc: 'Fournir un soutien technique expert et des programmes de formation pour maximiser l\'utilisation et l\'impact de nos équipements.', color: 'from-accent to-accent-dark' },
              { icon: Target, title: 'Innovation Continue', desc: 'Développer et offrir des solutions de pointe qui répondent aux besoins changeants de la recherche et des soins de santé.', color: 'from-medical-green to-medical-green-light' },
              { icon: Eye, title: 'Engagement Vers la Qualité', desc: 'Garantir des produits fiables et performants, tout en respectant les normes les plus élevées de sécurité et d\'efficacité.', color: 'from-primary to-primary-light' },
            ].map((mission, i) => (
              <StaggerItem key={i}>
                <div className="group relative bg-white rounded-[2rem] p-8 shadow-soft hover:shadow-soft-xl transition-all duration-500 border border-gray-100/80 text-center h-full hover:-translate-y-1">
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${mission.color} flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                    <mission.icon size={28} className="text-white" />
                  </div>
                  <h3 className="font-heading text-xl font-bold text-gray-800 mb-3">{mission.title}</h3>
                  <p className="text-gray-500 leading-relaxed">{mission.desc}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Team */}
      <section className="py-28 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="text-center mb-16">
              <span className="inline-block text-accent text-sm font-semibold uppercase tracking-wider mb-4">
                Notre Équipe
              </span>
              <h2 className="font-heading text-4xl font-bold text-primary mb-4">
                Des experts <span className="gradient-text">passionnés</span>
              </h2>
              <p className="text-gray-500 max-w-2xl mx-auto">
                Découvrez les membres dévoués et passionnés de notre équipe, unis pour répondre à vos besoins avec expertise et professionnalisme.
              </p>
            </div>
          </FadeIn>

          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {team.map((member, i) => (
              <StaggerItem key={i}>
                <div className="group bg-white rounded-[2rem] overflow-hidden shadow-soft hover:shadow-soft-xl transition-all duration-500 border border-gray-100/80 hover:-translate-y-1">
                  <div className="relative h-72 overflow-hidden">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/70 via-transparent to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-6">
                      <h3 className="font-heading text-lg font-bold text-white mb-1">{member.name}</h3>
                      <p className="text-accent-light text-sm font-medium">{member.role}</p>
                    </div>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Key figures */}
      <section className="py-28 relative overflow-hidden rounded-t-[2.5rem] mx-4 sm:mx-6 lg:mx-8 mb-8">
        <div className="absolute inset-0 animated-gradient rounded-[2.5rem]" />
        <div className="absolute inset-0 bg-black/20 rounded-[2.5rem]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="text-center mb-16">
              <h2 className="font-heading text-4xl md:text-5xl font-bold text-white mb-4">Nos Chiffres Clés</h2>
            </div>
          </FadeIn>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { label: 'Clients', value: 4000, icon: Users },
              { label: 'Livraisons au Bénin', value: 2100, icon: Package },
              { label: 'À l\'international', value: 500, icon: Globe },
            ].map((stat, i) => (
              <StaggerItem key={i}>
                <div className="text-center p-8 rounded-[2rem] bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/15 transition-all duration-300">
                  <div className="w-14 h-14 rounded-2xl bg-white/20 flex items-center justify-center mx-auto mb-4">
                    <stat.icon size={28} className="text-white" />
                  </div>
                  <div className="font-heading text-5xl md:text-6xl font-bold text-white mb-2">
                    +<AnimatedCounter end={stat.value} />
                  </div>
                  <p className="text-white/70 font-medium">{stat.label}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Institutional Partners */}
      <section className="py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="text-center mb-16">
              <span className="inline-block text-accent text-sm font-semibold uppercase tracking-wider mb-4">
                Nos Partenaires Institutionnels
              </span>
              <h2 className="font-heading text-4xl font-bold text-primary">
                Ils nous font <span className="gradient-text">confiance</span>
              </h2>
            </div>
          </FadeIn>

          <StaggerContainer className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
            {institutionalPartners.map((partner, i) => (
              <StaggerItem key={i}>
                <div className="group flex items-center justify-center p-6 bg-slate-50 rounded-2xl hover:bg-white hover:shadow-soft-lg transition-all duration-300 border border-transparent hover:border-gray-100 h-24">
                  <img
                    src={partner.logo}
                    alt={partner.name}
                    className="max-h-12 max-w-full object-contain grayscale group-hover:grayscale-0 transition-all duration-500 opacity-60 group-hover:opacity-100"
                  />
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>
    </motion.div>
  );
}
