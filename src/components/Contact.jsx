import React from 'react';
import { MapPin, Phone, MessageCircle } from 'lucide-react';

const InstagramIcon = ({ size = 24, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
  </svg>
);

export default function Contact() {
  const mapEmbedUrl = "https://maps.google.com/maps?q=Shop%23%20G18,%20Gohar%20Complex,%20Model%20Colony,%20Tina%20Square,%20Karachi,%2075100,%20Pakistan&t=&z=16&ie=UTF8&iwloc=&output=embed";

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Contact & Location</h2>
          <div className="w-20 h-1 bg-brand-red mx-auto rounded-full mb-4"></div>
          <p className="text-gray-600">Find us in the heart of Model Colony.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          
          {/* Contact Details */}
          <div className="space-y-10">
            
            <div className="flex gap-4">
              <div className="w-14 h-14 bg-red-50 text-brand-red rounded-full flex items-center justify-center shrink-0">
                <MapPin size={28} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Clinic Address</h3>
                <p className="text-gray-600 leading-relaxed text-lg">
                  Shop# G18, Gohar Complex, <br />
                  Model Colony, Tina Square, <br />
                  Karachi, 75100, Pakistan
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center shrink-0">
                <Phone size={28} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Phone & WhatsApp</h3>
                <div className="space-y-2 mt-2">
                  <a href="tel:03184966553" className="text-gray-700 text-lg hover:text-brand-red transition-colors block">
                    0318-4966553 (Call)
                  </a>
                  <a href="https://wa.me/923184966553" target="_blank" rel="noopener noreferrer" className="inline-flex items-center text-green-600 hover:text-green-700 font-medium">
                    <MessageCircle size={18} className="mr-2" /> Message on WhatsApp
                  </a>
                </div>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-14 h-14 bg-pink-50 text-pink-600 rounded-full flex items-center justify-center shrink-0">
                <InstagramIcon size={28} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Follow Us</h3>
                <a href="https://www.instagram.com/_familydentalclinic" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-brand-red text-lg transition-colors">
                  @_familydentalclinic
                </a>
              </div>
            </div>

          </div>

          {/* Map Embed */}
          <div className="w-full h-[400px] lg:h-full min-h-[400px] rounded-2xl overflow-hidden shadow-lg border border-gray-100 relative bg-gray-200">
            <iframe 
              src={mapEmbedUrl}
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen="" 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Clinic Location"
              className="absolute inset-0"
            ></iframe>
          </div>

        </div>
      </div>
    </section>
  );
}
