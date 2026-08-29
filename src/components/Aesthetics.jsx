import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ChevronRight } from 'lucide-react';

const aestheticServices = [
  { name: "HydraFacial", desc: "Deep cleansing, exfoliation, and hydration for glowing skin." },
  { name: "Face PRP", desc: "Platelet-Rich Plasma therapy for natural skin rejuvenation." },
  { name: "Hair PRP", desc: "Stimulate natural hair growth and thickness." },
  { name: "Mesotherapy", desc: "Vitamin and mineral infusions for skin nourishment." },
  { name: "Carbon Laser Treatment", desc: "Laser peeling to reduce pores and brighten skin." },
  { name: "Pico Laser", desc: "Advanced laser for pigmentation and skin texture." },
  { name: "Laser Hair Removal", desc: "Safe and effective long-term hair reduction." }
];

export default function Aesthetics() {
  const handleBookService = (e, serviceName) => {
    e.preventDefault();
    const text = encodeURIComponent(`Hi, I'd like to book an appointment for ${serviceName}.`);
    window.open(`https://wa.me/923184966553?text=${text}`, '_blank');
  };

  return (
    <section className="py-20 bg-gradient-to-b from-brand-light to-red-50/30 border-y border-red-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center p-3 bg-red-100 text-brand-red rounded-full mb-4">
            <Sparkles size={24} />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Aesthetic Services</h2>
          <div className="w-20 h-1 bg-brand-red mx-auto rounded-full mb-4"></div>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Enhance your natural beauty with our advanced cosmetic treatments.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {aestheticServices.map((service, idx) => (
            <motion.div
              key={service.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-md border border-red-50 transition-all flex flex-col justify-between group"
            >
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-brand-red transition-colors">
                  {service.name}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-6">
                  {service.desc}
                </p>
              </div>
              
              <button 
                onClick={(e) => handleBookService(e, service.name)}
                className="flex items-center text-sm font-semibold text-brand-red mt-auto hover:text-red-700 transition-colors"
              >
                Book this service <ChevronRight size={16} className="ml-1 transition-transform group-hover:translate-x-1" />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
