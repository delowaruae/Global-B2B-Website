import { ChevronRight } from 'lucide-react';
import { categories } from '../../data/mock';
import { Link } from 'react-router-dom';

export default function Hero() {
  return (
    <section className="bg-slate-100 py-6">
      <div className="max-w-7xl mx-auto px-4 flex gap-6">
        {/* Side Nav - Sleek style */}
        <aside class="hidden lg:flex w-72 bg-white border border-slate-200 rounded-xl p-4 shadow-sm flex-col">
          <h3 class="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4 px-3 italic">Industry Segments</h3>
          <nav class="space-y-1">
            {categories.map((cat, idx) => (
              <Link 
                key={cat.id} 
                to={`/search?cat=${cat.id}`}
                className={`flex items-center gap-3 px-3 py-2.5 text-sm rounded-lg transition-all font-medium ${idx === 0 ? 'bg-primary-light text-primary font-bold' : 'text-slate-600 hover:bg-slate-50'}`}
              >
                {idx === 0 && <span class="w-1 h-4 bg-primary rounded-full"></span>}
                {cat.name}
              </Link>
            ))}
            <Link to="/categories" className="flex items-center gap-2 px-3 py-3 text-xs font-black text-primary hover:underline border-t border-slate-100 mt-2 uppercase tracking-tight">
              All 12+ Categories <ChevronRight size={14} />
            </Link>
          </nav>
          
          <div class="mt-auto pt-4 border-t border-slate-100">
            <div class="bg-slate-900 rounded-xl p-4 text-white text-xs">
              <p class="font-extrabold mb-1 tracking-tight">Trade Shows 2024</p>
              <p class="opacity-70 mb-3 text-[10px]">Hong Kong SAR | April 11-14</p>
              <button class="w-full bg-primary py-2 rounded-lg font-bold hover:bg-blue-600 transition-colors">See Live Updates</button>
            </div>
          </div>
        </aside>

        {/* Main Banner + RFQ - Sleek style */}
        <div className="flex-grow space-y-6">
          <div className="relative h-[480px] rounded-2xl bg-primary-dark overflow-hidden shadow-xl flex items-center px-12 group">
            <div className="z-10 max-w-xl">
              <span className="bg-accent text-white px-3 py-1 text-[10px] font-black rounded-lg uppercase mb-4 inline-block tracking-widest shadow-lg shadow-accent/20">
                Verified Manufacturers Only
              </span>
              <h1 className="text-4xl md:text-5xl font-black text-white leading-tight mb-4">
                GLOBAL SOURCING <br />
                <span className="text-blue-300">DIRECT FROM ASIA</span>
              </h1>
              <p className="text-blue-100 text-lg opacity-80 mb-8 max-w-md font-medium leading-relaxed">
                Connect with 5,000+ verified factories. Launch your next product line with confidence.
              </p>
              <div className="flex gap-4">
                <button className="bg-white text-primary-dark px-8 py-3.5 rounded-xl font-black text-sm shadow-xl hover:translate-y-[-2px] transition-all">
                  Explore Exhibits
                </button>
              </div>
            </div>
            
            <div className="absolute right-0 top-0 bottom-0 w-1/2 opacity-30 pointer-events-none">
              <div className="w-full h-full bg-gradient-to-l from-blue-400 to-transparent"></div>
              <img 
                src="https://picsum.photos/seed/tech-blue/800/800" 
                className="w-full h-full object-cover mix-blend-overlay grayscale group-hover:scale-105 transition-transform duration-[2000ms]"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white border border-slate-200 rounded-2xl p-5 flex flex-col justify-between hover:border-primary transition-colors cursor-pointer group shadow-sm">
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="font-extrabold text-slate-800 uppercase text-xs tracking-widest">Inquiry Central</h4>
                  <p className="text-[10px] text-slate-400 font-bold mt-1">Quotes within 24 hours</p>
                </div>
                <div className="bg-slate-50 p-2 rounded-lg text-slate-400 group-hover:text-primary transition-colors">
                  <ChevronRight size={16} />
                </div>
              </div>
              <div className="mt-4 pt-4 border-t border-slate-50 flex items-center justify-between">
                <span className="text-[10px] font-black text-slate-900">SUBMIT RFQ</span>
                <span className="flex items-center gap-1 text-[9px] text-green-600 font-bold uppercase tracking-tighter">
                  <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span> Active Now
                </span>
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl p-5 flex flex-col justify-between hover:border-primary transition-colors cursor-pointer group shadow-sm">
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="font-extrabold text-slate-800 uppercase text-xs tracking-widest">New Exhibits</h4>
                  <p className="text-[10px] text-slate-400 font-bold mt-1">2024 Product Launches</p>
                </div>
                <div className="bg-slate-50 p-2 rounded-lg text-slate-400 group-hover:text-primary transition-colors">
                  <ChevronRight size={16} />
                </div>
              </div>
              <div className="mt-4 pt-4 border-t border-slate-50">
                <div className="flex -space-x-2">
                  {[1,2,3].map(i => <div key={i} className="w-6 h-6 rounded-full bg-slate-200 border-2 border-white overflow-hidden"><img src={`https://picsum.photos/seed/ex-${i}/50/50`} /></div>)}
                  <span className="text-[9px] text-slate-400 font-bold ml-4 mt-1.5">+ 829 More</span>
                </div>
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl p-5 flex flex-col justify-between hover:border-primary transition-colors cursor-pointer group shadow-sm">
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="font-extrabold text-slate-800 uppercase text-xs tracking-widest">Expert Guides</h4>
                  <p className="text-[10px] text-slate-400 font-bold mt-1">Import/Export Manuals</p>
                </div>
                <div className="bg-slate-50 p-2 rounded-lg text-slate-400 group-hover:text-primary transition-colors">
                  <ChevronRight size={16} />
                </div>
              </div>
              <div className="mt-4 pt-4 border-t border-slate-50">
                <span className="text-[10px] font-bold text-primary">LEARN SOURCING &rsaquo;</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
