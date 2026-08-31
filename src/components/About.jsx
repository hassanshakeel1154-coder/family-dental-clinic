import React from 'react';
import { ShieldCheck, Clock, CheckCircle2, UserCheck, HeartHandshake, Banknote } from 'lucide-react';
import AboutImg from '../assets/Storefront_New.jpg.jpeg';
import { motion } from 'framer-motion';

export default function About() {
  const badges = [
    { icon: <ShieldCheck size={24} />, title: "Strict Sterilization", desc: "Top-tier infection control" },
    { icon: <Clock size={24} />, title: "Shorter Waits", desc: "Two dedicated treatment rooms" },
    { icon: <CheckCircle2 size={24} />, title: "Comprehensive Care", desc: "Dental & aesthetics under one roof" },
    { icon: <UserCheck size={24} />, title: "Female Dentists", desc: "Privacy for purdah-observing patients" },
    { icon: <HeartHandshake size={24} />, title: "Proper Aftercare", desc: "Dedicated follow-ups" },
    { icon: <Banknote size={24} />, title: "Affordable Pricing", desc: "Transparent, tailored plans" },
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Why Choose Us</h2>
          <div className="w-20 h-1 bg-brand-red mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative rounded-2xl overflow-hidden shadow-2xl group"
          >
            <div className="aspect-[4/3] bg-gray-200">
              <img 
                src={AboutImg} 
                alt="Family Dental Clinic Storefront" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <div className="absolute inset-0 border-4 border-white/20 rounded-2xl pointer-events-none"></div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6"
          >
            <p className="text-lg text-gray-700 leading-relaxed">
              At <strong className="text-gray-900">Family Dental Clinic</strong>, we believe in providing comprehensive dental and aesthetic care under one roof. Our team of general dentists and specialists ensures you receive expert treatment tailored to your needs.
            </p>
            <p className="text-gray-600 leading-relaxed mb-8">
              We are committed to delivering high-quality care in a comfortable, privacy-conscious environment with modern facilities and strict hygiene protocols.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-8">
              {badges.map((badge, index) => (
                <div key={index} className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-red-50 text-brand-red flex items-center justify-center">
                    {badge.icon}
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">{badge.title}</h3>
                    <p className="text-sm text-gray-500 mt-1">{badge.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
