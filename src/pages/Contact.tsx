import React from "react";
import { Phone, Mail, MapPin, Instagram, Facebook, Twitter, MessageSquare } from "lucide-react";
import { motion } from "motion/react";

export function Contact() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 space-y-24">
      <div className="text-center space-y-6">
        <h1 className="text-sm font-black text-green-700 uppercase tracking-[0.3em]">Get In Touch</h1>
        <h2 className="text-4xl sm:text-7xl font-black text-gray-900 tracking-tighter leading-none italic uppercase">
          WE DEY <span className="text-green-600">FOR YOU!</span>
        </h2>
        <p className="text-gray-500 text-xl max-w-2xl mx-auto font-medium">
          Have questions or want to order via WhatsApp? Reach out to us anytime.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* Contact Form */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white rounded-[3rem] p-8 sm:p-12 shadow-xl border border-gray-100 space-y-8"
        >
          <h3 className="text-3xl font-black text-gray-900 tracking-tighter italic uppercase">Send a Message</h3>
          <form className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-black uppercase tracking-widest text-gray-400">Name</label>
                <input type="text" className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-green-600/20 focus:border-green-600 transition-all" placeholder="Your Name" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-black uppercase tracking-widest text-gray-400">Email</label>
                <input type="email" className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-green-600/20 focus:border-green-600 transition-all" placeholder="Your Email" />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-black uppercase tracking-widest text-gray-400">Subject</label>
              <input type="text" className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-green-600/20 focus:border-green-600 transition-all" placeholder="How can we help?" />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-black uppercase tracking-widest text-gray-400">Message</label>
              <textarea rows={5} className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-green-600/20 focus:border-green-600 transition-all" placeholder="Tell us something..."></textarea>
            </div>
            <button className="w-full bg-green-800 text-white py-5 rounded-full font-black text-lg uppercase tracking-wider hover:bg-green-700 transition-all hover:scale-105 active:scale-95 shadow-2xl shadow-green-800/20">
              Send Message
            </button>
          </form>
        </motion.div>

        {/* Info */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-12"
        >
          <div className="space-y-8">
            <h3 className="text-3xl font-black text-gray-900 tracking-tighter italic uppercase">Contact Info</h3>
            <div className="space-y-6">
              <div className="flex items-start space-x-6 group">
                <div className="w-14 h-14 bg-green-100 rounded-2xl flex items-center justify-center text-green-800 group-hover:bg-green-800 group-hover:text-white transition-colors">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-sm font-black uppercase tracking-widest text-gray-400 mb-1">Call Us</h4>
                  <p className="text-xl font-bold text-gray-900">+234 814 016 8920</p>
                </div>
              </div>
              <div className="flex items-start space-x-6 group">
                <div className="w-14 h-14 bg-green-100 rounded-2xl flex items-center justify-center text-green-800 group-hover:bg-green-800 group-hover:text-white transition-colors">
                  <MessageSquare className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-sm font-black uppercase tracking-widest text-gray-400 mb-1">WhatsApp</h4>
                  <p className="text-xl font-bold text-gray-900">+234 814 016 8920</p>
                </div>
              </div>
              <div className="flex items-start space-x-6 group">
                <div className="w-14 h-14 bg-green-100 rounded-2xl flex items-center justify-center text-green-800 group-hover:bg-green-800 group-hover:text-white transition-colors">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-sm font-black uppercase tracking-widest text-gray-400 mb-1">Email Us</h4>
                  <p className="text-xl font-bold text-gray-900">nigeriannelly@gmail.com</p>
                </div>
              </div>
              <div className="flex items-start space-x-6 group">
                <div className="w-14 h-14 bg-green-100 rounded-2xl flex items-center justify-center text-green-800 group-hover:bg-green-800 group-hover:text-white transition-colors">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-sm font-black uppercase tracking-widest text-gray-400 mb-1">Visit Us</h4>
                  <p className="text-xl font-bold text-gray-900">123 Shoe Lane, Ikeja, Lagos, Nigeria</p>
                </div>
              </div>
              <div className="flex items-start space-x-6 group">
                <div className="w-14 h-14 bg-green-100 rounded-2xl flex items-center justify-center text-green-800 group-hover:bg-green-800 group-hover:text-white transition-colors">
                  <div className="w-6 h-6 flex items-center justify-center bg-green-800 rounded-full text-white text-[10px] font-bold group-hover:bg-white group-hover:text-green-800 transition-colors">W</div>
                </div>
                <div>
                  <h4 className="text-sm font-black uppercase tracking-widest text-gray-400 mb-1">Website</h4>
                  <a href="https://www.nigeriannelly.com" target="_blank" rel="noopener noreferrer" className="text-xl font-bold text-gray-900 hover:text-green-800 transition-colors">www.nigeriannelly.com</a>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <h4 className="text-xs font-black uppercase tracking-widest text-gray-400">Follow the Vibe</h4>
            <div className="flex gap-4">
              {[Instagram, Facebook, Twitter].map((Icon, i) => (
                <a key={i} href="#" className="w-14 h-14 bg-gray-50 rounded-2xl flex items-center justify-center text-gray-400 hover:bg-green-800 hover:text-white transition-all">
                  <Icon className="w-6 h-6" />
                </a>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
