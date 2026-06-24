import React from 'react';
import { Feature } from '../types';
import { LucideIcon } from './LucideIcon';

interface FeatureCardProps {
  key?: React.Key;
  feature: Feature;
}

export function FeatureCard({ feature }: FeatureCardProps) {
  return (
    <div className="group relative p-8 rounded-2xl bg-white/[0.02] hover:bg-white/[0.05] border border-white/5 hover:border-white/10 backdrop-blur-md transition-all duration-300 shadow-[0_8px_32px_0_rgba(0,0,0,0.37)] overflow-hidden">
      {/* Decorative Glow ring */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/5 rounded-full blur-2xl group-hover:bg-purple-500/10 transition-colors duration-500" />
      
      <div className="flex gap-5 items-start">
        <div className="flex-shrink-0 p-3 rounded-xl bg-gradient-to-br from-indigo-500/10 to-cyan-500/10 border border-indigo-400/10 text-cyan-400 group-hover:text-cyan-300 group-hover:scale-105 transition-all duration-300 shadow-lg">
          <LucideIcon name={feature.iconName} className="w-6 h-6" />
        </div>
        <div>
          <h3 className="text-lg font-bold text-slate-100 mb-2 leading-snug group-hover:text-white transition-colors">
            {feature.title}
          </h3>
          <p className="text-sm leading-relaxed text-slate-400">
            {feature.description}
          </p>
        </div>
      </div>
    </div>
  );
}
