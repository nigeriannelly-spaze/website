import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { Trash2, Plus, Minus, ArrowRight, ShoppingBag, CreditCard } from "lucide-react";
import { motion } from "motion/react";

export function Cart() {
  const { cart, removeFromCart, updateQuantity, totalPrice, totalItems } = useCart();
  const navigate = useNavigate();

  if (cart.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-32 text-center space-y-8">
        <div className="w-32 h-32 bg-gray-50 rounded-full flex items-center justify-center mx-auto">
          <ShoppingBag className="w-12 h-12 text-gray-300" />
        </div>
        <div className="space-y-2">
          <h2 className="text-4xl font-black text-gray-900 tracking-tighter italic">YOUR CART IS EMPTY!</h2>
          <p className="text-gray-500 text-lg font-medium">Don't dull, go and cop some fresh kicks now.</p>
        </div>
        <Link
          to="/shop"
          className="inline-flex items-center space-x-3 bg-green-800 text-white px-10 py-5 rounded-full font-black text-lg uppercase tracking-wider hover:bg-green-700 transition-all hover:scale-105 active:scale-95 shadow-2xl shadow-green-800/20"
        >
          <span>Start Shopping</span>
          <ArrowRight className="w-5 h-5" />
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      <div className="space-y-4">
        <h1 className="text-sm font-black text-green-700 uppercase tracking-[0.3em]">Your Cart</h1>
        <h2 className="text-4xl sm:text-6xl font-black text-gray-900 tracking-tighter leading-none italic uppercase">
          CHECKOUT <br />YOUR <span className="text-green-600">KICKS</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-6">
          {cart.map((item) => (
            <motion.div
              layout
              key={`${item.id}-${item.selectedSize}-${item.selectedColor}`}
              className="bg-white rounded-3xl p-6 flex flex-col sm:flex-row gap-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="w-full sm:w-32 h-40 rounded-2xl overflow-hidden bg-gray-50 flex-shrink-0">
                <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
              </div>

              <div className="flex-grow space-y-4">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-xl font-black text-gray-900 leading-tight mb-1">{item.name}</h3>
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">
                      Size: {item.selectedSize} • Color: {item.selectedColor}
                    </p>
                  </div>
                  <button
                    onClick={() => removeFromCart(item.id, item.selectedSize, item.selectedColor)}
                    className="p-2 text-gray-400 hover:text-red-600 transition-colors"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>

                <div className="flex items-center justify-between pt-4">
                  <div className="flex items-center space-x-4 bg-gray-50 rounded-full px-4 py-2 border border-gray-100">
                    <button
                      onClick={() => updateQuantity(item.id, item.selectedSize, item.selectedColor, item.quantity - 1)}
                      className="text-gray-500 hover:text-green-800 transition-colors"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="text-sm font-black w-4 text-center">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, item.selectedSize, item.selectedColor, item.quantity + 1)}
                      className="text-gray-500 hover:text-green-800 transition-colors"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                  <p className="text-xl font-black text-gray-900">
                    ₦{(item.price * item.quantity).toLocaleString()}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Summary */}
        <div className="space-y-8">
          <div className="bg-gray-950 text-white rounded-[2.5rem] p-10 space-y-8 shadow-2xl shadow-gray-950/20">
            <h3 className="text-2xl font-black italic tracking-tighter uppercase">Order Summary</h3>

            <div className="space-y-4 text-sm font-medium text-gray-400">
              <div className="flex justify-between">
                <span>Subtotal ({totalItems} items)</span>
                <span className="text-white">₦{totalPrice.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping</span>
                <span className="text-green-400">FREE</span>
              </div>
              <div className="flex justify-between">
                <span>Tax</span>
                <span className="text-white">₦0.00</span>
              </div>
            </div>

            <div className="pt-8 border-t border-gray-800 flex justify-between items-end">
              <span className="text-sm font-bold uppercase tracking-widest text-gray-400">Total Amount</span>
              <span className="text-4xl font-black text-white">₦{totalPrice.toLocaleString()}</span>
            </div>

            <button
              onClick={() => navigate("/checkout")}
              className="w-full bg-green-600 text-white py-5 rounded-full font-black text-lg uppercase tracking-wider hover:bg-green-500 transition-all hover:scale-105 active:scale-95 flex items-center justify-center space-x-3 shadow-xl shadow-green-600/20"
            >
              <CreditCard className="w-6 h-6" />
              <span>Checkout Now</span>
            </button>

            <div className="flex items-center justify-center space-x-4 opacity-50 grayscale">
              <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" alt="PayPal" className="h-4" />
              <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" alt="Mastercard" className="h-6" />
              <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" alt="Visa" className="h-4" />
            </div>
          </div>

          <div className="bg-green-50 rounded-3xl p-8 border border-green-100 space-y-4">
            <h4 className="text-sm font-black text-green-800 uppercase tracking-widest">Naija Pride Guarantee</h4>
            <p className="text-xs text-green-700 leading-relaxed font-medium">
              Every pair is inspected for quality. If you don't like it, we'll swap it for you. No stories, just fresh kicks.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
