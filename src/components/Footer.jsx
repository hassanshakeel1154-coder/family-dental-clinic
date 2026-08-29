import React from 'react';
import Logo from '../assets/Logo.jpg';
import { MapPin, Phone } from 'lucide-react';

const InstagramIcon = ({ size = 24, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
  </svg>
);

export default function Footer() {
  const scrollTo = (e, id) => {
    e.preventDefault();
    const element = document.querySelector(id);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 80,
        behavior: 'smooth'
      });
    }
  };

  return (
    <footer className="bg-brand-black text-gray-400 pt-16 pb-8 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          
          {/* Logo & Intro */}
          <div className="space-y-6">
            <div className="bg-black inline-block p-2 rounded-lg border border-white/10">
              <img src={Logo} alt="Family Dental Clinic Logo" className="h-12 w-auto object-contain" />
            </div>
            <p className="text-sm leading-relaxed max-w-xs">
              Providing comprehensive dental and aesthetic care under one roof with expert specialists and top-tier sterilization.
            </p>
            <div className="flex items-center gap-4">
              <a href="https://www.instagram.com/_familydentalclinic" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors" aria-label="Instagram">
                <InstagramIcon size={20} />
              </a>
              <a href="tel:03184966553" className="hover:text-white transition-colors" aria-label="Phone">
                <Phone size={20} />
              </a>
              <a href="https://maps.google.com/?q=Shop%23+G18,+Gohar+Complex,+Model+Colony,+Karachi" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors" aria-label="Map">
                <MapPin size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6">Quick Links</h4>
            <ul className="space-y-3">
              <li><a href="#about" onClick={(e) => scrollTo(e, '#about')} className="hover:text-brand-red transition-colors">About Us</a></li>
              <li><a href="#doctors" onClick={(e) => scrollTo(e, '#doctors')} className="hover:text-brand-red transition-colors">Our Doctors</a></li>
              <li><a href="#services" onClick={(e) => scrollTo(e, '#services')} className="hover:text-brand-red transition-colors">Dental Services</a></li>
              <li><a href="#gallery" onClick={(e) => scrollTo(e, '#gallery')} className="hover:text-brand-red transition-colors">Clinic Gallery</a></li>
              <li><a href="#reviews" onClick={(e) => scrollTo(e, '#reviews')} className="hover:text-brand-red transition-colors">Patient Reviews</a></li>
              <li><a href="#faq" onClick={(e) => scrollTo(e, '#faq')} className="hover:text-brand-red transition-colors">FAQs</a></li>
            </ul>
          </div>

          {/* Hours Recap */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6">Opening Hours</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex justify-between border-b border-white/5 pb-2">
                <span>Mon - Sat</span>
                <span>11 AM - 3 PM, 6 PM - 10 PM</span>
              </li>
              <li className="flex justify-between pt-1">
                <span>Sunday</span>
                <span>6 PM - 10 PM</span>
              </li>
            </ul>
            <div className="mt-6">
              <a 
                href="https://wa.me/923184966553" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-block px-6 py-2.5 bg-brand-red text-white text-sm font-bold rounded-full hover:bg-red-700 transition-colors"
              >
                Book Appointment
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs">
          <p>© {new Date().getFullYear()} Family Dental Clinic. All rights reserved.</p>
          <p className="text-gray-500 font-medium">Built by HS Digital Zone</p>
        </div>
      </div>
    </footer>
  );
}
