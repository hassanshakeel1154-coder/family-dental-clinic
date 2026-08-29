import React, { useState, useEffect } from 'react';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const reviews = [
  {
    author: "Rj Hussain Official",
    rating: 5,
    text: "A Family Dental Clinic That Exceeds Expectations... From the moment I stepped through the door, I was greeted with warm smiles and friendly faces. The staff was incredibly helpful and accommodating, taking the time to answer all of my questions and address any concerns I had."
  },
  {
    author: "Abdul Wahab Mughal",
    rating: 4,
    text: "Recently visited for my wife's teeth filling and capping on normal charges. Free street Parking available. No wheel chair available, no Air Condition available in waiting area only available in Doctor room. Waiting area is clean and good looking."
  },
  {
    author: "\"Dentist\"",
    rating: 5,
    text: "Quality treatment with reasonable prices for all procedures are available! Recently got teeth whitening done found it quite satisfying! Highly recommended :)"
  },
  {
    author: "Noshaba Haris",
    rating: 5,
    text: "I had root canal done by Dr. Irsa, she did great job. She is so professional and very kind with patients. Highly recommended."
  },
  {
    author: "Kishwer Rizvi",
    rating: 5,
    text: "Dr. Shaista is an expert and a professional dentist. We may trust her."
  }
];

export default function Reviews() {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto-advance
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev === reviews.length - 1 ? 0 : prev + 1));
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const nextReview = () => setCurrentIndex((prev) => (prev === reviews.length - 1 ? 0 : prev + 1));
  const prevReview = () => setCurrentIndex((prev) => (prev === 0 ? reviews.length - 1 : prev - 1));

  return (
    <section id="reviews" className="py-20 bg-brand-light">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Patient Reviews</h2>
          <div className="w-20 h-1 bg-brand-red mx-auto rounded-full mb-4"></div>
          <p className="text-gray-600">Real experiences from our valued patients.</p>
        </div>

        <div className="relative bg-white rounded-2xl shadow-lg p-8 md:p-12 border border-gray-100 min-h-[300px] flex items-center justify-center">
          <div className="absolute top-8 left-8 text-red-50">
            <Quote size={64} fill="currentColor" />
          </div>

          <div className="w-full relative z-10 text-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="flex flex-col items-center"
              >
                <div className="flex gap-1 mb-6 text-yellow-400">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      size={24} 
                      fill={i < reviews[currentIndex].rating ? "currentColor" : "none"} 
                      className={i >= reviews[currentIndex].rating ? "text-gray-200" : ""}
                    />
                  ))}
                </div>
                
                <p className="text-lg md:text-xl text-gray-700 italic leading-relaxed mb-8 max-w-2xl">
                  "{reviews[currentIndex].text}"
                </p>
                
                <div>
                  <h4 className="font-bold text-gray-900 text-lg">{reviews[currentIndex].author}</h4>
                  <p className="text-sm text-gray-500 flex items-center justify-center gap-1 mt-1">
                    <img src="https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_%22G%22_logo.svg" alt="Google" className="w-4 h-4" />
                    Google Review
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 flex justify-between px-2 md:-mx-6 pointer-events-none">
            <button 
              onClick={prevReview}
              className="w-12 h-12 bg-white rounded-full shadow-md flex items-center justify-center text-gray-600 hover:text-brand-red hover:bg-gray-50 transition-colors pointer-events-auto border border-gray-100"
              aria-label="Previous review"
            >
              <ChevronLeft size={24} />
            </button>
            <button 
              onClick={nextReview}
              className="w-12 h-12 bg-white rounded-full shadow-md flex items-center justify-center text-gray-600 hover:text-brand-red hover:bg-gray-50 transition-colors pointer-events-auto border border-gray-100"
              aria-label="Next review"
            >
              <ChevronRight size={24} />
            </button>
          </div>
        </div>
        
        <div className="flex justify-center mt-6 gap-2">
          {reviews.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`w-2.5 h-2.5 rounded-full transition-all ${
                currentIndex === idx ? 'bg-brand-red w-6' : 'bg-gray-300 hover:bg-gray-400'
              }`}
              aria-label={`Go to review ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
