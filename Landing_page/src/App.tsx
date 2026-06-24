import React, { useState, FormEvent } from 'react';
import { Navbar } from './components/Navbar';
import { ServiceCard } from './components/ServiceCard';
import { FeatureCard } from './components/FeatureCard';
import { ProductShowcase } from './components/ProductShowcase';
import { StatCounter } from './components/StatCounter';
import { TestimonialSlider } from './components/TestimonialSlider';
import { PricingSection } from './components/PricingSection';
import { ContactSection } from './components/ContactSection';
import { servicesData, featuresData, statsData } from './data';
import { ArrowRight, ChevronRight, Mail, Send, Check, Shield, Lock, Calendar, Sparkles, X, Linkedin, Twitter, Github, Cpu } from 'lucide-react';

export default function App() {
  // Demo Booking state
  const [isDemoModalOpen, setIsDemoModalOpen] = useState(false);
  const [demoName, setDemoName] = useState('');
  const [demoEmail, setDemoEmail] = useState('');
  const [demoSolution, setDemoSolution] = useState('AI Solutions');
  const [demoNotes, setDemoNotes] = useState('');
  const [isDemoSubmitting, setIsDemoSubmitting] = useState(false);
  const [isDemoSuccess, setIsDemoSuccess] = useState(false);

  // Newsletter state
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [isNewsletterSubmitting, setIsNewsletterSubmitting] = useState(false);
  const [isNewsletterSuccess, setIsNewsletterSuccess] = useState(false);

  const handleBookDemoSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!demoName || !demoEmail) return;

    setIsDemoSubmitting(true);
    setTimeout(() => {
      setIsDemoSubmitting(false);
      setIsDemoSuccess(true);
    }, 1500);
  };

  const closeDemoModal = () => {
    setIsDemoModalOpen(false);
    setDemoName('');
    setDemoEmail('');
    setDemoSolution('AI Solutions');
    setDemoNotes('');
    setIsDemoSuccess(false);
  };

  const handleNewsletterSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) return;

    setIsNewsletterSubmitting(true);
    setTimeout(() => {
      setIsNewsletterSubmitting(false);
      setIsNewsletterSuccess(true);
      setNewsletterEmail('');
    }, 1200);
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // height of sticky header
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <div className="min-h-screen bg-[#030014] text-slate-100 flex flex-col font-sans">
      {/* Dynamic Navbar */}
      <Navbar
        onContactClick={() => scrollToSection('contact')}
        onDemoClick={() => setIsDemoModalOpen(true)}
      />

      {/* Hero Section */}
      <section
        id="home"
        className="relative pt-32 pb-24 md:pt-40 md:pb-32 overflow-hidden flex flex-col items-center justify-center bg-[#030014]"
      >
        {/* Animated Background gradients and cosmic orbs */}
        <div className="absolute top-[-200px] left-[-100px] w-[600px] h-[600px] bg-purple-600/10 blur-[120px] rounded-full animate-[glow_8s_infinite] pointer-events-none" />
        <div className="absolute top-[100px] right-[-100px] w-[500px] h-[500px] bg-cyan-600/10 blur-[120px] rounded-full animate-[glow_10s_infinite_alternate] pointer-events-none" />
        
        {/* Micro Grid Background overlay for premium Tech Look */}
        <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.015)_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 relative z-10 flex flex-col items-center text-center">
          {/* Headline badge notification */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 shadow-inner mb-6 animate-fade-in hover:bg-white/[0.04] transition-colors duration-300">
            <span className="inline-flex w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
            <span className="text-xs font-semibold text-slate-300 tracking-wide">
              Announcing Nova Cloud Enterprise Solutions
            </span>
            <ChevronRight size={14} className="text-slate-500" />
          </div>

          {/* Main Title */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.1] text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-100 to-slate-400 mb-6 max-w-4xl select-text">
            Transforming Ideas into <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600">Digital Innovation</span>
          </h1>

          {/* Subheading */}
          <p className="text-base sm:text-lg md:text-xl text-slate-400 max-w-2xl mb-10 leading-relaxed select-text font-normal">
            Empowering modern businesses worldwide with high-performance AI software, scalable cloud services, and cutting-edge digital transformation engines.
          </p>

          {/* CTA Group */}
          <div className="flex flex-col sm:flex-row items-center gap-4 mb-20">
            <button
              onClick={() => scrollToSection('contact')}
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 hover:shadow-[0_0_35px_rgba(34,211,238,0.35)] text-slate-950 font-bold tracking-wide transition-all duration-300 transform hover:scale-[1.02] cursor-pointer focus:outline-none"
            >
              Get Started Now
            </button>
            <button
              onClick={() => setIsDemoModalOpen(true)}
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-white/5 border border-white/10 text-white font-semibold tracking-wide transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer focus:outline-none"
            >
              <span>Book a Demo</span>
              <ArrowRight size={16} />
            </button>
          </div>

          {/* Core App Showcase / Dashboard Illustration Container */}
          <div className="w-full max-w-5xl relative rounded-3xl overflow-hidden border border-white/10 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.7)] bg-[#030014] group select-none">
            {/* Top Bar of our mockup browser */}
            <div className="flex items-center gap-2 px-4 py-3 bg-slate-950 border-b border-white/5">
              <div className="flex gap-1.5">
                <span className="w-3 h-3 rounded-full bg-rose-500/80" />
                <span className="w-3 h-3 rounded-full bg-amber-500/80" />
                <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
              </div>
              <div className="h-5 bg-white/[0.03] border border-white/5 rounded-md px-12 text-[10px] text-slate-500 flex items-center justify-center mx-auto tracking-widest font-mono">
                APP.TECHNOVA.IO/ANALYTICS-DASHBOARD
              </div>
            </div>

            {/* Generated high-fidelity illustration */}
            <img
              src="/src/assets/images/hero_dashboard_ui_1782119887176.jpg"
              alt="TechNova Enterprise Analytics Grid Mockup"
              referrerPolicy="no-referrer"
              className="w-full h-auto object-cover transform transition-transform duration-700 hover:scale-[1.01]"
            />
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 relative overflow-hidden bg-[#030014]">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-cyan-700/5 rounded-full blur-[140px] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold tracking-widest text-cyan-400 bg-cyan-400/10 px-4 py-1.5 rounded-full uppercase font-mono mb-4 inline-block">
              Our Capabilities
            </span>
            <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-4 tracking-tight">
              Elite Technology Services
            </h2>
            <p className="text-slate-400 text-sm md:text-base leading-relaxed">
              We engineer scalable software platforms running under low Latency, highly secured cloud frameworks configured to automate your operations.
            </p>
          </div>

          {/* Services Grid (6 columns responsive) */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {servicesData.map((service, idx) => (
              <ServiceCard key={service.id} service={service} index={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* Solutions (Why Choose TechNova) Section */}
      <section id="solutions" className="py-24 relative overflow-hidden bg-[#030014]">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-slate-800 to-transparent" />
        <div className="absolute top-1/4 right-1/4 w-80 h-80 bg-purple-500/5 rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Column info (Cols 5) */}
            <div className="lg:col-span-5">
              <span className="text-xs font-bold tracking-widest text-cyan-400 bg-cyan-400/10 px-4 py-1.5 rounded-full uppercase font-mono mb-4 inline-block">
                Why Choose TechNova
              </span>
              <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-6 tracking-tight leading-tight">
                Architected for High-Impact Scaling
              </h2>
              <p className="text-slate-400 leading-relaxed text-sm md:text-base mb-8">
                Operating high-performance software requires robust safety nets, experienced staff, and responsive troubleshooting layers. TechNova provides complete assurance out of the box.
              </p>
              
              <div className="p-6 rounded-2xl bg-gradient-to-r from-cyan-400/5 to-indigo-500/5 border border-cyan-400/10 flex items-start gap-4">
                <Shield className="w-8 h-8 text-cyan-400 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="text-base font-bold text-white mb-1">
                    Enterprise Trust Guaranteed
                  </h4>
                  <p className="text-xs md:text-sm text-slate-400 leading-relaxed">
                    We maintain regular external white-box penetration testers to audit database privileges, compliance metrics, and cluster security keys.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Column Grid (Cols 7, 4 cards) */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {featuresData.map((feature) => (
                <FeatureCard key={feature.id} feature={feature} />
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* Products Showcase Section */}
      <section id="about" className="py-24 relative overflow-hidden bg-[#030014]">
        <div className="absolute top-1/2 left-0 w-80 h-80 bg-cyan-500/5 rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold tracking-widest text-cyan-400 bg-cyan-400/10 px-4 py-1.5 rounded-full uppercase font-mono mb-4 inline-block">
              Product Suite
            </span>
            <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-4 tracking-tight">
              Modular Tech Ecosystem
            </h2>
            <p className="text-slate-400 text-sm md:text-base leading-relaxed">
              Explore our core turn-key systems designed to solve enterprise hurdles: machine-learning systems, fast edge computation networks, and beautiful visual analysis tools.
            </p>
          </div>

          <ProductShowcase />
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-20 relative overflow-hidden bg-[#030014] border-y border-white/5">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[300px] bg-gradient-to-r from-cyan-400/5 to-purple-600/5 rounded-full blur-[100px] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {statsData.map((stat) => (
              <StatCounter key={stat.id} stat={stat} />
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 relative overflow-hidden bg-[#030014]">
        <div className="absolute top-1/4 right-1/4 w-88 h-88 bg-cyan-600/5 rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold tracking-widest text-cyan-400 bg-cyan-400/10 px-4 py-1.5 rounded-full uppercase font-mono mb-4 inline-block">
              Client Reviews
            </span>
            <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-4 tracking-tight">
              Trusted by Core Innovators
            </h2>
            <p className="text-slate-400 text-sm md:text-base leading-relaxed">
              Hear directly from technical decision-makers steering engineering sprints, cloud security fleets, and corporate transformation pathways globally.
            </p>
          </div>

          <TestimonialSlider />
        </div>
      </section>

      {/* Pricing Section Component */}
      <PricingSection />

      {/* Contact Section Component */}
      <ContactSection />

      {/* Newsletter Section */}
      <section className="py-20 bg-[#030014] relative overflow-hidden">
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-slate-800 to-transparent" />
        <div className="absolute top-[80px] left-1/2 -translate-x-1/2 w-[600px] h-[200px] bg-cyan-500/5 rounded-full blur-[100px] pointer-events-none" />

        <div className="max-w-5xl mx-auto px-6 relative z-10">
          <div className="rounded-3xl bg-gradient-to-r from-white/[0.03] to-white/[0.01] border border-white/5 p-8 md:p-12 shadow-2xl backdrop-blur-sm self-center">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              
              <div className="lg:col-span-7 text-left">
                <span className="text-[10px] font-black tracking-widest text-cyan-400 uppercase font-mono mb-2.5 inline-block">
                  Stay updated with TechNova
                </span>
                <h3 className="text-2xl md:text-3.5xl font-black text-white mb-3">
                  Stay Connected with Innovation
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed max-w-md">
                  Join 15,000+ engineers subscribing to our newsletter for cloud architecture blueprints, machine-learning tutorials, and security bulletins.
                </p>
              </div>

              <div className="lg:col-span-5">
                {isNewsletterSuccess ? (
                  <div className="py-4 text-center lg:text-left flex items-center justify-center lg:justify-start gap-3 bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-4 text-emerald-300">
                    <Check size={20} className="stroke-2 flex-shrink-0" />
                    <span className="text-sm font-semibold">Welcome to the inner circle! Success!</span>
                  </div>
                ) : (
                  <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-3">
                    <input
                      required
                      type="email"
                      value={newsletterEmail}
                      onChange={(e) => setNewsletterEmail(e.target.value)}
                      placeholder="enter your email..."
                      className="flex-1 bg-slate-950 border border-white/10 hover:border-white/20 focus:border-cyan-400 focus:outline-none px-4 py-3.5 text-sm text-white rounded-xl placeholder:text-slate-700 transition-all font-sans"
                    />
                    <button
                      type="submit"
                      disabled={isNewsletterSubmitting}
                      className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 hover:opacity-90 font-bold text-slate-950 text-sm flex items-center justify-center gap-2 transition-all cursor-pointer whitespace-nowrap focus:outline-none disabled:opacity-50"
                    >
                      {isNewsletterSubmitting ? (
                        <>
                          <svg className="animate-spin h-5 w-5 text-slate-950" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                          </svg>
                        </>
                      ) : (
                        <>
                          <span>Subscribe API</span>
                          <Send size={14} />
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

      {/* Footer */}
      <footer className="bg-[#030014] border-t border-white/5 pt-16 pb-12 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 mb-16">
            
            {/* Branding Column (Cols 4) */}
            <div className="lg:col-span-4">
              <div className="flex items-center gap-2 mb-4">
                <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-tr from-cyan-400 to-purple-600 p-[1.5px]">
                  <div className="w-full h-full bg-slate-950 rounded-[7px] flex items-center justify-center">
                    <Cpu className="text-cyan-400 w-4.5 h-4.5" />
                  </div>
                </div>
                <span className="text-lg font-bold bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-100 to-slate-400 tracking-tight font-sans">
                  Tech<span className="text-cyan-400">Nova</span>
                </span>
              </div>
              <p className="text-slate-500 text-sm leading-relaxed mb-6 max-w-sm">
                Next-generation technology company provisioning secure cloud architectures, high-performance web solutions, and custom generative AI assistants globally.
              </p>
              
              {/* Social Channels */}
              <div className="flex gap-4">
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-xl bg-white/[0.02] border border-white/5 hover:border-white/10 flex items-center justify-center text-slate-400 hover:text-cyan-400 transition-all cursor-pointer"
                  aria-label="LinkedIn"
                >
                  <Linkedin size={16} />
                </a>
                <a
                  href="https://twitter.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-xl bg-white/[0.02] border border-white/5 hover:border-white/10 flex items-center justify-center text-slate-400 hover:text-cyan-400 transition-all cursor-pointer"
                  aria-label="Twitter"
                >
                  <Twitter size={16} />
                </a>
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-xl bg-white/[0.02] border border-white/5 hover:border-white/10 flex items-center justify-center text-slate-400 hover:text-cyan-400 transition-all cursor-pointer"
                  aria-label="GitHub"
                >
                  <Github size={16} />
                </a>
              </div>
            </div>

            {/* Empty center gap */}
            <div className="hidden lg:block lg:col-span-1" />

            {/* Quick Links Column (Cols 3) */}
            <div className="lg:col-span-3">
              <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-6">Quick Sitemap</h4>
              <ul className="space-y-3.5">
                <li>
                  <button
                    onClick={() => scrollToSection('home')}
                    className="text-slate-500 hover:text-white transition-colors text-sm font-medium cursor-pointer"
                  >
                    Home Landing Overview
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => scrollToSection('services')}
                    className="text-slate-500 hover:text-white transition-colors text-sm font-medium cursor-pointer"
                  >
                    Core Service List
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => scrollToSection('solutions')}
                    className="text-slate-500 hover:text-white transition-colors text-sm font-medium cursor-pointer"
                  >
                    Why Choose TechNova
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => scrollToSection('about')}
                    className="text-slate-500 hover:text-white transition-colors text-sm font-medium cursor-pointer"
                  >
                    Products Showcase
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => scrollToSection('pricing')}
                    className="text-slate-500 hover:text-white transition-colors text-sm font-medium cursor-pointer"
                  >
                    Licensing & Pricing
                  </button>
                </li>
              </ul>
            </div>

            {/* Services Sitemap Column (Cols 4) */}
            <div className="lg:col-span-4">
              <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-6">Modular Services</h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {servicesData.map((serv) => (
                  <li key={serv.id}>
                    <button
                      onClick={() => scrollToSection('services')}
                      className="text-slate-500 hover:text-white transition-colors text-sm font-medium cursor-pointer text-left"
                    >
                      {serv.title}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

          </div>

          <hr className="border-white/5 mb-8" />

          {/* Legal Bar */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-semibold tracking-wide text-slate-600">
            <span>
              &copy; {new Date().getFullYear()} TechNova Solutions Worldwide. All Rights Reserved.
            </span>
            <div className="flex gap-6">
              <a href="#" className="hover:text-slate-400 transition-colors">Privacy Spec</a>
              <a href="#" className="hover:text-slate-400 transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-slate-400 transition-colors">GDPR & Compliance</a>
            </div>
          </div>

        </div>
      </footer>

      {/* Book a Demo Portal Modal */}
      {isDemoModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-fade-in">
          <div className="relative w-full max-w-lg rounded-2xl bg-slate-900 border border-white/10 p-6 md:p-8 shadow-2xl overflow-hidden self-center">
            {/* Background vector glow field */}
            <div className="absolute top-0 right-0 w-36 h-36 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

            {/* Exit trigger */}
            <button
              onClick={closeDemoModal}
              className="absolute top-4 right-4 p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-all cursor-pointer focus:outline-none"
            >
              <X size={18} />
            </button>

            {!isDemoSuccess ? (
              <div>
                <span className="text-xs font-mono tracking-widest text-[#22d3ee] uppercase font-black mb-1 block">
                  Book A Live Workshop
                </span>
                <h3 className="text-xl md:text-2xl font-bold text-white mb-2">
                  Request Commercial Demo
                </h3>
                <p className="text-slate-400 text-xs md:text-sm leading-relaxed mb-6">
                  Select your requested solution below to book a live code workshop with one of our principal system architects.
                </p>

                <form onSubmit={handleBookDemoSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                        Your Name
                      </label>
                      <input
                        required
                        type="text"
                        value={demoName}
                        onChange={(e) => setDemoName(e.target.value)}
                        placeholder="Elizabeth Vance"
                        className="w-full bg-slate-950 border border-white/10 hover:border-white/20 focus:border-cyan-400 rounded-xl px-4 py-3 text-white text-sm focus:outline-none transition-all placeholder:text-slate-700"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                        Work Email
                      </label>
                      <input
                        required
                        type="email"
                        value={demoEmail}
                        onChange={(e) => setDemoEmail(e.target.value)}
                        placeholder="elizabeth@futuretech.com"
                        className="w-full bg-slate-950 border border-white/10 hover:border-white/20 focus:border-cyan-400 rounded-xl px-4 py-3 text-white text-sm focus:outline-none transition-all placeholder:text-slate-700"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                      Target Solution Focus
                    </label>
                    <select
                      value={demoSolution}
                      onChange={(e) => setDemoSolution(e.target.value)}
                      className="w-full bg-slate-950 border border-white/10 hover:border-white/20 focus:border-cyan-400 rounded-xl px-4 py-3 text-white text-sm focus:outline-none transition-all"
                    >
                      <option value="AI Solutions">AI Solutions & LLMs</option>
                      <option value="Web Development">Web Software Development</option>
                      <option value="Mobile App Development">Mobile App Development</option>
                      <option value="Cloud Computing">Serverless Cloud Computing</option>
                      <option value="UI/UX Design">Aesthetic UI/UX Design System</option>
                      <option value="Data Analytics">Telemetry Data Analytics</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                      <span>Operational Notes</span>
                      <span className="text-[10px] text-slate-500 font-normal lowercase">(optional)</span>
                    </label>
                    <textarea
                      rows={3}
                      value={demoNotes}
                      onChange={(e) => setDemoNotes(e.target.value)}
                      placeholder="e.g. Current stack, infrastructure scaling limits..."
                      className="w-full bg-slate-950 border border-white/10 hover:border-white/20 focus:border-cyan-400 rounded-xl px-4 py-3 text-white text-sm focus:outline-none transition-all placeholder:text-slate-700 resize-none"
                    />
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={isDemoSubmitting}
                      className="w-full py-3.5 rounded-xl bg-gradient-to-r from-cyan-400 to-indigo-500 text-slate-950 font-extrabold hover:shadow-[0_0_20px_rgba(34,211,238,0.3)] transition-all flex items-center justify-center gap-2 cursor-pointer focus:outline-none disabled:opacity-50"
                    >
                      {isDemoSubmitting ? (
                        <>
                          <svg className="animate-spin h-5 w-5 text-slate-950" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                          </svg>
                          <span>Reserving Calendar Slot...</span>
                        </>
                      ) : (
                        <>
                          <Calendar size={16} />
                          <span>Request Live Code Demonstration</span>
                        </>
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
                <h2 className="text-xl md:text-2xl font-bold text-white mb-2">
                  Code Workshop Requested!
                </h2>
                <p className="text-slate-400 text-sm leading-relaxed mb-6 max-w-sm mx-auto">
                  Hi <span className="text-white font-semibold">{demoName}</span>, your request focusing on <span className="text-white font-semibold">{demoSolution}</span> has been synced. A Calendar invite and Slack developer bridge link have been transmitted to <span className="text-white font-semibold">{demoEmail}</span>.
                </p>
                <button
                  onClick={closeDemoModal}
                  className="px-6 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-white font-semibold text-sm transition-all border border-white/5 hover:border-white/10 cursor-pointer focus:outline-none"
                >
                  Close Confirmation
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
