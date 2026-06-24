import { useState } from 'react';
import { productsData } from '../data';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

export function ProductShowcase() {
  const [activeTab, setActiveTab] = useState(0);

  const activeProduct = productsData[activeTab];

  return (
    <div className="w-full">
      {/* Product Selector Tabs */}
      <div className="flex flex-wrap justify-center gap-2 md:gap-4 mb-12">
        {productsData.map((prod, index) => (
          <button
            key={prod.id}
            onClick={() => setActiveTab(index)}
            className={`px-5 py-3 rounded-xl font-medium text-sm transition-all duration-300 pointer-events-auto cursor-pointer border ${
              activeTab === index
                ? 'bg-gradient-to-r from-cyan-400/10 to-indigo-500/10 border-cyan-400 text-cyan-300 shadow-[0_0_20px_-10px_rgba(34,211,238,0.3)]'
                : 'bg-white/[0.01] hover:bg-white/[0.04] border-white/5 hover:border-white/10 text-slate-400 hover:text-white'
            }`}
          >
            {prod.name}
          </button>
        ))}
      </div>

      {/* Product Display Box */}
      <div className="relative rounded-3xl bg-gradient-to-b from-white/[0.03] to-transparent border border-white/5 p-6 md:p-10 lg:p-12 overflow-hidden backdrop-blur-sm">
        {/* Decorative background glow fields */}
        <div className="absolute top-1/2 left-2/3 -translate-y-1/2 -translate-x-1/2 w-96 h-96 bg-indigo-500/10 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-400/5 rounded-full blur-[60px] pointer-events-none" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Text Info (Cols 5) */}
          <div className="lg:col-span-5 flex flex-col justify-center order-2 lg:order-1">
            <span className="inline-flex px-3 py-1 text-xs font-bold font-mono tracking-widest text-cyan-400 bg-cyan-400/10 rounded-full w-fit mb-5 uppercase">
              {activeProduct.tag}
            </span>
            <h3 className="text-2xl md:text-3xl font-extrabold text-white mb-4 tracking-tight leading-tight">
              {activeProduct.name}
            </h3>
            <p className="text-slate-400 leading-relaxed text-sm md:text-base mb-6">
              {activeProduct.description}
            </p>

            {/* Checklist */}
            <div className="space-y-3 mb-8">
              {activeProduct.features.map((feature, idx) => (
                <div key={idx} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-0.5" />
                  <span className="text-slate-300 text-sm font-medium">{feature}</span>
                </div>
              ))}
            </div>

            {/* Learn More Button */}
            <div>
              <button
                onClick={() => {
                  const pricingElement = document.getElementById('pricing');
                  if (pricingElement) {
                    pricingElement.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
                className="inline-flex items-center gap-2 group text-sm font-bold text-cyan-400 hover:text-cyan-300 transition-colors pointer-events-auto cursor-pointer focus:outline-none"
              >
                <span>Deploy Nova Cloud Solution</span>
                <ArrowRight className="w-4 h-4 transform transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            </div>
          </div>

          {/* Product Image Panel (Cols 7) */}
          <div className="lg:col-span-7 order-1 lg:order-2 flex justify-center">
            <div className="relative rounded-2xl overflow-hidden border border-white/10 shadow-[0_15px_40px_-15px_rgba(3,7,18,0.5)] bg-slate-900 group select-none">
              {/* Outer screen glare */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
              
              {/* Real high fidelity rendered image */}
              <img
                src={activeProduct.imageUrl}
                alt={activeProduct.name}
                referrerPolicy="no-referrer"
                className="w-full h-auto object-cover rounded-2xl transform scale-100 transition-transform duration-700 group-hover:scale-102"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
