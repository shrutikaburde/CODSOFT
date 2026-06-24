import React from 'react';
import { Service } from '../types';
import { LucideIcon } from './LucideIcon';

interface ServiceCardProps {
  key?: React.Key;
  service: Service;
  index: number;
}

export function ServiceCard({ service, index }: ServiceCardProps) {
  return (
    <div
      id={`service-card-${index}`}
      className="group relative p-8 rounded-2xl bg-gradient-to-b from-white/[0.04] to-transparent border border-white/5 backdrop-blur-sm overflow-hidden transition-all duration-300 hover:translate-y-[-4px] hover:bg-white/[0.07] hover:border-white/10 hover:shadow-[0_10px_30px_rgba(34,211,238,0.05)]"
    >
      {/* Background radial gradient indicator */}
      <div className={`absolute -right-16 -top-16 w-36 h-36 rounded-full bg-gradient-to-br ${service.gradient} opacity-[0.03] blur-xl transition-all duration-300 group-hover:opacity-[0.08] group-hover:scale-125`} />

      {/* Modern Card Accent border */}
      <div className="absolute top-0 left-0 w-2 h-full bg-gradient-to-b from-cyan-500/0 via-cyan-500/0 to-cyan-500/0 transition-all duration-300 group-hover:via-cyan-400 group-hover:block" />

      {/* Floating Animated Badge Glow */}
      <div className={`inline-flex items-center justify-center p-3.5 rounded-xl bg-slate-900 border border-white/5 text-transparent bg-clip-border relative mb-6 transition-all duration-300 group-hover:scale-110 group-hover:border-white/10 shadow-inner`}>
        {/* Glow behind icon */}
        <div className={`absolute inset-0 rounded-xl bg-gradient-to-tr ${service.gradient} opacity-10 blur-[4px] group-hover:opacity-30`} />
        
        {/* Real Dynamic Lucide Icon */}
        <LucideIcon
          name={service.iconName}
          className={`w-6 h-6 bg-clip-text text-white bg-gradient-to-r ${service.gradient}`}
        />
      </div>

      <h3 className="text-xl font-bold text-white mb-3 tracking-tight group-hover:text-cyan-300 transition-colors duration-300">
        {service.title}
      </h3>
      
      <p className="text-sm leading-relaxed text-slate-400 font-normal">
        {service.description}
      </p>

      {/* Interactive Bottom Arrow */}
      <div className="mt-6 flex items-center gap-1.5 text-xs font-semibold text-cyan-400/80 group-hover:text-cyan-300 transition-colors cursor-pointer">
        <span>Explore Capability</span>
        <svg
          className="w-4 h-4 transform transition-transform duration-300 group-hover:translate-x-1"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M9 5l7 7-7 7"
          />
        </svg>
      </div>
    </div>
  );
}
