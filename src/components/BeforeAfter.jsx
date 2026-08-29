import React, { useState, useRef, useEffect } from 'react';
import Before1 from '../assets/Before_1.jpeg';
import After1 from '../assets/After_1.jpeg';
import Before2 from '../assets/Before_2.jpeg';
import After2 from '../assets/After_2.jpg';
import Before3 from '../assets/Before_3.jpeg';
import After3 from '../assets/After_3.jpeg';
import { ChevronLeft, ChevronRight, GripVertical } from 'lucide-react';

const cases = [
  {
    title: "Case 1: Deep Stain Removal & Whitening",
    before: Before3,
    after: After3,
  },
  {
    title: "Case 2: Chipped Tooth Restoration",
    before: Before1,
    after: After1,
  },
  {
    title: "Case 3: Professional Scaling & Whitening",
    before: Before2,
    after: After2,
  }
];

function ImageSlider({ before, after }) {
  const [position, setPosition] = useState(50);
  const containerRef = useRef(null);

  const handleMove = (e) => {
    if (!containerRef.current) return;
    const { left, width } = containerRef.current.getBoundingClientRect();
    
    let clientX;
    if (e.touches && e.touches.length > 0) {
      clientX = e.touches[0].clientX;
    } else if (e.clientX) {
      clientX = e.clientX;
    } else {
      return;
    }

    const pos = ((clientX - left) / width) * 100;
    setPosition(Math.min(Math.max(pos, 0), 100));
  };

  const handleMouseDown = () => {
    window.addEventListener('mousemove', handleMove);
    window.addEventListener('mouseup', handleMouseUp);
  };

  const handleMouseUp = () => {
    window.removeEventListener('mousemove', handleMove);
    window.removeEventListener('mouseup', handleMouseUp);
  };

  const handleTouchMove = (e) => {
    handleMove(e);
  };

  return (
    <div 
      className="relative w-full aspect-video md:aspect-[16/9] lg:aspect-[21/9] bg-gray-200 rounded-2xl overflow-hidden select-none cursor-ew-resize touch-none"
      ref={containerRef}
      onMouseDown={handleMouseDown}
      onTouchMove={handleTouchMove}
    >
      {/* After Image (Background) */}
      <img 
        src={after} 
        alt="After treatment" 
        className="absolute inset-0 w-full h-full object-cover" 
        draggable="false"
      />
      <div className="absolute top-4 right-4 bg-white/90 backdrop-blur text-gray-900 text-xs font-bold px-3 py-1.5 rounded shadow-sm z-10 pointer-events-none">
        AFTER
      </div>

      {/* Before Image (Foreground/Clipped) */}
      <div 
        className="absolute inset-0 w-full h-full"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      >
        <img 
          src={before} 
          alt="Before treatment" 
          className="absolute inset-0 w-full h-full object-cover" 
          draggable="false"
        />
        <div className="absolute top-4 left-4 bg-brand-black/90 backdrop-blur text-white text-xs font-bold px-3 py-1.5 rounded shadow-sm z-10 pointer-events-none">
          BEFORE
        </div>
      </div>

      {/* Slider Line */}
      <div 
        className="absolute top-0 bottom-0 w-1 bg-white pointer-events-none z-20 shadow-[0_0_10px_rgba(0,0,0,0.5)]"
        style={{ left: `${position}%`, transform: 'translateX(-50%)' }}
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-lg text-gray-400">
          <GripVertical size={16} />
        </div>
      </div>
    </div>
  );
}

export default function BeforeAfter() {
  const [activeCase, setActiveCase] = useState(0);

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Real Results</h2>
          <div className="w-20 h-1 bg-brand-red mx-auto rounded-full mb-4"></div>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Swipe or drag to see the transformations.
          </p>
        </div>

        <div className="mb-8">
          <ImageSlider 
            before={cases[activeCase].before} 
            after={cases[activeCase].after} 
          />
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-center sm:text-left">
            <h3 className="text-xl font-bold text-gray-900">{cases[activeCase].title}</h3>
            <p className="text-sm text-gray-500 mt-1">Slide the divider to compare</p>
          </div>
          
          <div className="flex gap-2">
            <button 
              onClick={() => setActiveCase((prev) => (prev === 0 ? cases.length - 1 : prev - 1))}
              className="p-3 rounded-full bg-white shadow hover:bg-gray-50 transition-colors text-gray-700"
              aria-label="Previous case"
            >
              <ChevronLeft size={20} />
            </button>
            <button 
              onClick={() => setActiveCase((prev) => (prev === cases.length - 1 ? 0 : prev + 1))}
              className="p-3 rounded-full bg-white shadow hover:bg-gray-50 transition-colors text-gray-700"
              aria-label="Next case"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
