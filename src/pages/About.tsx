import React from "react";
import { motion } from "motion/react";
import { Star, Heart, Zap, ShieldCheck } from "lucide-react";

export function About() {
  return (
    <div className="pb-24 space-y-24">
      {/* Hero */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden bg-green-900">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1512374382149-4332c6c021f1?auto=format&fit=crop&q=80&w=2000"
            alt="About Hero"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-green-900/80 to-green-900" />
        </div>
        <div className="relative z-10 text-center space-y-6 px-4">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-6xl sm:text-8xl font-black text-white tracking-tighter leading-none italic uppercase"
          >
            OUR <span className="text-green-400">STORY</span>
          </motion.h1>
          <p className="text-green-100 text-xl max-w-2xl mx-auto font-medium">
            From the streets of Lagos to the world. NigerianNelly is more than just a shoe store; it's a movement.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <div className="space-y-8">
          <h2 className="text-4xl font-black text-gray-900 tracking-tighter italic uppercase">The Beginning</h2>
          <p className="text-gray-600 text-lg leading-relaxed font-medium">
            NigerianNelly started in a small corner of a Lagos market with a single goal: to provide high-quality, stylish shoes that every Nigerian can afford. We saw the gap between overpriced luxury brands and low-quality knockoffs, and we decided to bridge it.
          </p>
          <p className="text-gray-600 text-lg leading-relaxed font-medium">
            Today, we are a leading vendor in Lagos, serving thousands of customers across the country. Our shoes are handpicked for their durability, comfort, and "Naija vibes." Whether you're walking the streets of Ikeja or attending a gala in Lekki, we have the perfect pair for you.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
          {[
            { icon: Star, title: "Quality First", desc: "We don't sell what we wouldn't wear ourselves. Every pair is tested for the Nigerian terrain." },
            { icon: Heart, title: "Naija Heart", desc: "We are proud of our roots. Our brand reflects the energy, resilience, and style of Nigeria." },
            { icon: Zap, title: "Fast Hustle", desc: "We know Lagos moves fast. Our delivery and service are designed to keep up with you." },
            { icon: ShieldCheck, title: "Trust", desc: "No stories. No fake products. Just authentic kicks and honest service." },
          ].map((item, i) => (
            <div key={i} className="bg-gray-50 p-10 rounded-3xl space-y-4 border border-gray-100">
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center text-green-800">
                <item.icon className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-black text-gray-900">{item.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="bg-gray-950 rounded-[3rem] p-12 sm:p-20 text-center space-y-8">
          <h2 className="text-4xl sm:text-6xl font-black text-white tracking-tighter leading-none italic uppercase">
            JOIN THE <span className="text-green-400">MOVEMENT</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto font-medium">
            We are just getting started. Follow us on our journey as we redefine Nigerian fashion, one step at a time.
          </p>
        </div>
      </section>
    </div>
  );
}
