import React, { useState, useEffect } from 'react';
import { MessageCircle, ArrowUpRight, Clock } from 'lucide-react';

const schedule = [
  { day: 'Monday', hours: '11:00 AM – 3:00 PM, 6:00 PM – 10:00 PM' },
  { day: 'Tuesday', hours: '11:00 AM – 3:00 PM, 6:00 PM – 10:00 PM' },
  { day: 'Wednesday', hours: '11:00 AM – 3:00 PM, 6:00 PM – 10:00 PM' },
  { day: 'Thursday', hours: '11:00 AM – 3:00 PM, 6:00 PM – 10:00 PM' },
  { day: 'Friday', hours: '11:00 AM – 3:00 PM, 6:00 PM – 10:00 PM' },
  { day: 'Saturday', hours: '11:00 AM – 3:00 PM, 6:00 PM – 10:00 PM' },
  { day: 'Sunday', hours: 'Closed' },
];

export default function Timings() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const checkStatus = () => {
      // Get current time in Pakistan Standard Time (UTC+5)
      const now = new Date();
      const utc = now.getTime() + (now.getTimezoneOffset() * 60000);
      const pkt = new Date(utc + (3600000 * 5));
      
      const day = pkt.getDay(); // 0 = Sunday, 1 = Monday...
      const hours = pkt.getHours();
      const minutes = pkt.getMinutes();
      const time = hours + minutes / 60;
      
      let open = false;
      
      // 11 AM to 3 PM is 11.0 to 15.0
      // 6 PM to 10 PM is 18.0 to 22.0
      
      if (day >= 1 && day <= 6) { // Mon-Sat
        if ((time >= 11 && time < 15) || (time >= 18 && time < 22)) {
          open = true;
        }
      }
      
      setIsOpen(open);
    };

    checkStatus();
    const interval = setInterval(checkStatus, 60000); // Check every minute
    return () => clearInterval(interval);
  }, []);

  const handleWhatsApp = (e) => {
    e.preventDefault();
    window.open(`https://wa.me/923184966553`, '_blank');
  };

  const mapUrl = "https://maps.google.com/maps?q=Shop%23+G18,+Gohar+Complex,+Model+Colony,+Tina+Square,+Karachi,+75100,+Pakistan";

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
          <button 
            onClick={handleWhatsApp}
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-3.5 bg-brand-red text-white rounded-full font-semibold hover:bg-red-700 transition-colors shadow-sm"
          >
            <MessageCircle size={18} />
            <span>Book on WhatsApp</span>
          </button>
          
          <a 
            href={mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-3.5 bg-transparent text-gray-800 border-2 border-gray-300 rounded-full font-semibold hover:bg-gray-100 hover:border-gray-400 transition-colors"
          >
            <span>Get Directions</span>
            <ArrowUpRight size={18} />
          </a>
        </div>

        {/* Timings Card */}
        <div className="bg-white rounded-3xl shadow-lg border border-gray-100 overflow-hidden">
          <div className="p-6 border-b border-gray-100 flex items-center justify-between bg-gray-50/50">
            <div className="flex items-center gap-3">
              <Clock className="text-gray-600" size={24} />
              <h3 className="text-xl font-bold text-gray-900">Opening Hours</h3>
            </div>
            
            {isOpen ? (
              <div className="bg-green-100 text-green-700 px-4 py-1.5 rounded-full text-sm font-bold tracking-wide flex items-center gap-2 shadow-sm border border-green-200">
                <span className="w-2 h-2 rounded-full bg-green-600 animate-pulse"></span>
                Open Now
              </div>
            ) : (
              <div className="bg-gray-100 text-gray-600 px-4 py-1.5 rounded-full text-sm font-bold tracking-wide flex items-center gap-2 border border-gray-200">
                <span className="w-2 h-2 rounded-full bg-gray-400"></span>
                Closed
              </div>
            )}
          </div>
          
          <div className="p-6 md:p-8">
            <div className="flex flex-col divide-y divide-gray-100">
              {schedule.map((item, index) => (
                <div key={index} className={`flex justify-between py-4 text-base md:text-lg ${item.hours === 'Closed' ? 'opacity-50' : ''}`}>
                  <span className="font-semibold text-gray-800">{item.day}</span>
                  <span className={`text-right ${item.hours === 'Closed' ? 'text-gray-400 font-medium' : 'text-gray-600'}`}>
                    {item.hours}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
