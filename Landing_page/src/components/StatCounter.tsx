import React, { useState, useEffect, useRef } from 'react';
import { Stat } from '../types';

interface StatCounterProps {
  key?: React.Key;
  stat: Stat;
}

export function StatCounter({ stat }: StatCounterProps) {
  const [count, setCount] = useState(0);
  const elementRef = useRef<HTMLDivElement>(null);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting && !hasStarted) {
          setHasStarted(true);
        }
      },
      { threshold: 0.1 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => {
      if (elementRef.current) {
        // eslint-disable-next-line react-hooks/exhaustive-deps
        observer.unobserve(elementRef.current);
      }
    };
  }, [hasStarted]);

  useEffect(() => {
    if (!hasStarted) return;

    let start = 0;
    const end = stat.value;
    const duration = 1500; // 1.5 seconds animation duration
    const startTime = performance.now();

    const animateCount = (timestamp: number) => {
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Ease out quad formula
      const easeProgress = progress * (2 - progress);
      const currentVal = easeProgress * (end - start) + start;
      
      setCount(currentVal);

      if (progress < 1) {
        requestAnimationFrame(animateCount);
      }
    };

    requestAnimationFrame(animateCount);
  }, [hasStarted, stat.value]);

  const formattedCount = stat.value % 1 === 0 
    ? Math.floor(count).toLocaleString() 
    : count.toFixed(1);

  return (
    <div
      ref={elementRef}
      className="p-6 md:p-8 rounded-2xl bg-white/[0.01] border border-white/5 backdrop-blur-sm shadow-inner flex flex-col items-center justify-center text-center group hover:bg-white/[0.03] hover:border-white/10 transition-all duration-300"
    >
      <div className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 font-mono tracking-tight mb-2 group-hover:scale-105 transition-transform duration-300">
        <span>{formattedCount}</span>
        <span>{stat.suffix}</span>
      </div>
      <div className="text-xs md:text-sm font-semibold tracking-wider text-slate-400 uppercase font-sans">
        {stat.label}
      </div>
    </div>
  );
}
