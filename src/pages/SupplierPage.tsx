import { useParams } from 'react-router-dom';
import { suppliers, products } from '../data/mock';
import { MapPin, ShieldCheck, Mail, Star, ExternalLink, Award, Globe, Users, CheckCircle2, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function SupplierPage() {
  const { id } = useParams();
  const supplier = suppliers.find(s => s.id === id);
  const supplierProducts = products.filter(p => p.supplierId === id);

  if (!supplier) {
    return <div className="p-40 text-center font-black text-slate-300 uppercase tracking-widest bg-white">Supplier profile restricted or unavailable.</div>;
  }

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Dynamic Banner - Sleek style */}
      <div className="h-[400px] relative overflow-hidden bg-slate-900 flex items-end">
        <img 
          src={`https://picsum.photos/seed/${supplier.id}-banner/1920/600`} 
          className="absolute inset-0 w-full h-full object-cover opacity-30 transform hover:scale-105 transition-transform duration-[10s]"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-80" />
        
        <div className="max-w-7xl mx-auto w-full px-4 pb-20 relative z-10 flex flex-col md:flex-row items-end gap-10">
          <div className="w-32 h-32 md:w-44 md:h-44 bg-white rounded-[2rem] p-6 shadow-2xl shadow-black/50 border border-white/20 flex items-center justify-center -mb-2">
            <img src={supplier.logo} alt={supplier.name} className="w-full h-full object-contain" referrerPolicy="no-referrer" />
          </div>
          <div className="flex-grow space-y-4">
            <div className="flex items-center gap-4">
              <span className="bg-primary text-white text-[10px] font-black px-4 py-1.5 rounded-full uppercase tracking-widest shadow-lg shadow-primary/30">Verified Partner</span>
              <div className="flex gap-1 text-yellow-500">
                {[1, 2, 3, 4, 5].map(i => <Star key={i} size={14} fill="currentColor" />)}
              </div>
            </div>
            <h1 className="text-4xl md:text-6xl font-black text-white tracking-tighter leading-none">{supplier.name}</h1>
            <div className="flex flex-wrap items-center gap-8 text-[11px] text-slate-300 font-black uppercase tracking-[0.2em]">
              <div className="flex items-center gap-2"><MapPin size={16} className="text-primary" /> {supplier.country}</div>
              <div className="flex items-center gap-2"><Globe size={16} className="text-primary" /> Verified Origin</div>
              <div className="flex items-center gap-2"><Users size={16} className="text-primary" /> 500-1000 Staff</div>
            </div>
          </div>
          <div className="flex gap-4 mb-4">
             <button className="bg-primary text-white px-10 py-4 rounded-xl font-black text-xs uppercase tracking-widest hover:bg-primary-dark transition-all shadow-xl shadow-primary/20 flex items-center gap-2">
               <Mail size={16} /> Send Inquiry
             </button>
             <button className="bg-white/10 hover:bg-white/20 text-white px-10 py-4 rounded-xl font-black text-xs uppercase tracking-widest transition-all backdrop-blur-md">Save Factory</button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-16 grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Profile Details */}
        <div className="lg:col-span-2 space-y-12">
          {/* Overview Card */}
          <div className="bg-white rounded-[2.5rem] border border-slate-200 p-12 shadow-xl shadow-slate-200/40 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8">
              <ShieldCheck size={40} className="text-primary opacity-5" />
            </div>
            <h2 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mb-8">Corporate Overview</h2>
            <p className="text-xl text-slate-700 font-medium leading-relaxed mb-10 italic">
               "{supplier.description}"
            </p>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-8 pt-10 border-t border-slate-50">
               <div className="space-y-1">
                 <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Industry Tenure</span>
                 <p className="text-lg font-black text-slate-900 tracking-tight">12 Years</p>
               </div>
               <div className="space-y-1">
                 <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Response Index</span>
                 <p className="text-lg font-black text-green-600 tracking-tight">{supplier.responseRate || 'High'}</p>
               </div>
               <div className="space-y-1">
                 <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Client Count</span>
                 <p className="text-lg font-black text-slate-900 tracking-tight">1.5k+ Global</p>
               </div>
            </div>
          </div>

          {/* Capabilities Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-10 rounded-[2.5rem] border border-slate-200 shadow-xl shadow-slate-200/30">
               <div className="bg-slate-50 w-14 h-14 rounded-2xl flex items-center justify-center text-primary mb-6">
                 <Award size={28} />
               </div>
               <h3 className="font-black text-sm uppercase tracking-widest mb-4">Quality Assurance</h3>
               <p className="text-xs text-slate-500 font-medium leading-relaxed">
                 Rigorous multi-stage inspections powered by AQL standards. ISO 9001:2015 certified production lines.
               </p>
            </div>
            <div className="bg-white p-10 rounded-[2.5rem] border border-slate-200 shadow-xl shadow-slate-200/30">
               <div className="bg-slate-50 w-14 h-14 rounded-2xl flex items-center justify-center text-primary mb-6">
                 <Globe size={28} />
               </div>
               <h3 className="font-black text-sm uppercase tracking-widest mb-4">Global Logistics</h3>
               <p className="text-xs text-slate-500 font-medium leading-relaxed">
                 Priority shipping lanes to major trade hubs. Comprehensive customs clearance facilitation and container tracking.
               </p>
            </div>
          </div>

          {/* Product Showcase */}
          <div className="space-y-10 pt-8">
            <div className="flex justify-between items-end">
               <div>
                  <h2 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mb-4">Export Inventory</h2>
                  <h3 className="text-3xl font-black text-slate-900 tracking-tight">Recent Production Batches</h3>
               </div>
               <Link to="/search" className="text-[10px] font-black text-primary hover:text-primary-dark uppercase tracking-widest mb-2 flex items-center gap-2">View Catalog <ChevronRight size={14} /></Link>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {supplierProducts.map(product => (
                <Link 
                  key={product.id} 
                  to={`/product/${product.id}`}
                  className="group flex gap-6 bg-white p-6 rounded-[2rem] border border-slate-200 hover:shadow-2xl transition-all duration-500"
                >
                  <div className="w-28 h-28 flex-shrink-0 bg-slate-50 rounded-2xl p-4 overflow-hidden border border-slate-100">
                    <img src={product.image} alt={product.title} className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500" referrerPolicy="no-referrer" />
                  </div>
                  <div className="flex-grow py-2 space-y-3">
                    <h4 className="font-bold text-slate-800 line-clamp-2 leading-snug group-hover:text-primary transition-colors">{product.title}</h4>
                    <div className="flex items-baseline gap-2">
                       <span className="text-lg font-black text-slate-900">{product.price.split(' - ')[0]}</span>
                       <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">/ unit</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar Interactions */}
        <div className="space-y-10">
          <div className="bg-slate-900 text-white rounded-[2.5rem] p-10 shadow-2xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary opacity-10 -mr-16 -mt-16 rounded-full group-hover:scale-150 transition-transform duration-700" />
            <h3 className="text-xs font-black uppercase tracking-[0.3em] text-primary mb-10">Instant Connection</h3>
            
            <form className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest opacity-60">Full Inquiry Subject</label>
                <input type="text" placeholder="e.g. Bulk SKU Requisition" className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:bg-white/10" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest opacity-60">Message to Factory</label>
                <textarea placeholder="Describe your quantity and lead time requirements..." rows={5} className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:bg-white/10" />
              </div>
              <button type="submit" className="w-full bg-primary py-5 rounded-2xl font-black text-xs uppercase tracking-[0.2em] shadow-xl shadow-primary/20 hover:scale-[1.02] active:scale-95 transition-all">
                Send Direct Message
              </button>
            </form>

            <div className="mt-10 pt-8 border-t border-white/5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                 <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                 <span className="text-[10px] font-black uppercase tracking-widest opacity-60">Online Now</span>
              </div>
              <ExternalLink size={16} className="opacity-40" />
            </div>
          </div>

          {/* Certifications Block */}
          <div className="bg-white border border-slate-200 rounded-[2.5rem] p-10 shadow-xl shadow-slate-200/40">
             <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mb-8">Verified Certs</h3>
             <div className="space-y-6">
                {[
                  { name: 'ISO-9001 Quality', id: 'CERT-A42' },
                  { name: 'SGS Factory Audit', id: 'SGS-8812' },
                  { name: 'BSCI Social Compliance', id: 'BSCI-091' }
                ].map((cert, k) => (
                  <div key={k} className="flex items-center gap-4 group">
                    <div className="bg-slate-100 p-2 rounded-lg text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                       <CheckCircle2 size={16} />
                    </div>
                    <div>
                      <p className="text-xs font-black text-slate-800">{cert.name}</p>
                      <p className="text-[9px] font-bold text-slate-400">{cert.id}</p>
                    </div>
                  </div>
                ))}
             </div>
             <button className="w-full mt-10 text-[10px] font-black text-primary hover:text-primary-dark uppercase tracking-widest border-t border-slate-50 pt-6">Download Full Portfolio</button>
          </div>
        </div>
      </div>
    </div>
  );
}
