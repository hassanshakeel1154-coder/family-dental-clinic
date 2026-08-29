import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight } from 'lucide-react';

const categories = ["All", "Preventive", "Restorative", "Surgical", "Orthodontics", "Children's", "Cosmetic", "Emergency"];

const servicesData = [
  { name: "Examination & Consultation", category: "Preventive" },
  { name: "Digital X-Rays", category: "Preventive" },
  { name: "Scaling & Polishing", category: "Preventive" },
  { name: "Preventive Dentistry", category: "Preventive" },
  { name: "Gum Treatment", category: "Preventive" },
  
  { name: "Fillings (Composite & GIC)", category: "Restorative" },
  { name: "Root Canal Treatment", category: "Restorative" },
  { name: "Crowns (PFM, Zirconia, All-Ceramic, Full-Metal)", category: "Restorative" },
  { name: "Bridges", category: "Restorative" },
  { name: "Dentures", category: "Restorative" },
  
  { name: "Routine Extractions", category: "Surgical" },
  { name: "Surgical & Wisdom Tooth Extraction", category: "Surgical" },
  { name: "Dental Implants", category: "Surgical" },
  
  { name: "Fixed Metallic Braces", category: "Orthodontics" },
  { name: "Ceramic Braces", category: "Orthodontics" },
  { name: "Clear Aligners", category: "Orthodontics" },
  { name: "Retainers", category: "Orthodontics" },
  
  { name: "Children's Dentistry", category: "Children's" },
  
  { name: "Teeth Whitening", category: "Cosmetic" },
  { name: "Cosmetic Dentistry", category: "Cosmetic" },
  
  { name: "Emergency Dental Care", category: "Emergency" },
];

export default function Services() {
  const [activeTab, setActiveTab] = useState("All");

  const filteredServices = activeTab === "All" 
    ? servicesData 
    : servicesData.filter(s => s.category === activeTab);

  const handleBookService = (e, serviceName) => {
    e.preventDefault();
    const text = encodeURIComponent(`Hi, I'd like to book an appointment for ${serviceName}.`);
    window.open(`https://wa.me/923184966553?text=${text}`, '_blank');
  };

  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Dental Services</h2>
          <div className="w-20 h-1 bg-brand-red mx-auto rounded-full mb-8"></div>
          
          {/* Tabs */}
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveTab(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  activeTab === cat 
                    ? 'bg-brand-red text-white shadow-md' 
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Services Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <AnimatePresence>
            {filteredServices.map((service, idx) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.2 }}
                key={service.name}
                className="group p-5 rounded-xl border border-gray-100 bg-white shadow-sm hover:shadow-md hover:border-red-100 transition-all flex flex-col justify-between"
              >
                <div>
                  <span className="text-xs font-semibold text-brand-red uppercase tracking-wider mb-2 block">
                    {service.category}
                  </span>
                  <h3 className="text-lg font-bold text-gray-900 mb-4 group-hover:text-brand-red transition-colors">
                    {service.name}
                  </h3>
                </div>
                
                <button 
                  onClick={(e) => handleBookService(e, service.name)}
                  className="mt-4 flex items-center text-sm font-medium text-gray-600 hover:text-brand-red transition-colors w-max"
                >
                  Book this service <ChevronRight size={16} className="ml-1" />
                </button>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
