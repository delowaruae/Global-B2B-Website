import React, { useState } from 'react';
import { Mail, CheckCircle2, Send, ShieldCheck, FileText, Globe } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function InquiryPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="bg-slate-50 min-h-screen py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <AnimatePresence mode="wait">
            {!submitted ? (
              <motion.div 
                key="form"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-white rounded-[3rem] border border-slate-200 overflow-hidden shadow-2xl flex flex-col md:flex-row"
              >
                {/* Left Panel: Information */}
                <div className="md:w-2/5 bg-slate-900 text-white p-12 lg:p-16 relative overflow-hidden">
                   <div className="absolute top-0 right-0 w-64 h-64 bg-primary opacity-10 -mr-32 -mt-32 rounded-full" />
                   <div className="relative z-10 space-y-12">
                      <div className="space-y-4">
                        <h2 className="text-[10px] font-black uppercase tracking-[0.3em] text-blue-400">Trade Intelligence</h2>
                        <h1 className="text-4xl font-black tracking-tighter leading-tight">Request For Quotation (RFQ)</h1>
                        <p className="text-slate-400 text-sm font-medium leading-relaxed">
                          Submit your detailed schematics to our global database of 50k+ verified manufacturing nodes.
                        </p>
                      </div>

                      <div className="space-y-8">
                        <div className="flex gap-4 items-start">
                           <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center text-primary flex-shrink-0">
                             <ShieldCheck size={20} />
                           </div>
                           <div>
                              <p className="text-xs font-black uppercase tracking-widest text-white mb-1">Vetted Nodes</p>
                              <p className="text-[11px] text-slate-400 leading-relaxed font-medium">Factories are 100% verified for ISO compliance and export license validity.</p>
                           </div>
                        </div>
                        <div className="flex gap-4 items-start">
                           <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center text-primary flex-shrink-0">
                             <Globe size={20} />
                           </div>
                           <div>
                              <p className="text-xs font-black uppercase tracking-widest text-white mb-1">Logistics Support</p>
                              <p className="text-[11px] text-slate-400 leading-relaxed font-medium">Optional brokering for customs clearance and container consolidation.</p>
                           </div>
                        </div>
                      </div>

                      <div className="pt-12 mt-12 border-t border-white/5">
                        <p className="text-[10px] font-black uppercase tracking-widest opacity-40 mb-4">Market Statistics</p>
                        <div className="flex justify-between">
                           <div>
                              <p className="text-2xl font-black">2.4h</p>
                              <p className="text-[9px] font-black uppercase opacity-60">Avg. Response</p>
                           </div>
                           <div>
                              <p className="text-2xl font-black">98%</p>
                              <p className="text-[9px] font-black uppercase opacity-60">Success Rate</p>
                           </div>
                        </div>
                      </div>
                   </div>
                </div>

                {/* Right Panel: Form */}
                <div className="flex-grow p-12 lg:p-16">
                  <form onSubmit={handleSubmit} className="space-y-10">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                      <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Full Name</label>
                        <input required type="text" placeholder="e.g. Alexander Pierce" className="w-full bg-slate-50 border-b-2 border-slate-100 px-0 py-3 text-sm focus:outline-none focus:border-primary transition-all font-bold text-slate-900" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Corporate Email</label>
                        <input required type="email" placeholder="alex@company.com" className="w-full bg-slate-50 border-b-2 border-slate-100 px-0 py-3 text-sm focus:outline-none focus:border-primary transition-all font-bold text-slate-900" />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Inquiry Subject / Product Class</label>
                      <input required type="text" placeholder="Custom Electronics Housing Assembly" className="w-full bg-slate-50 border-b-2 border-slate-100 px-0 py-3 text-sm focus:outline-none focus:border-primary transition-all font-bold text-slate-900" />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                      <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Target Quantity</label>
                        <input required type="number" placeholder="5,000" className="w-full bg-slate-50 border-b-2 border-slate-100 px-0 py-3 text-sm focus:outline-none focus:border-primary transition-all font-bold text-slate-900" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Lead Time Requirements</label>
                        <select className="w-full bg-slate-50 border-b-2 border-slate-100 px-0 py-3 text-sm focus:outline-none focus:border-primary transition-all font-bold text-slate-900">
                           <option>Standard (30-45 Days)</option>
                           <option>Express (15-20 Days)</option>
                           <option>Urgent Production (Less than 10 Days)</option>
                        </select>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Project Specifics & Schematics</label>
                      <textarea required rows={6} placeholder="Describe material specifications, certifications (ISO, CE), and packaging requirements..." className="w-full bg-slate-50 border-b-2 border-slate-100 px-0 py-3 text-sm focus:outline-none focus:border-primary transition-all font-bold text-slate-900 resize-none leading-relaxed" />
                    </div>

                    <div className="pt-6">
                      <button type="submit" className="w-full bg-primary text-white py-6 rounded-2xl font-black text-xs uppercase tracking-[0.2em] shadow-2xl shadow-primary/30 hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-3">
                         <Send size={18} /> Broadcast RFQ
                      </button>
                      <p className="text-[9px] text-center text-slate-400 mt-6 font-bold uppercase tracking-widest">By broadcasting, you agree to our Market Access Protocols.</p>
                    </div>
                  </form>
                </div>
              </motion.div>
            ) : (
              <motion.div 
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white rounded-[4rem] border border-slate-200 p-20 text-center shadow-2xl relative overflow-hidden flex flex-col items-center"
              >
                <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-primary to-blue-400" />
                <div className="w-32 h-32 bg-primary-light rounded-full flex items-center justify-center text-primary mb-10 shadow-inner">
                  <CheckCircle2 size={64} strokeWidth={3} />
                </div>
                <h2 className="text-4xl font-black text-slate-900 tracking-tighter mb-4">Transmission Successful</h2>
                <p className="text-slate-400 font-medium max-w-sm mx-auto leading-relaxed text-lg mb-12">
                  Your RFQ has been indexed and broadcasted to our top-tier manufacturing nodes. Expect proposals within <span className="text-primary font-black">2-4 business hours</span>.
                </p>
                <div className="grid grid-cols-2 gap-6 w-full max-w-md">
                   <button onClick={() => setSubmitted(false)} className="bg-slate-50 text-slate-400 py-4 rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-slate-100 transition-all">New Broadcast</button>
                   <button className="bg-slate-900 text-white py-4 rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-slate-800 transition-all flex items-center justify-center gap-2">
                     <FileText size={14} /> View Tickets
                   </button>
                </div>
                <div className="mt-16 flex items-center justify-center gap-8 text-[10px] font-black text-slate-300 uppercase tracking-widest">
                   <div className="flex items-center gap-2"><Send size={14} /> ID: 998-RFQ</div>
                   <div className="flex items-center gap-2"><ShieldCheck size={14} /> Secured Channel</div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
