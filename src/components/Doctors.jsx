import React from 'react';
import { motion } from 'framer-motion';
import { Award, Star, Users } from 'lucide-react';

export default function Doctors() {
  const doctors = [
    {
      name: "Dr. Mirza Hamid Baig",
      role: "Visiting Consultant & Maxillofacial Surgeon",
      qualifications: "Assistant Professor Dr. Mirza Hamid Baig (MFDRCS) serves as our Visiting Consultant for complex surgical care, specializing in wisdom teeth removal, dental implants, and jaw cyst treatments.",
      icon: <Award className="w-8 h-8 text-brand-red mb-4" />,
      badge: null
    },
    {
      name: "General Dental Team",
      role: "General & Specialist Dentists",
      qualifications: "Our team of general dentists offer complete care for all ages, including cleanings, fillings, root canals, crowns, teeth whitening, and pediatric dentistry.",
      icon: <Users className="w-8 h-8 text-brand-red mb-4" />,
      badge: null
    }
  ];

  return (
    <section id="doctors" className="py-20 bg-brand-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Meet Our Experts</h2>
          <div className="w-20 h-1 bg-brand-red mx-auto rounded-full"></div>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            Experienced professionals dedicated to your dental health and beautiful smile.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {doctors.map((doc, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 p-8 border border-gray-100 relative group overflow-hidden flex flex-col h-full"
            >
              {doc.badge && (
                <div className="absolute top-4 right-4 bg-yellow-100 text-yellow-800 text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1">
                  <Star size={12} fill="currentColor" />
                  {doc.badge}
                </div>
              )}
              
              <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                {doc.icon}
              </div>
              
              <h3 className="text-xl font-bold text-gray-900 mb-2">{doc.name}</h3>
              <p className="text-brand-red font-medium mb-3">{doc.role}</p>
              <p className="text-gray-600 text-sm leading-relaxed flex-1">
                {doc.qualifications}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
