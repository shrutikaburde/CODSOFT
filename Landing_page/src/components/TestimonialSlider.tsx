import { useState } from 'react';
import { testimonialsData } from '../data';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';

export function TestimonialSlider() {
  const [activeIndex, setActiveIndex] = useState(0);

  const prevSlide = () => {
    setActiveIndex((prev) => (prev === 0 ? testimonialsData.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setActiveIndex((prev) => (prev === testimonialsData.length - 1 ? 0 : prev + 1));
  };

  const handleDotClick = (idx: number) => {
    setActiveIndex(idx);
  };

  const activeTest = testimonialsData[activeIndex];

  return (
    <div className="w-full max-w-4xl mx-auto">
      {/* Testimonial Panel */}
      <div className="relative rounded-3xl bg-white/[0.02] border border-white/5 backdrop-blur-md p-8 md:p-12 shadow-[0_20px_50px_rgba(0,0,0,0.3)] overflow-hidden">
        {/* Background glow orb */}
        <div className="absolute top-1/2 left-1/2 -translate-y-1/2 -translate-x-1/2 w-48 h-48 bg-purple-500/10 rounded-full blur-[80px]" />
        
        {/* Quote watermark icon */}
        <div className="absolute -top-6 -left-[2px] text-slate-800 font-serif text-[180px] pointer-events-none select-none opacity-20">
          “
        </div>

        {/* Slide Content wrapper */}
        <div className="relative z-10 flex flex-col items-center text-center">
          {/* Avatar frame */}
          <div className="relative mb-6">
            <div className="absolute inset-0 bg-gradient-to-tr from-cyan-400 to-purple-600 rounded-full blur-[4px] p-0.5 opacity-80" />
            <img
              src={activeTest.avatarUrl}
              alt={activeTest.name}
              referrerPolicy="no-referrer"
              className="relative w-20 h-20 rounded-full object-cover border-2 border-slate-950 shadow-xl"
            />
          </div>

          {/* Rating stars */}
          <div className="flex gap-1.5 mb-6">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className={`w-4 h-4 ${
                  i < activeTest.rating ? 'text-amber-400 fill-amber-400' : 'text-slate-600'
                }`}
              />
            ))}
          </div>

          {/* Feedback quotes */}
          <p className="text-base md:text-lg text-slate-300 italic mb-8 max-w-2xl leading-relaxed select-text">
            "{activeTest.feedback}"
          </p>

          {/* Author metadata */}
          <div>
            <h4 className="text-base font-bold text-white tracking-wide">
              {activeTest.name}
            </h4>
            <p className="text-xs md:text-sm text-slate-500 font-semibold uppercase tracking-wider mt-0.5">
              {activeTest.role} at <span className="text-cyan-400 font-medium">{activeTest.company}</span>
            </p>
          </div>
        </div>

        {/* Slide Controller Arrows */}
        <div className="absolute inset-y-0 left-4 right-4 flex items-center justify-between pointer-events-none">
          <button
            onClick={prevSlide}
            className="pointer-events-auto w-10 h-10 rounded-xl bg-slate-900/60 border border-white/5 hover:border-white/10 hover:bg-slate-900 text-slate-400 hover:text-white flex items-center justify-center transition-all cursor-pointer focus:outline-none"
            aria-label="Previous Testimonial"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            onClick={nextSlide}
            className="pointer-events-auto w-10 h-10 rounded-xl bg-slate-900/60 border border-white/5 hover:border-white/10 hover:bg-slate-900 text-slate-400 hover:text-white flex items-center justify-center transition-all cursor-pointer focus:outline-none"
            aria-label="Next Testimonial"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>

      {/* Slide Navigation Pagination Dots */}
      <div className="flex justify-center gap-2 mt-6">
        {testimonialsData.map((_, idx) => (
          <button
            key={idx}
            onClick={() => handleDotClick(idx)}
            className={`w-2.5 h-2.5 rounded-full transition-all duration-300 focus:outline-none cursor-pointer ${
              activeIndex === idx
                ? 'w-8 bg-cyan-400'
                : 'bg-slate-700 hover:bg-slate-500'
            }`}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
