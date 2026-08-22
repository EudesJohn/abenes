import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ChevronLeft, ChevronRight, Phone, Mail, Share2, Printer, AlertCircle } from 'lucide-react';
import { FadeIn, StaggerContainer, StaggerItem } from '../components/AnimatedSection';
import ProductCard from '../components/ProductCard';
import { getProductBySlug, getAllProducts } from '../data/products';

export default function ProductDetail() {
  const { slug } = useParams();
  const product = getProductBySlug(slug);
  const [selectedImage, setSelectedImage] = useState(0);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-20 h-20 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-4">
            <AlertCircle size={40} className="text-gray-400" />
          </div>
          <h1 className="text-2xl font-bold mb-4">Produit non trouvé</h1>
          <Link to="/nos-produits" className="text-accent hover:underline">
            Retour au catalogue
          </Link>
        </div>
      </div>
    );
  }

  const images = product.images || [product.image];
  const allProducts = getAllProducts().filter(p => p.id !== product.id).slice(0, 4);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {/* Breadcrumb */}
      <div className="bg-gray-50 py-4 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <Link to="/" className="hover:text-accent transition-colors">Accueil</Link>
            <span>/</span>
            <Link to="/nos-produits" className="hover:text-accent transition-colors">Produits</Link>
            <span>/</span>
            <Link to={`/categorie/${product.category.slug}`} className="hover:text-accent transition-colors">
              {product.category.name}
            </Link>
            <span>/</span>
            <span className="text-gray-800 font-medium">{product.name}</span>
          </div>
        </div>
      </div>

      {/* Product Detail */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Image Gallery */}
            <FadeIn direction="left">
              <div className="space-y-4">
                {/* Main Image */}
                <div className="relative aspect-square rounded-3xl overflow-hidden bg-gray-50 group">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={selectedImage}
                      src={images[selectedImage]}
                      alt={product.name}
                      initial={{ opacity: 0, scale: 1.05 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.3 }}
                      className="w-full h-full object-contain p-8"
                    />
                  </AnimatePresence>

                  {/* Navigation arrows */}
                  {images.length > 1 && (
                    <>
                      <button
                        aria-label="Image précédente"
                        onClick={() => setSelectedImage(prev => prev > 0 ? prev - 1 : images.length - 1)}
                        className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center shadow-lg opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white cursor-pointer"
                      >
                        <ChevronLeft size={20} />
                      </button>
                      <button
                        aria-label="Image suivante"
                        onClick={() => setSelectedImage(prev => prev < images.length - 1 ? prev + 1 : 0)}
                        className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center shadow-lg opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white cursor-pointer"
                      >
                        <ChevronRight size={20} />
                      </button>
                    </>
                  )}
                </div>

                {/* Thumbnails */}
                {images.length > 1 && (
                  <div className="flex gap-3">
                    {images.map((img, i) => (
                      <button
                        key={i}
                        onClick={() => setSelectedImage(i)}
                        aria-label={`Image ${i + 1} de ${product.name}`}
                        className={`relative w-20 h-20 rounded-xl overflow-hidden border-2 transition-all duration-300 cursor-pointer ${
                          i === selectedImage
                            ? 'border-accent shadow-lg shadow-accent/20'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        <img src={img} alt={`${product.name} - Vue ${i + 1}`} className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </FadeIn>

            {/* Product Info */}
            <FadeIn direction="right">
              <div className="space-y-6">
                <div>
                  <span className="inline-block bg-accent/10 text-accent text-xs font-semibold px-3 py-1.5 rounded-full mb-4">
                    {product.subcategory.name}
                  </span>
                  <h1 className="font-heading text-3xl md:text-4xl font-bold text-primary mb-4">
                    {product.name}
                  </h1>
                  <div className="flex items-center gap-3 mb-6">
                    <span className="text-2xl font-bold text-accent">{product.price}</span>
                  </div>
                </div>

                <div className="prose prose-gray max-w-none">
                  <p className="text-gray-600 leading-relaxed text-lg">
                    {product.description}
                  </p>
                </div>

                {/* Actions */}
                <div className="flex flex-col sm:flex-row gap-3 pt-4">
                  <a
                    href="tel:+2290120212574"
                    className="flex-1 flex items-center justify-center gap-2 bg-accent text-white px-8 py-4 rounded-2xl font-semibold hover:bg-accent-dark transition-all duration-300 hover:shadow-lg hover:shadow-accent/25"
                  >
                    <Phone size={20} />
                    Demander un devis
                  </a>
                  <a
                    href="mailto:contact@abenes.bj"
                    className="flex-1 flex items-center justify-center gap-2 border-2 border-gray-200 text-gray-700 px-8 py-4 rounded-2xl font-semibold hover:border-accent hover:text-accent transition-all duration-300"
                  >
                    <Mail size={20} />
                    Envoyer un email
                  </a>
                </div>

                {/* Share */}
                <div className="flex items-center gap-4 pt-4 border-t border-gray-100">
                  <span className="text-sm text-gray-500">Partager :</span>
                  <button aria-label="Partager le produit" className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-accent hover:text-white transition-all cursor-pointer">
                    <Share2 size={16} />
                  </button>
                  <button aria-label="Imprimer la page" className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-accent hover:text-white transition-all cursor-pointer">
                    <Printer size={16} />
                  </button>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Related Products */}
      {allProducts.length > 0 && (
        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <FadeIn>
              <h2 className="font-heading text-3xl font-bold text-primary mb-10">
                Produits <span className="gradient-text">similaires</span>
              </h2>
            </FadeIn>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {allProducts.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} />
              ))}
            </div>
          </div>
        </section>
      )}
    </motion.div>
  );
}
