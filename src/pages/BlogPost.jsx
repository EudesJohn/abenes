import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, ArrowLeft, ChevronRight, AlertCircle } from 'lucide-react';
import { FadeIn } from '../components/AnimatedSection';
import { blogPosts } from '../data/products';

export default function BlogPost() {
  const { slug } = useParams();
  const post = blogPosts.find(p => p.slug === slug);

  if (!post) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-20 h-20 rounded-2xl bg-gray-100 flex items-center justify-center mx-auto mb-4">
            <AlertCircle size={40} className="text-gray-400" />
          </div>
          <h1 className="text-2xl font-bold mb-4">Article non trouvé</h1>
          <Link to="/blog" className="text-accent hover:underline">
            Retour au blog
          </Link>
        </div>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {/* Hero */}
      <section className="relative h-[50vh] min-h-[400px] overflow-hidden">
        <img
          src={post.image}
          alt={post.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/40 to-transparent" />
        <div className="relative h-full flex items-end">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 w-full pb-12">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <div className="flex items-center gap-2 text-white/60 text-sm mb-4">
                <Link to="/" className="hover:text-white transition-colors">Accueil</Link>
                <ChevronRight size={14} />
                <Link to="/blog" className="hover:text-white transition-colors">Blog</Link>
                <ChevronRight size={14} />
                <span className="text-white">{post.title}</span>
              </div>
              <div className="flex items-center gap-2 text-white/60 text-sm mb-4">
                <Calendar size={14} />
                {post.date}
              </div>
              <h1 className="font-heading text-4xl md:text-5xl font-bold text-white">
                {post.title}
              </h1>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="bg-slate-50 rounded-[2rem] p-8 md:p-12 shadow-soft">
              <div className="prose prose-lg prose-gray max-w-none">
                <p className="text-xl text-gray-600 leading-relaxed mb-8">
                  {post.excerpt}
                </p>
                <p className="text-gray-600 leading-relaxed">
                  {post.content}
                </p>
              </div>
            </div>
          </FadeIn>

          {/* Gallery */}
          {post.gallery && post.gallery.length > 0 && (
            <FadeIn>
              <div className="mt-12">
                <h2 className="font-heading text-2xl font-bold text-primary mb-6">Galerie photos</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {post.gallery.map((img, i) => (
                    <div key={i} className="relative aspect-square rounded-2xl overflow-hidden group shadow-soft">
                      <img
                        src={img}
                        alt={`Photo ${i + 1}`}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </FadeIn>
          )}

          {/* Back link */}
          <div className="mt-12 pt-8 border-t border-gray-100">
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 text-accent hover:text-accent-dark transition-colors font-medium"
            >
              <ArrowLeft size={18} />
              Retour au blog
            </Link>
          </div>
        </div>
      </section>
    </motion.div>
  );
}
