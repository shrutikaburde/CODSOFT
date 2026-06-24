import React, { useState, FormEvent } from 'react';
import { pricingPlansData } from '../data';
import { Check, Sparkles, X, CreditCard, Shield } from 'lucide-react';
import { PricingPlan } from '../types';

export function PricingSection() {
  const [selectedPlan, setSelectedPlan] = useState<PricingPlan | null>(null);
  const [isCheckoutModalOpen, setIsCheckoutModalOpen] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [checkoutEmail, setCheckoutEmail] = useState('');
  const [checkoutName, setCheckoutName] = useState('');

  const handlePlanSelect = (plan: PricingPlan) => {
    setSelectedPlan(plan);
    setIsCheckoutModalOpen(true);
    setIsSuccess(false);
  };

  const handleCheckoutSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!checkoutEmail || !checkoutName) return;

    setIsSubmitting(true);
    // Simulate API loading
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1500);
  };

  const closeModal = () => {
    setIsCheckoutModalOpen(false);
    setSelectedPlan(null);
    setIsSuccess(false);
    setCheckoutEmail('');
    setCheckoutName('');
  };

  return (
    <section id="pricing" className="py-24 relative overflow-hidden bg-[#030014]">
      {/* Visual glowing patterns */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-slate-800 to-transparent" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-600/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-600/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-sm font-bold tracking-widest text-cyan-400 bg-cyan-400/10 px-4 py-1.5 rounded-full uppercase font-mono mb-4 inline-block">
            Flexible Licensing
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-4 tracking-tight">
            Transparent, Value-Driven Pricing
          </h2>
          <p className="text-slate-400 text-sm md:text-base leading-relaxed">
            Deploy our robust software capabilities under low monthly plans designed to scale alongside your organization’s compute demand. No hidden costs.
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {pricingPlansData.map((plan) => (
            <div
              key={plan.id}
              className={`relative rounded-3xl p-8 flex flex-col justify-between border backdrop-blur-sm transition-all duration-300 hover:translate-y-[-4px] overflow-hidden ${plan.gradient}`}
            >
              {/* Highlight Popular Badge */}
              {plan.isPopular && (
                <div className="absolute top-4 right-4 flex items-center gap-1 bg-gradient-to-r from-cyan-400 to-indigo-500 text-slate-950 px-3.5 py-1 rounded-full text-xs font-bold shadow-[0_4px_12px_rgba(34,211,238,0.25)] uppercase font-mono">
                  <Sparkles size={12} className="fill-slate-950 animate-pulse" />
                  <span>Most Popular</span>
                </div>
              )}

              {/* Header Info */}
              <div>
                <h3 className="text-xl font-bold text-white mb-2">{plan.name}</h3>
                <p className="text-xs text-slate-400 leading-relaxed mb-6">
                  {plan.description}
                </p>

                {/* Price Display */}
                <div className="flex items-baseline gap-1 mb-8">
                  <span className="text-4xl md:text-5xl font-extrabold text-white tracking-tight">
                    {plan.price}
                  </span>
                  {plan.id !== 'enterprise' ? (
                    <span className="text-sm font-medium text-slate-500">/{plan.period}</span>
                  ) : (
                    <span className="text-sm font-medium text-slate-500"> scale model</span>
                  )}
                </div>

                <hr className="border-white/5 mb-8" />

                {/* Feature List */}
                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <div className="mt-0.5 p-0.5 rounded-full bg-cyan-400/10 text-cyan-400 flex-shrink-0">
                        <Check size={14} strokeWidth={3} />
                      </div>
                      <span className="text-slate-300 text-sm leading-relaxed">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Button */}
              <button
                onClick={() => handlePlanSelect(plan)}
                className={`w-full py-3.5 px-6 rounded-xl text-center text-sm font-bold transition-all duration-300 cursor-pointer border focus:outline-none ${
                  plan.isPopular
                    ? 'bg-gradient-to-r from-cyan-400 to-indigo-500 text-slate-950 font-extrabold hover:shadow-cyan-400/25 shadow-lg border-transparent'
                    : 'bg-white/[0.02] hover:bg-white/[0.05] text-white border-white/10 hover:border-white/20'
                }`}
              >
                {plan.ctaText}
              </button>
            </div>
          ))}
        </div>

        {/* Security / Quality guarantee note */}
        <div className="mt-16 flex flex-wrap items-center justify-center gap-6 text-slate-500 text-xs md:text-sm max-w-4xl mx-auto border-t border-white/5 pt-8">
          <div className="flex items-center gap-2">
            <Shield className="w-4 h-4 text-cyan-400" />
            <span>SOC-2 Gold Certified Systems</span>
          </div>
          <div className="w-1.5 h-1.5 rounded-full bg-slate-800" />
          <div className="flex items-center gap-2">
            <CreditCard className="w-4 h-4 text-purple-400" />
            <span>Secure End-to-End Cryptographic Checkout</span>
          </div>
          <div className="w-1.5 h-1.5 rounded-full bg-slate-800" />
          <span>Refundable within 14 calendar days limit</span>
        </div>
      </div>

      {/* Interactive Checkout Modal */}
      {isCheckoutModalOpen && selectedPlan && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in">
          <div className="relative w-full max-w-md rounded-2xl bg-slate-900 border border-white/10 p-6 md:p-8 shadow-2xl overflow-hidden">
            {/* Background vector glow */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-400/10 rounded-full blur-3xl pointer-events-none" />

            {/* Close button */}
            <button
              onClick={closeModal}
              className="absolute top-4 right-4 p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-all cursor-pointer focus:outline-none"
            >
              <X size={18} />
            </button>

            {!isSuccess ? (
              <div>
                <span className="text-xs font-mono tracking-widest text-cyan-400 uppercase font-black mb-1 block">
                  Secure Billing checkout
                </span>
                <h3 className="text-xl md:text-2xl font-bold text-white mb-2">
                  Order Setup: {selectedPlan.name}
                </h3>
                <p className="text-slate-400 text-xs md:text-sm leading-relaxed mb-6">
                  Provide your operational details below to finalize your enterprise integration.
                </p>

                <form onSubmit={handleCheckoutSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                      Full Name
                    </label>
                    <input
                      required
                      type="text"
                      value={checkoutName}
                      onChange={(e) => setCheckoutName(e.target.value)}
                      placeholder="Jane Doe"
                      className="w-full bg-slate-950 border border-white/10 hover:border-white/20 focus:border-cyan-400 rounded-xl px-4 py-3 text-white text-sm focus:outline-none transition-all placeholder:text-slate-600"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                      Email Address
                    </label>
                    <input
                      required
                      type="email"
                      value={checkoutEmail}
                      onChange={(e) => setCheckoutEmail(e.target.value)}
                      placeholder="jane@company.com"
                      className="w-full bg-slate-950 border border-white/10 hover:border-white/20 focus:border-cyan-400 rounded-xl px-4 py-3 text-white text-sm focus:outline-none transition-all placeholder:text-slate-600"
                    />
                  </div>

                  <div className="pt-2">
                    <div className="flex justify-between items-center text-xs text-slate-400 mb-4 bg-slate-950/50 p-3 rounded-lg border border-white/5 font-mono">
                      <span>PLAN SELECTION:</span>
                      <span className="text-white font-bold">{selectedPlan.name}</span>
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-3.5 rounded-xl bg-gradient-to-r from-cyan-400 to-indigo-500 text-slate-950 font-extrabold hover:shadow-[0_0_20px_rgba(34,211,238,0.3)] transition-all flex items-center justify-center gap-2 cursor-pointer focus:outline-none disabled:opacity-50"
                    >
                      {isSubmitting ? (
                        <>
                          <svg className="animate-spin h-5 w-5 text-slate-950" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                          </svg>
                          <span>Validating Credentials...</span>
                        </>
                      ) : (
                        <span>Deploy {selectedPlan.name} Plan ({selectedPlan.price})</span>
                      )}
                    </button>
                  </div>
                </form>
              </div>
            ) : (
              <div className="text-center py-6">
                <div className="w-16 h-16 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Check size={32} strokeWidth={2.5} />
                </div>
                <h3 className="text-xl md:text-2xl font-bold text-white mb-2">
                  Order Provisioned!
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-6 max-w-xs mx-auto">
                  Thank you, <span className="text-white font-semibold">{checkoutName}</span>. Your billing link and system entry console credentials have been sent to <span className="text-white font-semibold">{checkoutEmail}</span>.
                </p>
                <button
                  onClick={closeModal}
                  className="px-6 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-white font-semibold text-sm transition-all border border-white/5 hover:border-white/10 cursor-pointer focus:outline-none"
                >
                  Awesome, Close Setup
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
