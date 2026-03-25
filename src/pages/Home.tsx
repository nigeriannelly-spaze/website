import React from "react";
import { Link } from "react-router-dom";
import { PRODUCTS } from "../constants";
import { ProductCard } from "../components/ProductCard";
import { ArrowRight, Truck, ShieldCheck, Zap, Star } from "lucide-react";
import { motion } from "motion/react";

export function Home() {
  const featuredProducts = PRODUCTS.slice(0, 4);

  return (
    <div className="space-y-24 pb-24">
      {/* Hero Section */}
      <section className="relative h-[85vh] flex items-center overflow-hidden bg-gray-950">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&q=80&w=2000"
            alt="Hero Background"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl space-y-8"
          >
            <div className="inline-flex items-center space-x-2 bg-green-800/30 backdrop-blur-md border border-green-500/30 px-4 py-2 rounded-full text-green-400 text-xs font-bold uppercase tracking-widest">
              <Zap className="w-3 h-3" />
              <span>New Collection Just Landed!</span>
            </div>
            <h1 className="text-6xl sm:text-8xl font-black text-white leading-[0.9] tracking-tighter italic">
              COP DIS PAIR <br />
              <span className="text-green-500">NOW!</span>
            </h1>
            <p className="text-xl text-gray-300 font-medium max-w-lg leading-relaxed">
              Premium kicks for the Lagos hustle. From the Mainland to the Island, we've got you covered with the freshest styles in Nigeria.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <Link
                to="/shop"
                className="bg-green-600 text-white px-10 py-5 rounded-full font-black text-lg uppercase tracking-wider hover:bg-green-500 transition-all hover:scale-105 active:scale-95 shadow-2xl shadow-green-600/20 flex items-center space-x-3"
              >
                <span>Shop Now</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                to="/shop?cat=Sneakers"
                className="bg-white/10 backdrop-blur-md text-white border border-white/20 px-10 py-5 rounded-full font-black text-lg uppercase tracking-wider hover:bg-white/20 transition-all hover:scale-105 active:scale-95"
              >
                Sneakers
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Floating Stats */}
        <div className="absolute bottom-12 right-12 hidden lg:block">
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-3xl space-y-6">
            <div className="flex items-center space-x-4">
              <div className="text-4xl font-black text-green-400">50k+</div>
              <div className="text-xs font-bold text-gray-400 uppercase tracking-widest">Happy <br />Customers</div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-4xl font-black text-white">4.9</div>
              <div className="flex flex-col">
                <div className="flex">
                  {[1,2,3,4,5].map(i => <Star key={i} className="w-3 h-3 fill-yellow-400 text-yellow-400" />)}
                </div>
                <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1">Avg Rating</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { icon: Truck, title: "Fast Delivery", desc: "Swift delivery across Lagos and all of Nigeria." },
            { icon: ShieldCheck, title: "Secure Payment", desc: "Pay with Paystack, Flutterwave or Cash on Delivery." },
            { icon: Star, title: "Premium Quality", desc: "Handpicked shoes that last the Nigerian terrain." },
          ].map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="bg-gray-50 p-10 rounded-3xl space-y-4 border border-gray-100 group hover:bg-green-800 transition-colors duration-500"
            >
              <div className="w-14 h-14 bg-green-100 rounded-2xl flex items-center justify-center text-green-800 group-hover:bg-white/20 group-hover:text-white transition-colors">
                <feature.icon className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-black group-hover:text-white transition-colors">{feature.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed group-hover:text-green-100 transition-colors">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Featured Collection */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="space-y-4">
            <h2 className="text-sm font-black text-green-700 uppercase tracking-[0.3em]">Trending Now</h2>
            <h3 className="text-4xl sm:text-6xl font-black text-gray-900 tracking-tighter leading-none">
              FEATURED <br />COLLECTION
            </h3>
          </div>
          <Link
            to="/shop"
            className="group flex items-center space-x-3 text-lg font-black uppercase tracking-widest text-gray-900 hover:text-green-700 transition-colors"
          >
            <span>View All Kicks</span>
            <div className="w-12 h-12 rounded-full border-2 border-gray-200 flex items-center justify-center group-hover:border-green-700 transition-colors">
              <ArrowRight className="w-5 h-5" />
            </div>
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {featuredProducts.map((product) => (
            <div key={product.id}>
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </section>

      {/* Promo Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-[3rem] overflow-hidden bg-green-800 py-24 px-8 sm:px-16 text-center space-y-8">
          <div className="absolute inset-0 opacity-10 pointer-events-none">
             <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent" />
          </div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative z-10 space-y-6"
          >
            <h2 className="text-4xl sm:text-6xl font-black text-white tracking-tighter leading-none">
              JOIN THE NELLY <br />SQUAD!
            </h2>
            <p className="text-green-100 text-lg max-w-2xl mx-auto font-medium">
              Get 10% off your first order when you sign up for our newsletter. Don't dull, join the freshest community in Lagos.
            </p>
            <form className="max-w-md mx-auto flex flex-col sm:flex-row gap-4 pt-4">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-grow bg-white/10 border border-white/20 rounded-full px-8 py-4 text-white placeholder:text-green-200 focus:outline-none focus:ring-2 focus:ring-white/50"
              />
              <button className="bg-white text-green-900 px-8 py-4 rounded-full font-black uppercase tracking-widest hover:bg-green-50 transition-colors">
                Join Now
              </button>
            </form>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
