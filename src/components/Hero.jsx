import React from 'react';
import { MessageCircle, Phone, Star, Users, Stethoscope, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Hero() {
  const handleWhatsApp = (e) => {
    e.preventDefault();
    const text = encodeURIComponent("Hi, I'd like to book an appointment at Family Dental Clinic.");
    window.open(`https://wa.me/923184966553?text=${text}`, '_blank');
  };

  return (
    <section id="hero" className="pt-28 pb-16 md:pt-36 md:pb-24 bg-brand-light relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-red-50 rounded-full blur-3xl opacity-50"></div>
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-72 h-72 bg-blue-50 rounded-full blur-3xl opacity-50"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-4xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight tracking-tight mb-6">
              Expert Dental Care for Your <span className="text-brand-red">Perfect Smile</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-600 mb-10 max-w-2xl mx-auto font-medium">
              Implants | Braces | Smile Design | RCT | Fixed Teeth
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
          >
            <button 
              onClick={handleWhatsApp}
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-3.5 bg-brand-red text-white rounded-full font-semibold text-lg hover:bg-red-700 transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5"
            >
              <MessageCircle size={20} />
              <span>Book on WhatsApp</span>
            </button>
            <a 
              href="tel:03184966553"
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-3.5 bg-white text-gray-800 border-2 border-gray-200 rounded-full font-semibold text-lg hover:border-gray-300 hover:bg-gray-50 transition-all shadow-sm hover:shadow-md"
            >
              <Phone size={20} />
              <span>Call Us Now</span>
            </a>
          </motion.div>

          {/* Trust Strip */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-white rounded-2xl shadow-xl p-6 md:p-8 border border-gray-100"
          >
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center divide-x-0 md:divide-x divide-gray-100">
              <div className="flex flex-col items-center justify-center p-2">
                <div className="flex text-yellow-400 mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={20} fill="currentColor" />
                  ))}
                </div>
                <p className="text-sm font-semibold text-gray-900">4.8/5 on Google</p>
                <p className="text-xs text-gray-500 mt-1">Verified Reviews</p>
              </div>
              
              <div className="flex flex-col items-center justify-center p-2">
                <div className="w-10 h-10 rounded-full bg-red-50 flex items-center justify-center text-brand-red mb-2">
                  <Users size={20} />
                </div>
                <p className="text-sm font-semibold text-gray-900">150+ Patients</p>
                <p className="text-xs text-gray-500 mt-1">Trusted Care</p>
              </div>

              <div className="flex flex-col items-center justify-center p-2">
                <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 mb-2">
                  <Stethoscope size={20} />
                </div>
                <p className="text-sm font-semibold text-gray-900">Female Dentists</p>
                <p className="text-xs text-gray-500 mt-1">Available Daily</p>
              </div>

              <div className="flex flex-col items-center justify-center p-2">
                <div className="w-10 h-10 rounded-full bg-green-50 flex items-center justify-center text-green-600 mb-2">
                  <MapPin size={20} />
                </div>
                <p className="text-sm font-semibold text-gray-900">Model Colony</p>
                <p className="text-xs text-gray-500 mt-1">Karachi</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
