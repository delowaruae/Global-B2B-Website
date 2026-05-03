import Hero from '../components/home/Hero';
import FeaturedProducts from '../components/home/FeaturedProducts';
import { ShieldCheck, Truck, Headphones, ClipboardList, CheckCircle } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Hero />
      
      {/* Trust Features - Sleek style */}
      <section className="bg-white py-12 border-y border-slate-200 shadow-sm relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div className="flex items-center gap-5 group">
            <div className="bg-primary-light p-4 rounded-2xl text-primary group-hover:scale-110 transition-transform">
              <ShieldCheck size={28} />
            </div>
            <div>
              <h4 className="font-extrabold text-xs text-slate-900 uppercase tracking-widest">Verified Sources</h4>
              <p className="text-[10px] text-slate-400 font-bold mt-1">Inspected facilities only</p>
            </div>
          </div>
          <div className="flex items-center gap-5 group border-l border-slate-100 pl-4 md:border-none md:pl-0">
            <div className="bg-green-50 p-4 rounded-2xl text-green-600 group-hover:scale-110 transition-transform">
              <ClipboardList size={28} />
            </div>
            <div>
              <h4 className="font-extrabold text-xs text-slate-900 uppercase tracking-widest">Batch Testing</h4>
              <p className="text-[10px] text-slate-400 font-bold mt-1">Rigorours QA standards</p>
            </div>
          </div>
          <div className="flex items-center gap-5 group border-l border-slate-100 pl-4 lg:border-none lg:pl-0">
            <div className="bg-blue-50 p-4 rounded-2xl text-blue-600 group-hover:scale-110 transition-transform">
              <Truck size={28} />
            </div>
            <div>
              <h4 className="font-extrabold text-xs text-slate-900 uppercase tracking-widest">Secure Logistics</h4>
              <p className="text-[10px] text-slate-400 font-bold mt-1">End-to-end protection</p>
            </div>
          </div>
          <div className="flex items-center gap-5 group border-l border-slate-100 pl-4 lg:border-none lg:pl-0">
            <div className="bg-slate-900 p-4 rounded-2xl text-white group-hover:scale-110 transition-transform">
              <Headphones size={28} />
            </div>
            <div>
              <h4 className="font-extrabold text-xs text-slate-900 uppercase tracking-widest">Human Support</h4>
              <p className="text-[10px] text-slate-400 font-bold mt-1">24/7 Multi-language</p>
            </div>
          </div>
        </div>
      </section>

      <FeaturedProducts />

      {/* RFQ Section - Re-styled for Sleek Theme */}
      <section className="py-20 bg-slate-100">
        <div className="max-w-7xl mx-auto px-4">
          <div className="bg-white rounded-[2rem] shadow-2xl overflow-hidden flex flex-col md:flex-row border border-slate-200">
            <div className="md:w-5/12 p-12 bg-slate-900 text-white relative">
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary opacity-10 rounded-full -mr-32 -mt-32"></div>
              <div className="relative z-10">
                <span className="text-primary text-xs font-black uppercase tracking-widest mb-4 block">Smart Sourcing</span>
                <h2 className="text-4xl font-black mb-6 leading-[1.1] tracking-tighter">ONE REQUEST, <br /><span className="text-blue-400">EXPERT QUOTES</span></h2>
                <p className="text-slate-400 mb-10 text-lg font-medium leading-relaxed italic opacity-80">"The fastest way to connect with the right manufacturer for your custom specifications."</p>
                <div className="space-y-6">
                  <div className="flex items-center gap-3">
                    <CheckCircle size={20} className="text-green-500" />
                    <span className="text-xs font-bold text-slate-300 uppercase tracking-wide">Verified Factory Audits</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle size={20} className="text-green-500" />
                    <span className="text-xs font-bold text-slate-300 uppercase tracking-wide">Secure Settlement</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle size={20} className="text-green-500" />
                    <span className="text-xs font-bold text-slate-300 uppercase tracking-wide">3.5hr Avg. Response</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="md:w-7/12 p-12 bg-white">
              <div className="max-w-md mx-auto">
                <h3 className="font-black text-2xl text-slate-900 mb-2 uppercase tracking-tighter">Post Your Requirement</h3>
                <p className="text-slate-400 text-sm font-medium mb-8">Receive professional quotations within 24 hours.</p>
                
                <form className="space-y-6">
                  <div className="space-y-1">
                    <label className="block text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Product Specifics</label>
                    <input type="text" placeholder="e.g. Recycled Polyester Hoodies" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-5 py-3.5 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-primary focus:bg-white transition-all shadow-inner" />
                  </div>
                  
                  <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-1">
                      <label className="block text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Quantity</label>
                      <input type="number" placeholder="500" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-5 py-3.5 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-primary focus:bg-white transition-all shadow-inner" />
                    </div>
                    <div className="space-y-1">
                      <label className="block text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Unit</label>
                      <select className="w-full bg-slate-50 border border-slate-200 rounded-xl px-5 py-3.5 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-primary focus:bg-white transition-all appearance-none cursor-pointer">
                        <option>Pieces</option>
                        <option>Sets</option>
                        <option>Units</option>
                      </select>
                    </div>
                  </div>
                  
                  <button className="w-full bg-primary text-white py-4 rounded-xl font-black text-sm uppercase tracking-[0.2em] hover:bg-blue-600 hover:scale-[1.01] transition-all shadow-xl shadow-primary/30 mt-4">
                    Submit RFQ Now
                  </button>
                  <p className="text-center text-[9px] text-slate-400 font-bold mt-4 uppercase">Secure &rsaquo; Verified &rsaquo; Direct</p>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
