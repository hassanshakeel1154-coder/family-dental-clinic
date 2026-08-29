import React from 'react';
import { MessageCircle } from 'lucide-react';

export default function WhatsAppBubble() {
  return (
    <div className="fixed bottom-6 right-6 z-[90] flex items-center gap-3">
      <div className="hidden md:flex bg-white text-gray-800 text-sm font-semibold px-4 py-2 rounded-lg shadow-lg border border-gray-100 items-center justify-center animate-bounce">
        Need help? Chat with us!
        {/* Triangle pointer */}
        <div className="absolute top-1/2 -right-2 -translate-y-1/2 border-t-[8px] border-t-transparent border-l-[8px] border-l-white border-b-[8px] border-b-transparent filter drop-shadow-sm"></div>
      </div>
      
      <a
        href="https://wa.me/923184966553"
        target="_blank"
        rel="noopener noreferrer"
        className="w-14 h-14 bg-green-500 hover:bg-green-600 rounded-full flex items-center justify-center text-white shadow-xl hover:shadow-2xl hover:scale-110 transition-all duration-300 relative group"
        aria-label="Contact us on WhatsApp"
      >
        <MessageCircle size={28} />
        
        {/* Ripple effect */}
        <span className="absolute inset-0 rounded-full border-2 border-green-500 animate-ping opacity-75"></span>
      </a>
    </div>
  );
}
