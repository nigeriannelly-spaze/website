import React from "react";
import { Link, useLocation } from "react-router-dom";
import { ShoppingBag, Menu, X, Instagram, Facebook, Twitter, Phone, Mail } from "lucide-react";
import { useCart } from "../context/CartContext";
import { cn } from "../lib/utils";
import { motion, AnimatePresence } from "motion/react";

export function Layout({ children }: { children: React.ReactNode }) {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const { totalItems } = useCart();
  const location = useLocation();

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Shop", path: "/shop" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-white font-sans">
      {/* Top Banner */}
      <div className="bg-green-700 text-white py-2 px-4 text-center text-xs font-medium tracking-wider uppercase">
        Free Delivery in Lagos for orders over ₦50,000! 🇳🇬
      </div>

      {/* Navbar */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <span className="text-2xl font-black tracking-tighter text-green-800 italic">
              NigerianNelly
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={cn(
                  "text-sm font-semibold transition-colors hover:text-green-700",
                  location.pathname === link.path ? "text-green-800" : "text-gray-500"
                )}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center space-x-4">
            <Link to="/cart" className="relative p-2 text-gray-700 hover:text-green-800 transition-colors">
              <ShoppingBag className="w-6 h-6" />
              {totalItems > 0 && (
                <span className="absolute top-0 right-0 bg-red-600 text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full border-2 border-white">
                  {totalItems}
                </span>
              )}
            </Link>
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 text-gray-700"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </nav>

        {/* Mobile Nav */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-white border-b border-gray-100 overflow-hidden"
            >
              <div className="px-4 pt-2 pb-6 space-y-1">
                {navLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={() => setIsMenuOpen(false)}
                    className={cn(
                      "block px-3 py-4 text-base font-bold rounded-lg transition-colors",
                      location.pathname === link.path
                        ? "bg-green-50 text-green-800"
                        : "text-gray-600 hover:bg-gray-50"
                    )}
                  >
                    {link.name}
                  </Link>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Main Content */}
      <main className="flex-grow">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-gray-950 text-white pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div className="space-y-4">
              <h3 className="text-2xl font-black italic text-green-400">NigerianNelly</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Premium Lagos-based shoe vendor. We bring you the best kicks with authentic Naija vibes. Quality affordable shoes for everyone.
              </p>
              <div className="flex space-x-4">
                <a href="#" className="text-gray-400 hover:text-white transition-colors"><Instagram className="w-5 h-5" /></a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors"><Facebook className="w-5 h-5" /></a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors"><Twitter className="w-5 h-5" /></a>
              </div>
            </div>

            <div>
              <h4 className="text-sm font-bold uppercase tracking-widest mb-6">Quick Links</h4>
              <ul className="space-y-4 text-sm text-gray-400">
                <li><Link to="/shop" className="hover:text-white transition-colors">Shop All</Link></li>
                <li><Link to="/shop?cat=Sneakers" className="hover:text-white transition-colors">Sneakers</Link></li>
                <li><Link to="/shop?cat=Formal" className="hover:text-white transition-colors">Formal Shoes</Link></li>
                <li><Link to="/shop?cat=Sandals" className="hover:text-white transition-colors">Sandals</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-bold uppercase tracking-widest mb-6">Support</h4>
              <ul className="space-y-4 text-sm text-gray-400">
                <li><Link to="/about" className="hover:text-white transition-colors">Our Story</Link></li>
                <li><Link to="/contact" className="hover:text-white transition-colors">Contact Us</Link></li>
                <li><a href="#" className="hover:text-white transition-colors">Shipping Policy</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Size Guide</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-bold uppercase tracking-widest mb-6">Contact Us</h4>
              <ul className="space-y-4 text-sm text-gray-400">
                <li className="flex items-center space-x-3">
                  <Phone className="w-4 h-4 text-green-400" />
                  <span>+234 814 016 8920</span>
                </li>
                <li className="flex items-center space-x-3">
                  <div className="w-4 h-4 flex items-center justify-center bg-green-400 rounded-full text-black text-[10px] font-bold">W</div>
                  <a href="https://wa.me/2348140168920" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Chat on WhatsApp</a>
                </li>
                <li className="flex items-center space-x-3">
                  <Mail className="w-4 h-4 text-green-400" />
                  <a href="mailto:nigeriannelly@gmail.com" className="hover:text-white transition-colors">nigeriannelly@gmail.com</a>
                </li>
                <li className="flex items-center space-x-3">
                  <div className="w-4 h-4 flex items-center justify-center bg-green-400 rounded-full text-black text-[10px] font-bold">W</div>
                  <a href="https://www.nigeriannelly.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">www.nigeriannelly.com</a>
                </li>
                <li>Lagos, Nigeria</li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-gray-800 text-center text-xs text-gray-500">
            <p>&copy; {new Date().getFullYear()} NigerianNelly Shoes. All rights reserved. Made with ❤️ in Lagos.</p>
          </div>
        </div>
      </footer>

      {/* WhatsApp Floating Button */}
      <a
        href="https://wa.me/2348140168920"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-green-500 text-white p-4 rounded-full shadow-2xl hover:bg-green-600 transition-transform hover:scale-110 active:scale-95"
      >
        <Phone className="w-6 h-6" />
      </a>
    </div>
  );
}
