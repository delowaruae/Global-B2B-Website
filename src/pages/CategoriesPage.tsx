import { categories } from '../data/mock';
import { Link } from 'react-router-dom';
import { ChevronRight, LayoutGrid, Package, Cpu, Car, Shirt, Home, Briefcase, Zap } from 'lucide-react';

const categoryIcons: { [key: string]: any } = {
  'electronics': Cpu,
  'industrial': Zap,
  'automotive': Car,
  'apparel': Shirt,
  'home-garden': Home,
  'office': Briefcase,
};

export default function CategoriesPage() {
  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Search/Filter Header - Sleek style */}
      <div className="bg-slate-900 border-b border-slate-800 pt-20 pb-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
           <h1 className="text-4xl md:text-5xl font-black text-white tracking-tighter mb-6">Global Industry Catalog</h1>
           <p className="text-slate-400 font-medium max-w-2xl mx-auto leading-relaxed">
             Browse over 50,000 verified manufacturing nodes filtered by strictly vetted quality certifications and production capacity.
           </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {categories.map((category) => {
            const IconComponent = categoryIcons[category.id] || LayoutGrid;
            return (
              <Link 
                key={category.id} 
                to={`/search?cat=${category.id}`}
                className="group bg-white rounded-[2.5rem] border border-slate-200 p-10 hover:shadow-2xl hover:border-primary/20 transition-all duration-500 overflow-hidden relative"
              >
                <div className="absolute top-0 right-0 p-10 opacity-5 group-hover:scale-125 group-hover:opacity-10 transition-all">
                   <IconComponent size={120} />
                </div>

                <div className="relative z-10 space-y-6">
                  <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all shadow-inner">
                    <IconComponent size={32} />
                  </div>
                  
                  <div>
                    <h2 className="text-2xl font-black text-slate-900 tracking-tight group-hover:text-primary transition-colors">{category.name}</h2>
                    <p className="text-sm text-slate-500 font-medium mt-2">1,200+ Active Suppliers</p>
                  </div>

                  <div className="pt-6 border-t border-slate-50 flex items-center justify-between">
                    <div className="flex gap-1.5 grayscale group-hover:grayscale-0 transition-all">
                       <Package size={16} className="text-primary" />
                       <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-0.5">Top Sellers Available</span>
                    </div>
                    <ChevronRight size={18} className="text-slate-300 group-hover:text-primary group-hover:translate-x-1 transition-all" />
                  </div>
                </div>

                {/* Sub-tags / Quick Links */}
                <div className="mt-8 flex flex-wrap gap-2 relative z-10">
                  {category.subcategories?.map(tag => (
                    <span key={tag} className="text-[9px] font-black uppercase tracking-widest bg-slate-50 text-slate-400 px-3 py-1.5 rounded-lg border border-slate-100 group-hover:bg-primary-light group-hover:text-primary group-hover:border-primary/10 transition-colors">
                      {tag}
                    </span>
                  ))}
                </div>
              </Link>
            );
          })}
        </div>

        {/* Global Sourcing Statistics */}
        <div className="mt-20 bg-primary-dark rounded-[3rem] p-12 md:p-20 text-white relative overflow-hidden shadow-2xl">
           <Zap size={200} className="absolute -bottom-20 -right-20 opacity-10 rotate-12" />
           <div className="max-w-3xl relative z-10">
              <h3 className="text-4xl font-black tracking-tighter mb-8 leading-[1.1]">Direct-to-Factory Procurement at Infinite Scale</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-12 pt-10 border-t border-white/10">
                <div>
                   <p className="text-4xl font-black mb-2">99.8%</p>
                   <p className="text-[10px] uppercase font-black tracking-[0.2em] opacity-60">Verification Index</p>
                </div>
                <div>
                   <p className="text-4xl font-black mb-2">24h</p>
                   <p className="text-[10px] uppercase font-black tracking-[0.2em] opacity-60">Max RFQ Response</p>
                </div>
                <div>
                   <p className="text-4xl font-black mb-2">$12B</p>
                   <p className="text-[10px] uppercase font-black tracking-[0.2em] opacity-60">Annual Trade Flow</p>
                </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
