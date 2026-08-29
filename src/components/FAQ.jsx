import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ArrowRight } from 'lucide-react';

const faqs = [
  {
    question: "Does the treatment hurt?",
    answer: "We prioritize your comfort and use modern anesthetics and techniques to ensure most treatments are virtually painless."
  },
  {
    question: "What are your clinic timings?",
    answer: "We are open Monday to Saturday from 11:00 AM – 3:00 PM and 6:00 PM – 10:00 PM. On Sunday, we are open in the evening only from 6:00 PM – 10:00 PM."
  },
  {
    question: "Do you accept walk-ins or do I need an appointment?",
    answer: "While we do accept walk-ins, we highly recommend booking an appointment in advance to avoid waiting times."
  },
  {
    question: "Is parking available near the clinic?",
    answer: "Yes, there is free street parking available right outside the clinic for our patients."
  },
  {
    question: "Do you have female dentists available?",
    answer: "Yes, we have female dentists available, providing privacy-conscious care for patients who prefer or require it."
  },
  {
    question: "Is the waiting area air-conditioned?",
    answer: "Currently, our waiting area is clean and comfortable but not air-conditioned. However, the doctor's treatment rooms are fully air-conditioned."
  },
  {
    question: "Do you treat children?",
    answer: "Yes! We offer dedicated Children's Dentistry services in a friendly, gentle environment to help kids feel at ease."
  },
  {
    question: "What payment options do you accept?",
    answer: "We accept cash and online transfers for your convenience. Please contact us for specific payment inquiries."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFaq = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const handleWhatsApp = (e) => {
    e.preventDefault();
    const text = encodeURIComponent("Hi, I have a question about Family Dental Clinic.");
    window.open(`https://wa.me/923184966553?text=${text}`, '_blank');
  };

  return (
    <section id="faq" className="py-24 bg-brand-black text-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Section */}
        <div className="mb-16">
          <span className="text-brand-red text-sm font-bold tracking-[0.2em] uppercase mb-6 block">
            Questions, Answered
          </span>
          <h2 className="font-serif text-5xl md:text-6xl lg:text-7xl leading-tight mb-8">
            <span className="block text-white">Before you</span>
            <span className="block text-gray-500">make the call.</span>
          </h2>
          <div className="flex flex-col sm:flex-row sm:items-center gap-6 justify-between border-t border-white/10 pt-8 mt-8">
            <p className="text-gray-400 text-lg max-w-md">
              If you still have a question, send us a message. Our team will guide you before your visit.
            </p>
            <button 
              onClick={handleWhatsApp}
              className="group inline-flex items-center justify-center gap-2 px-8 py-4 bg-brand-red text-white rounded-full font-medium hover:bg-red-700 transition-colors shrink-0"
            >
              <span>Ask on WhatsApp</span>
              <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </div>

        {/* Accordion Section */}
        <div className="mt-16">
          {faqs.map((faq, index) => (
            <div key={index} className="border-b border-white/10">
              <button
                onClick={() => toggleFaq(index)}
                className="w-full flex justify-between items-center py-6 text-left focus:outline-none group"
              >
                <span className="text-lg md:text-xl font-semibold text-white group-hover:text-gray-200 pr-8">
                  {faq.question}
                </span>
                <span className="text-gray-500 shrink-0">
                  <ChevronDown 
                    size={24} 
                    className={`transition-transform duration-300 ${openIndex === index ? 'rotate-180' : 'rotate-0'}`}
                  />
                </span>
              </button>
              
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <p className="pb-8 text-gray-400 text-base md:text-lg leading-relaxed">
                      {faq.answer}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
        
      </div>
    </section>
  );
}
