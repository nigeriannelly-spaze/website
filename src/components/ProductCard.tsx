import React from "react";
import { Link } from "react-router-dom";
import { Product } from "../types";
import { ShoppingBag, Star } from "lucide-react";
import { motion } from "motion/react";

export function ProductCard({ product }: { product: Product }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group relative bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100"
    >
      <Link to={`/product/${product.id}`} className="block relative aspect-[4/5] overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute top-4 left-4">
          <span className="bg-white/90 backdrop-blur-sm text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full text-gray-900 shadow-sm">
            {product.category}
          </span>
        </div>
        <div className="absolute bottom-4 right-4 translate-y-12 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
          <button className="bg-green-800 text-white p-3 rounded-full shadow-lg hover:bg-green-700 transition-colors">
            <ShoppingBag className="w-5 h-5" />
          </button>
        </div>
      </Link>

      <div className="p-5">
        <div className="flex items-center justify-between mb-2">
          <span className="text-[10px] font-bold text-green-700 uppercase tracking-widest">{product.gender}</span>
          <div className="flex items-center space-x-1">
            <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
            <span className="text-[10px] font-bold text-gray-500">4.8</span>
          </div>
        </div>
        <Link to={`/product/${product.id}`} className="block group-hover:text-green-800 transition-colors">
          <h3 className="text-lg font-bold text-gray-900 leading-tight mb-2 truncate">
            {product.name}
          </h3>
        </Link>
        <p className="text-xl font-black text-gray-900">
          ₦{product.price.toLocaleString()}
        </p>
      </div>
    </motion.div>
  );
}
