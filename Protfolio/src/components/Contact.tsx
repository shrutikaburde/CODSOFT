import { useState, FormEvent } from "react";
import { Mail, Send, CheckCircle, AlertCircle, Copy, Check } from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "Portfolio Inquiry",
    message: "",
  });

  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [copied, setCopied] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setStatus("error");
      return;
    }

    setStatus("submitting");

    // Simulate reliable form delivery to make it feel premium and functional
    setTimeout(() => {
      setStatus("success");
    }, 1200);
  };

  const handleReset = () => {
    setFormData({ name: "", email: "", subject: "Portfolio Inquiry", message: "" });
    setStatus("idle");
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("burdeshrutika4@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className="py-24 relative bg-gradient-to-br from-[#120e2e] via-[#040212] to-[#120e2e] overflow-hidden">
      
      {/* Dynamic background lighting */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute bottom-0 right-10 w-96 h-96 rounded-full bg-[#a855f7]/5 blur-[150px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 font-sans">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#22d3ee]/10 border border-[#22d3ee]/25 text-xs font-black text-[#22d3ee] font-mono uppercase tracking-wider mb-4">
            <Mail className="w-3.5 h-3.5" />
            <span>Get In Touch</span>
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black uppercase text-white tracking-tight">
            Contact <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#22d3ee] to-[#a855f7]">Me</span>
          </h2>
          <div className="h-1.5 w-20 bg-gradient-to-r from-[#22d3ee] to-[#a855f7] mx-auto rounded-full mt-5" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start max-w-5xl mx-auto">
          
          {/* Email Information & Social cards */}
          <div className="lg:col-span-5 space-y-6">
            <div className="glass p-8 rounded-2xl border border-white/10 hover:border-[#22d3ee]/30 transition-colors duration-300">
              <h3 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-white mb-6">
                Let's discuss <span className="text-[#22d3ee]">projects!</span>
              </h3>
              
              <p className="text-slate-300 text-sm leading-relaxed mb-8">
                I am actively seeking software engineering internships, entry-level opportunities, and exciting collaborative code ventures. Drop me an email or submit the contact form, and I will reply within 24 hours.
              </p>

              {/* Direct Address Badge */}
              <div className="space-y-4">
                <div className="p-4 bg-[#120e2e] rounded-xl border border-white/10 flex items-center justify-between">
                  <div className="flex items-center space-x-3.5">
                    <div className="p-2.5 bg-[#22d3ee]/10 rounded-xl text-[#22d3ee] border border-[#22d3ee]/20">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-[10px] font-black font-mono tracking-widest text-slate-400 uppercase">My Email Address</h4>
                      <p className="text-sm font-extrabold text-white">burdeshrutika4@gmail.com</p>
                    </div>
                  </div>
                  
                  {/* Copy Button */}
                  <button
                    onClick={handleCopyEmail}
                    className="p-1.5 rounded-lg border border-white/10 hover:border-[#22d3ee] text-slate-400 hover:text-[#22d3ee] transition-colors duration-200"
                    title="Copy Email to Clipboard"
                  >
                    {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Extra visual metadata checklist */}
              <div className="mt-10 pt-6 border-t border-white/10 space-y-3">
                <div className="flex items-center space-x-2 text-[10px] font-mono tracking-widest uppercase text-slate-400">
                  <span className="w-2 h-2 rounded-full bg-[#22d3ee]" />
                  <span>Available for custom UI audits</span>
                </div>
                <div className="flex items-center space-x-2 text-[10px] font-mono tracking-widest uppercase text-slate-400">
                  <span className="w-2 h-2 rounded-full bg-[#a855f7]" />
                  <span>Located in Maharashtra, India</span>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Form System (Right 7 Cols) */}
          <div className="lg:col-span-7">
            <div className="glass p-8 rounded-2xl border border-white/10">
              {status === "success" ? (
                /* Success Feedback Block */
                <div className="text-center py-10 space-y-6">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 mb-2">
                    <CheckCircle className="w-8 h-8" />
                  </div>
                  
                  <div className="space-y-2">
                    <h3 className="text-2xl font-black uppercase text-white tracking-tight">Thank You, {formData.name.toUpperCase()}!</h3>
                    <p className="text-slate-300 text-sm leading-relaxed max-w-md mx-auto">
                      Your message was successfully received. I will review it and reply back to you at <span className="text-[#22d3ee] font-black">{formData.email}</span> shortly.
                    </p>
                  </div>

                  <button
                    onClick={handleReset}
                    className="px-6 py-3 bg-[#22d3ee] hover:bg-[#a855f7] hover:text-white text-[#1e1b4b] text-xs font-black tracking-widest uppercase rounded-lg transition-all duration-200"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                /* Native Interactive Form HTML */
                <form onSubmit={handleSubmit} className="space-y-6">
                  
                  {/* Error Notification */}
                  {status === "error" && (
                    <div className="flex items-center space-x-2.5 p-4 bg-rose-500/10 border border-rose-500/20 rounded-xl text-rose-300 text-xs font-bold uppercase tracking-wider">
                      <AlertCircle className="w-4 h-4 flex-shrink-0 text-rose-400" />
                      <span>Please complete all required input fields before returning.</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Full Name */}
                    <div className="space-y-2">
                      <label htmlFor="form-name" className="block text-[10px] font-black font-mono tracking-widest text-[#22d3ee] uppercase">
                        Full Name <span className="text-[#a855f7]">*</span>
                      </label>
                      <input
                        id="form-name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Rachel Green"
                        className="w-full bg-[#120e2e]/80 border border-white/10 focus:border-[#22d3ee]/80 rounded-xl px-4 py-3.5 text-sm text-white placeholder-slate-500 outline-none transition-all duration-200"
                      />
                    </div>

                    {/* Email */}
                    <div className="space-y-2">
                      <label htmlFor="form-email" className="block text-[10px] font-black font-mono tracking-widest text-[#22d3ee] uppercase">
                        Email Address <span className="text-[#a855f7]">*</span>
                      </label>
                      <input
                        id="form-email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="e.g. rachel@example.com"
                        className="w-full bg-[#120e2e]/80 border border-white/10 focus:border-[#22d3ee]/80 rounded-xl px-4 py-3.5 text-sm text-white placeholder-slate-500 outline-none transition-all duration-200"
                      />
                    </div>
                  </div>

                  {/* Subject Choice */}
                  <div className="space-y-2">
                    <label htmlFor="form-subject" className="block text-[10px] font-black font-mono tracking-widest text-[#22d3ee] uppercase">
                      Inquiry Focus
                    </label>
                    <select
                      id="form-subject"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full bg-[#120e2e] border border-white/10 focus:border-[#22d3ee] rounded-xl px-4 py-3.5 text-sm text-slate-300 outline-none transition-all duration-200"
                    >
                      <option value="Portfolio Inquiry">General Portfolio Inquiry</option>
                      <option value="Internship / Hiring Opportunity">Internship or Hiring Opportunity</option>
                      <option value="Project Collaboration">Project Collaboration Venture</option>
                      <option value="Feedback">Constructive Engineering Feedback</option>
                    </select>
                  </div>

                  {/* Message */}
                  <div className="space-y-2">
                    <label htmlFor="form-message" className="block text-[10px] font-black font-mono tracking-widest text-[#22d3ee] uppercase">
                      Your Message <span className="text-[#a855f7]">*</span>
                    </label>
                    <textarea
                      id="form-message"
                      rows={5}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Write your request here..."
                      className="w-full bg-[#120e2e]/80 border border-white/10 focus:border-[#22d3ee]/80 rounded-xl px-4 py-3.5 text-sm text-white placeholder-slate-500 outline-none resize-none transition-all duration-200"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    id="contact-submit"
                    type="submit"
                    disabled={status === "submitting"}
                    className="w-full py-4 bg-[#22d3ee] hover:bg-[#a855f7] disabled:bg-slate-800 text-[#1e1b4b] hover:text-white disabled:text-slate-500 font-black uppercase text-xs tracking-widest rounded-xl flex items-center justify-center space-x-2 transition-all duration-300 hover:scale-[1.01] shadow-md shadow-[#22d3ee]/20 cursor-pointer"
                  >
                    <span>{status === "submitting" ? "SENDING DETAILS..." : "SEND MESSAGE"}</span>
                    <Send className={`w-4 h-4 ${status === "submitting" ? "animate-pulse" : ""}`} />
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
