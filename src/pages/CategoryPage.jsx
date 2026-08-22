import { useState, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronRight, Filter, Search, AlertCircle, Package } from 'lucide-react';
import { FadeIn, StaggerContainer, StaggerItem } from '../components/AnimatedSection';
import ProductCard from '../components/ProductCard';
import { getCategoryBySlug, getSubcategoryProducts, categories } from '../data/products';

export default function CategoryPage() {
  const { categorySlug, subcategorySlug } = useParams();
  const category = getCategoryBySlug(categorySlug);
  const [selectedSub, setSelectedSub] = useState(subcategorySlug || null);
  const [searchQuery, setSearchQuery] = useState('');

  if (!category) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-20 h-20 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-4">
            <AlertCircle size={40} className="text-gray-400" />
          </div>
          <h1 className="text-2xl font-bold mb-4">Catégorie non trouvée</h1>
          <Link to="/nos-produits" className="text-accent hover:underline">
            Retour au catalogue
          </Link>
        </div>
      </div>
    );
  }

  const products = useMemo(() => {
    let prods = selectedSub
      ? getSubcategoryProducts(categorySlug, selectedSub)
      : category.subcategories.flatMap(sub => sub.products);

    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      prods = prods.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
      );
    }

    return prods;
  }, [category, categorySlug, selectedSub, searchQuery]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {/* Hero */}
      <section className="relative h-[50vh] min-h-[350px] overflow-hidden">
        <img
          src={category.image}
          alt={category.name}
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
              <div className="flex items-center gap-2 text-white/60 text-sm mb-4">
                <Link to="/" className="hover:text-white transition-colors">Accueil</Link>
                <ChevronRight size={14} />
                <Link to="/nos-produits" className="hover:text-white transition-colors">Produits</Link>
                <ChevronRight size={14} />
                <span className="text-white">{category.name}</span>
              </div>
              <h1 className="font-heading text-5xl md:text-6xl font-bold text-white">
                {category.name}
              </h1>
              <p className="text-white/70 text-lg mt-4 max-w-xl">
                {category.description}
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Sidebar */}
            <div className="lg:w-72 flex-shrink-0">
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 sticky top-24">
                {/* Search */}
                <div className="relative mb-6">
                  <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Rechercher..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 bg-gray-50 rounded-xl border border-gray-200 focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-all text-sm"
                  />
                </div>

                <h3 className="text-sm font-semibold text-gray-700 mb-3">Sous-catégories</h3>
                <div className="space-y-1">
                  <button
                    onClick={() => setSelectedSub(null)}
                    className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-all ${
                      !selectedSub
                        ? 'bg-accent/10 text-accent font-medium'
                        : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    Tous ({category.subcategories.reduce((acc, sub) => acc + sub.products.length, 0)})
                  </button>
                  {category.subcategories.map((sub) => (
                    <button
                      key={sub.id}
                      onClick={() => setSelectedSub(selectedSub === sub.slug ? null : sub.slug)}
                      className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-all ${
                        selectedSub === sub.slug
                          ? 'bg-accent/10 text-accent font-medium'
                          : 'text-gray-600 hover:bg-gray-50'
                      }`}
                    >
                      {sub.name} ({sub.products.length})
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Products */}
            <div className="flex-1">
              <div className="flex items-center justify-between mb-6">
                <p className="text-sm text-gray-500">
                  <span className="font-semibold text-gray-800">{products.length}</span> produits
                </p>
              </div>

              {products.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {products.map((product, i) => (
                    <ProductCard key={product.id} product={product} index={i} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-20 bg-white rounded-2xl">
                  <div className="w-20 h-20 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-4">
                    <Package size={40} className="text-gray-400" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">Aucun produit</h3>
                  <p className="text-gray-500">Aucun produit dans cette catégorie pour le moment.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  );
}
