import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Filter, X, ChevronDown, Grid3X3, LayoutList, SearchX } from 'lucide-react';
import { FadeIn, StaggerContainer, StaggerItem } from '../components/AnimatedSection';
import ProductCard from '../components/ProductCard';
import { categories, getAllProducts } from '../data/products';

export default function Products() {
  const allProducts = getAllProducts();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedSubcategory, setSelectedSubcategory] = useState(null);
  const [showFilters, setShowFilters] = useState(false);
  const [sortBy, setSortBy] = useState('name');

  const filteredProducts = useMemo(() => {
    let products = allProducts;

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      products = products.filter(p =>
        p.name.toLowerCase().includes(query) ||
        p.description.toLowerCase().includes(query) ||
        p.category.toLowerCase().includes(query) ||
        p.subcategory.toLowerCase().includes(query)
      );
    }

    if (selectedCategory) {
      products = products.filter(p => p.categorySlug === selectedCategory);
    }

    if (selectedSubcategory) {
      products = products.filter(p => p.subcategorySlug === selectedSubcategory);
    }

    products.sort((a, b) => {
      if (sortBy === 'name') return a.name.localeCompare(b.name);
      return 0;
    });

    return products;
  }, [allProducts, searchQuery, selectedCategory, selectedSubcategory, sortBy]);

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedCategory(null);
    setSelectedSubcategory(null);
    setSortBy('name');
  };

  const hasActiveFilters = searchQuery || selectedCategory || selectedSubcategory;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {/* Hero */}
      <section className="relative h-[40vh] min-h-[300px] overflow-hidden">
        <img
          src="/images/equipements_de_labo_new.jpg"
          alt="Catalogue de produits"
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
                Catalogue
              </span>
              <h1 className="font-heading text-5xl md:text-6xl font-bold text-white mb-4">
                Nos <span className="text-accent-light">Produits</span>
              </h1>
              <p className="text-white/70 text-lg max-w-xl">
                Explorez notre gamme complète d'équipements médicaux et de laboratoires.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Catalog */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Sidebar Filters */}
            <div className={`lg:w-72 flex-shrink-0 ${showFilters ? 'block' : 'hidden lg:block'}`}>
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 sticky top-24">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="font-semibold text-gray-800">Filtres</h3>
                  {hasActiveFilters && (
                    <button onClick={resetFilters} className="text-sm text-accent hover:underline">
                      Réinitialiser
                    </button>
                  )}
                </div>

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

                {/* Categories */}
                <div className="mb-6">
                  <h4 className="text-sm font-semibold text-gray-700 mb-3">Catégories</h4>
                  <div className="space-y-1">
                    {categories.map((cat) => (
                      <div key={cat.id}>
                        <button
                          onClick={() => {
                            setSelectedCategory(selectedCategory === cat.slug ? null : cat.slug);
                            setSelectedSubcategory(null);
                          }}
                          className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-all flex items-center justify-between ${
                            selectedCategory === cat.slug
                              ? 'bg-accent/10 text-accent font-medium'
                              : 'text-gray-600 hover:bg-gray-50'
                          }`}
                        >
                          {cat.name}
                          <ChevronDown size={14} className={`transition-transform ${selectedCategory === cat.slug ? 'rotate-180' : ''}`} />
                        </button>

                        <AnimatePresence>
                          {selectedCategory === cat.slug && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              className="overflow-hidden ml-4"
                            >
                              {cat.subcategories.map((sub) => (
                                <button
                                  key={sub.id}
                                  onClick={() => setSelectedSubcategory(selectedSubcategory === sub.slug ? null : sub.slug)}
                                  className={`w-full text-left px-3 py-1.5 rounded-lg text-xs transition-all ${
                                    selectedSubcategory === sub.slug
                                      ? 'bg-accent/5 text-accent font-medium'
                                      : 'text-gray-500 hover:bg-gray-50 hover:text-gray-700'
                                  }`}
                                >
                                  {sub.name}
                                </button>
                              ))}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Products Grid */}
            <div className="flex-1">
              {/* Toolbar */}
              <div className="flex items-center justify-between mb-6">
                <p className="text-sm text-gray-500">
                  <span className="font-semibold text-gray-800">{filteredProducts.length}</span> produits trouvés
                </p>
                <button
                  onClick={() => setShowFilters(!showFilters)}
                  className="lg:hidden flex items-center gap-2 px-4 py-2 bg-white rounded-xl border border-gray-200 text-sm"
                >
                  <Filter size={16} />
                  Filtres
                </button>
              </div>

              {/* Grid */}
              {filteredProducts.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredProducts.map((product, i) => (
                    <ProductCard key={product.id} product={product} index={i} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-20">
                  <div className="w-20 h-20 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-4">
                    <SearchX size={40} className="text-gray-400" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">Aucun produit trouvé</h3>
                  <p className="text-gray-500 mb-6">Essayez de modifier vos filtres.</p>
                  <button onClick={resetFilters} className="text-accent hover:underline font-medium">
                    Réinitialiser les filtres
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  );
}
