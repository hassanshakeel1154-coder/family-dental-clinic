import React, { useState } from 'react';
import { X, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

import Photo1 from '../assets/Storefront_New.jpg.jpeg';
import Photo2 from '../assets/Clinic_photo_1.jpg';
import Photo3 from '../assets/Clinic_photo_2.jpg';
import Photo4 from '../assets/Clinic_photo.jpeg';

const photos = [
  { src: Photo1, caption: "Clinic Storefront" },
  { src: Photo2, caption: "Comfortable Waiting Area" },
  { src: Photo3, caption: "Treatment Room 1" },
  { src: Photo4, caption: "Treatment Room 2" },
];

export default function Gallery() {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const openLightbox = (index) => {
    setCurrentIndex(index);
    setLightboxOpen(true);
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
    document.body.style.overflow = 'auto';
  };

  const nextPhoto = (e) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev === photos.length - 1 ? 0 : prev + 1));
  };

  const prevPhoto = (e) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev === 0 ? photos.length - 1 : prev - 1));
  };

  return (
    <section id="gallery" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Clinic</h2>
          <div className="w-20 h-1 bg-brand-red mx-auto rounded-full mb-4"></div>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Take a look inside our modern, comfortable, and hygienic facility.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {photos.map((photo, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="relative aspect-square rounded-xl overflow-hidden cursor-pointer group shadow-sm hover:shadow-md"
              onClick={() => openLightbox(index)}
            >
              <img 
                src={photo.src} 
                alt={photo.caption} 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              
              {/* Scrim and Caption */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-300"></div>
              
              <div className="absolute inset-0 flex flex-col justify-end p-4">
                <div className="flex justify-between items-end">
                  <span className="text-white font-medium text-sm md:text-base drop-shadow-md">
                    {photo.caption}
                  </span>
                  <div className="bg-white/20 backdrop-blur p-2 rounded-full text-white opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-2 group-hover:translate-y-0">
                    <Maximize2 size={16} />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={closeLightbox}
          >
            <button 
              className="absolute top-4 right-4 md:top-8 md:right-8 p-2 text-white/70 hover:text-white bg-black/50 hover:bg-white/20 rounded-full transition-colors z-50"
              onClick={closeLightbox}
            >
              <X size={28} />
            </button>

            <button 
              className="absolute left-4 md:left-8 p-3 text-white/70 hover:text-white bg-black/50 hover:bg-white/20 rounded-full transition-colors z-50"
              onClick={prevPhoto}
            >
              <ChevronLeft size={32} />
            </button>

            <div className="relative max-w-5xl w-full max-h-[85vh] flex flex-col items-center" onClick={(e) => e.stopPropagation()}>
              <motion.img 
                key={currentIndex}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.2 }}
                src={photos[currentIndex].src} 
                alt={photos[currentIndex].caption} 
                className="max-w-full max-h-[80vh] object-contain rounded-lg shadow-2xl"
              />
              <div className="mt-4 text-white text-lg font-medium tracking-wide">
                {photos[currentIndex].caption}
              </div>
            </div>

            <button 
              className="absolute right-4 md:right-8 p-3 text-white/70 hover:text-white bg-black/50 hover:bg-white/20 rounded-full transition-colors z-50"
              onClick={nextPhoto}
            >
              <ChevronRight size={32} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
