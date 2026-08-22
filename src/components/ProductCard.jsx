import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Eye, ArrowRight } from 'lucide-react';

export default function ProductCard({ product, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
    >
      <Link
        to={`/produit/${product.slug}`}
        className="group block bg-white rounded-[1.5rem] overflow-hidden shadow-soft hover:shadow-soft-xl transition-all duration-500 border border-gray-100/80 cursor-pointer hover:-translate-y-1"
      >
        {/* Image */}
        <div className="relative aspect-square overflow-hidden bg-gray-50">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
          />
          {/* Overlay on hover */}
          <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

          {/* Hover actions */}
          <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500 delay-100">
            <span className="text-white text-sm font-medium">Voir les détails</span>
            <div className="w-10 h-10 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
              <ArrowRight size={18} className="text-white" />
            </div>
          </div>

          {/* Badge */}
          <div className="absolute top-4 left-4">
            <span className="glass-premium text-primary text-xs font-semibold px-4 py-2 rounded-2xl">
              {product.price}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          <h3 className="font-semibold text-gray-800 group-hover:text-accent transition-colors duration-300 line-clamp-2 mb-2 text-[15px]">
            {product.name}
          </h3>
          <p className="text-sm text-gray-500 line-clamp-2 leading-relaxed">
            {product.description}
          </p>

          {/* View button */}
          <div className="mt-4 flex items-center gap-2 text-accent text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <Eye size={16} />
            <span>Découvrir</span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
