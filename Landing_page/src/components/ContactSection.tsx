import React, { useState, FormEvent, ChangeEvent } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle } from 'lucide-react';

export function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    companyName: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setIsSubmitting(true);
    // Simulate API request
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setFormData({ name: '', email: '', companyName: '', message: '' });
    }, 1500);
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-[#030014]">
      {/* Decorative background visualizers */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[500px] h-[500px] bg-cyan-500/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-purple-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          
          {/* Info Block (Cols 5) */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <span className="text-xs font-bold tracking-widest text-cyan-400 bg-cyan-400/10 px-4 py-1.5 rounded-full uppercase font-mono mb-4 inline-block">
                Get In Touch
              </span>
              <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-6 tracking-tight leading-tight">
                Let’s Engineer Your Digital Growth
              </h2>
              <p className="text-slate-400 mb-8 leading-relaxed text-sm md:text-base">
                Have questions about custom cloud architectures, generative AI integration, or modular UI design systems? Speak with one of our principal engineers today.
              </p>

              {/* Direct Info list */}
              <div className="space-y-6">
                <a
                  href="mailto:hello@technova.com"
                  className="flex items-center gap-4 group cursor-pointer text-slate-300 hover:text-white transition-colors"
                >
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-white/[0.02] border border-white/5 hover:border-white/10 flex items-center justify-center text-cyan-400 group-hover:scale-105 transition-all">
                    <Mail size={18} />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-500 uppercase tracking-widest leading-none mb-1">Email us</p>
                    <p className="text-sm font-semibold transition-colors">hello@technova.com</p>
                  </div>
                </a>

                <a
                  href="tel:+18005550199"
                  className="flex items-center gap-4 group cursor-pointer text-slate-300 hover:text-white transition-colors"
                >
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-white/[0.02] border border-white/5 hover:border-white/10 flex items-center justify-center text-cyan-400 group-hover:scale-105 transition-all">
                    <Phone size={18} />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-500 uppercase tracking-widest leading-none mb-1">Call Support</p>
                    <p className="text-sm font-semibold transition-colors">+1 (800) 555-0199</p>
                  </div>
                </a>

                <div className="flex items-start gap-4 group text-slate-300">
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-white/[0.02] border border-white/5 flex items-center justify-center text-cyan-400">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-500 uppercase tracking-widest leading-none mb-1">Corporate Headquarters</p>
                    <p className="text-sm leading-relaxed max-w-xs font-medium">
                      One World Trade Center, Suite 85, New York, NY 10007
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Visual Custom "Google Maps Placeholder" */}
            <div className="mt-12 group overflow-hidden rounded-2xl border border-white/5 bg-slate-950/60 p-4 relative select-none">
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 to-transparent z-10 pointer-events-none" />
              
              <div className="flex items-center justify-between mb-3 relative z-10">
                <span className="text-xs font-bold text-white uppercase tracking-wider font-sans">
                  Active Global Network Map
                </span>
                <span className="inline-flex w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
              </div>

              {/* Styled Vector Map nodes layout */}
              <div className="h-32 bg-slate-950 rounded-xl border border-white/5 overflow-hidden relative flex items-center justify-center">
                <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px]" />
                
                {/* Simulated routes between coordinates */}
                <svg className="w-full h-full absolute inset-0 text-cyan-500/20" fill="none">
                  <path d="M40 80 Q 150 20 280 70" stroke="currentColor" strokeWidth="1" strokeDasharray="5,5" />
                  <path d="M120 40 Q 200 90 320 30" stroke="currentColor" strokeWidth="1" strokeDasharray="5,5" />
                </svg>

                {/* Animated Coordinates Nodes */}
                <div className="absolute top-[30px] left-[55px] cursor-pointer group-hover:scale-125 transition-transform">
                  <span className="absolute inline-flex h-3 w-3 rounded-full bg-cyan-400 opacity-75 animate-ping" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-cyan-400" />
                  <span className="absolute left-4 -top-1 bg-slate-950/90 text-[10px] text-white px-1.5 py-0.5 rounded border border-white/10 font-bold whitespace-nowrap hidden group-hover:block">New York</span>
                </div>

                <div className="absolute bottom-[35px] left-[150px] cursor-pointer group-hover:scale-125 transition-transform">
                  <span className="absolute inline-flex h-3 w-3 rounded-full bg-purple-500 opacity-75 animate-ping" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-purple-500" />
                </div>

                <div className="absolute top-[40px] right-[100px] cursor-pointer group-hover:scale-125 transition-transform">
                  <span className="absolute inline-flex h-3 w-3 rounded-full bg-cyan-400 opacity-75 animate-ping" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-cyan-400" />
                </div>

                {/* Main branding overlay */}
                <div className="relative text-center z-13 flex flex-col items-center">
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest font-mono">NODE COORDINATE</span>
                  <p className="text-xs font-bold text-slate-300">HQ: 40.7128° N, 74.0060° W</p>
                </div>
              </div>
            </div>

          </div>

          {/* Form Block (Cols 7) */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl bg-white/[0.02] border border-white/5 backdrop-blur-md p-8 md:p-10 shadow-[0_20px_50px_rgba(0,0,0,0.3)]">
              {isSuccess ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle size={32} strokeWidth={2.5} />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2">
                    Message Synced Successfully!
                  </h3>
                  <p className="text-slate-400 text-sm leading-relaxed mb-8 max-w-sm mx-auto">
                    Thanks for reaching out! One of our principal cloud solution engineers will evaluate your specification and contact you within 4 business hours.
                  </p>
                  <button
                    onClick={() => setIsSuccess(false)}
                    className="px-6 py-3 rounded-xl bg-white/5 hover:bg-white/10 text-white font-semibold text-sm transition-all border border-white/5 hover:border-white/10 cursor-pointer focus:outline-none"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                        Your Name
                      </label>
                      <input
                        required
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Elizabeth Vance"
                        className="w-full bg-slate-950 border border-white/10 hover:border-white/20 focus:border-cyan-400 rounded-xl px-4 py-3.5 text-white text-sm focus:outline-none transition-all placeholder:text-slate-700"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                        Email Address
                      </label>
                      <input
                        required
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="elizabeth@futuretech.com"
                        className="w-full bg-slate-950 border border-white/10 hover:border-white/20 focus:border-cyan-400 rounded-xl px-4 py-3.5 text-white text-sm focus:outline-none transition-all placeholder:text-slate-700"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                      Company Name
                    </label>
                    <input
                      type="text"
                      name="companyName"
                      value={formData.companyName}
                      onChange={handleChange}
                      placeholder="FutureTech Inc."
                      className="w-full bg-slate-950 border border-white/10 hover:border-white/20 focus:border-cyan-400 rounded-xl px-4 py-3.5 text-white text-sm focus:outline-none transition-all placeholder:text-slate-700"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                      Operational Specifications (Your Message)
                    </label>
                    <textarea
                      required
                      rows={5}
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell us about your project requirements or scaling hurdles..."
                      className="w-full bg-slate-950 border border-white/10 hover:border-white/20 focus:border-cyan-400 rounded-xl px-4 py-3.5 text-white text-sm focus:outline-none transition-all placeholder:text-slate-700 resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 rounded-xl bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 text-slate-950 font-extrabold hover:shadow-[0_0_30px_rgba(34,211,238,0.3)] transition-all flex items-center justify-center gap-2 cursor-pointer focus:outline-none disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <>
                        <svg className="animate-spin h-5 w-5 text-slate-950" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                        </svg>
                        <span>Dispatching Stream Node...</span>
                      </>
                    ) : (
                      <>
                        <Send size={16} />
                        <span>Transmit Message Specification</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
