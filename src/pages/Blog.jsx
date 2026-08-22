import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, ArrowRight, FileText } from 'lucide-react';
import { FadeIn, StaggerContainer, StaggerItem } from '../components/AnimatedSection';
import { blogPosts } from '../data/products';

export default function Blog() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {/* Hero */}
      <section className="relative h-[40vh] min-h-[300px] overflow-hidden">
        <div className="absolute inset-0 animated-gradient" />
        <div className="absolute inset-0 bg-black/20" />
        <div className="relative h-full flex items-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <span className="inline-block text-accent text-sm font-semibold uppercase tracking-wider mb-4">
                Blog
              </span>
              <h1 className="font-heading text-5xl md:text-6xl font-bold text-white">
                Actualités & <span className="text-accent-light">Conseils</span>
              </h1>
              <p className="text-white/70 text-lg mt-4 max-w-xl">
                Suivez notre blog pour être informé des dernières actualités sur les équipements médicaux.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Posts */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {blogPosts.length > 0 ? (
            <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {blogPosts.map((post, i) => (
                <StaggerItem key={post.id}>
                  <Link
                    to={`/blog/${post.slug}`}
                    className="group block bg-white rounded-[2rem] overflow-hidden shadow-soft hover:shadow-soft-xl transition-all duration-500 border border-gray-100/80 h-full cursor-pointer hover:-translate-y-1"
                  >
                    <div className="relative h-56 overflow-hidden">
                      <img
                        src={post.image}
                        alt={post.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                    </div>
                    <div className="p-6">
                      <div className="flex items-center gap-2 text-sm text-gray-400 mb-3">
                        <Calendar size={14} />
                        {post.date}
                      </div>
                      <h2 className="font-heading text-xl font-bold text-gray-800 group-hover:text-accent transition-colors mb-3 line-clamp-2">
                        {post.title}
                      </h2>
                      <p className="text-gray-500 text-sm leading-relaxed line-clamp-3 mb-4">
                        {post.excerpt}
                      </p>
                      <span className="inline-flex items-center gap-2 text-accent text-sm font-semibold group-hover:gap-3 transition-all duration-300">
                        Lire l'article <ArrowRight size={16} />
                      </span>
                    </div>
                  </Link>
                </StaggerItem>
              ))}
            </StaggerContainer>
          ) : (
            <div className="text-center py-20 bg-white rounded-[2rem] shadow-soft">
              <div className="w-20 h-20 rounded-2xl bg-gray-100 flex items-center justify-center mx-auto mb-4">
                <FileText size={40} className="text-gray-400" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Bientôt disponible</h3>
              <p className="text-gray-500">Notre blog sera bientôt disponible.</p>
            </div>
          )}
        </div>
      </section>
    </motion.div>
  );
}
