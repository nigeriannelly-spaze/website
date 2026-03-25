import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { PRODUCTS } from "../constants";
import { useCart } from "../context/CartContext";
import { ShoppingBag, ArrowLeft, Star, Truck, ShieldCheck, Heart } from "lucide-react";
import { cn } from "../lib/utils";
import { motion } from "motion/react";

export function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const product = PRODUCTS.find((p) => p.id === id);

  const [selectedSize, setSelectedSize] = useState<number | null>(null);
  const [selectedColor, setSelectedColor] = useState<string | null>(null);

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-24 text-center space-y-6">
        <h2 className="text-4xl font-black text-gray-900">Product not found!</h2>
        <button
          onClick={() => navigate("/shop")}
          className="bg-green-800 text-white px-8 py-4 rounded-full font-bold uppercase tracking-widest"
        >
          Back to Shop
        </button>
      </div>
    );
  }

  const handleAddToCart = () => {
    if (!selectedSize || !selectedColor) {
      alert("Please select a size and color first!");
      return;
    }
    addToCart(product, selectedSize, selectedColor);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <button
        onClick={() => navigate(-1)}
        className="group flex items-center space-x-2 text-sm font-bold text-gray-500 uppercase tracking-widest hover:text-green-800 transition-colors mb-12"
      >
        <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
        <span>Back</span>
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* Image Gallery */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-6"
        >
          <div className="aspect-[4/5] rounded-[2.5rem] overflow-hidden bg-gray-100 border border-gray-100">
            <img
              src={product.image}
              alt={product.name}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="grid grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="aspect-square rounded-2xl overflow-hidden bg-gray-100 border border-gray-100 cursor-pointer hover:opacity-80 transition-opacity">
                <img src={product.image} alt="" className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
        </motion.div>

        {/* Product Info */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-10"
        >
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-black text-green-700 uppercase tracking-[0.3em]">{product.category} • {product.gender}</span>
              <div className="flex items-center space-x-1">
                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                <span className="text-sm font-bold text-gray-900">4.8</span>
                <span className="text-sm text-gray-400 font-medium">(124 Reviews)</span>
              </div>
            </div>
            <h1 className="text-4xl sm:text-6xl font-black text-gray-900 tracking-tighter leading-none italic uppercase">
              {product.name}
            </h1>
            <p className="text-3xl font-black text-green-800">
              ₦{product.price.toLocaleString()}
            </p>
          </div>

          <p className="text-gray-500 text-lg leading-relaxed font-medium">
            {product.description}
          </p>

          {/* Color Selection */}
          <div className="space-y-6">
            <h4 className="text-xs font-black uppercase tracking-widest text-gray-400">Select Color</h4>
            <div className="flex flex-wrap gap-3">
              {product.colors.map((color) => (
                <button
                  key={color}
                  onClick={() => setSelectedColor(color)}
                  className={cn(
                    "px-6 py-3 rounded-full text-sm font-bold transition-all border",
                    selectedColor === color
                      ? "bg-gray-900 text-white border-gray-900 shadow-lg"
                      : "bg-white text-gray-600 border-gray-200 hover:border-gray-900"
                  )}
                >
                  {color}
                </button>
              ))}
            </div>
          </div>

          {/* Size Selection */}
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-black uppercase tracking-widest text-gray-400">Select Size (EU)</h4>
              <button className="text-xs font-bold text-green-700 underline underline-offset-4">Size Guide</button>
            </div>
            <div className="grid grid-cols-4 sm:grid-cols-6 gap-3">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={cn(
                    "aspect-square rounded-2xl flex items-center justify-center text-sm font-bold transition-all border",
                    selectedSize === size
                      ? "bg-green-800 text-white border-green-800 shadow-lg shadow-green-800/20"
                      : "bg-white text-gray-600 border-gray-200 hover:border-green-800"
                  )}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-4 pt-6">
            <button
              onClick={handleAddToCart}
              className="flex-grow bg-green-800 text-white px-10 py-5 rounded-full font-black text-lg uppercase tracking-wider hover:bg-green-700 transition-all hover:scale-105 active:scale-95 shadow-2xl shadow-green-800/20 flex items-center justify-center space-x-3"
            >
              <ShoppingBag className="w-6 h-6" />
              <span>Add to Cart</span>
            </button>
            <button className="p-5 rounded-full border border-gray-200 text-gray-400 hover:text-red-500 hover:border-red-500 transition-all">
              <Heart className="w-6 h-6" />
            </button>
          </div>

          {/* Trust Badges */}
          <div className="grid grid-cols-2 gap-6 pt-10 border-t border-gray-100">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center text-green-800">
                <Truck className="w-5 h-5" />
              </div>
              <div className="text-[10px] font-bold uppercase tracking-widest leading-tight">
                Swift Lagos <br />Delivery
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center text-green-800">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div className="text-[10px] font-bold uppercase tracking-widest leading-tight">
                Authentic <br />Guarantee
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
