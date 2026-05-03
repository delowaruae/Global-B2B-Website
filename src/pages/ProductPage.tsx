import { useParams, Link } from 'react-router-dom';
import { products, suppliers } from '../data/mock';
import { Star, ShieldCheck, Mail, ChevronRight, Share2, Heart, Info, Box } from 'lucide-react';
import { useState } from 'react';

export default function ProductPage() {
  const { id } = useParams();
  const product = products.find(p => p.id === id);
  const supplier = suppliers.find(s => s.id === product?.supplierId);
  const [quantity, setQuantity] = useState(100);

  if (!product || !supplier) {
    return <div className="p-24 text-center font-black text-slate-300 uppercase tracking-widest bg-white">Resource not found.</div>;
  }

  return (
    <div className="bg-slate-50 min-h-screen pb-24">
      {/* Breadcrumbs - Refined */}
      <div className="max-w-7xl mx-auto px-4 py-6 flex items-center gap-3 text-[10px] text-slate-400 font-black uppercase tracking-widest">
        <Link to="/" className="hover:text-primary transition-colors">Home</Link>
        <ChevronRight size={10} className="text-slate-300" />
        <Link to={`/categories`} className="hover:text-primary transition-colors capitalize">Industries</Link>
        <ChevronRight size={10} className="text-slate-300" />
        <Link to={`/search?cat=${product.categoryId}`} className="hover:text-primary transition-colors capitalize">{product.categoryId.replace('-', ' ')}</Link>
        <ChevronRight size={10} className="text-slate-300" />
        <span className="text-slate-900 line-clamp-1 opacity-50">{product.title}</span>
      </div>

      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Main Content Area */}
        <div className="lg:col-span-2 space-y-10">
          <div className="bg-white p-10 md:p-12 rounded-[2.5rem] border border-slate-200 shadow-xl shadow-slate-200/50 flex flex-col md:flex-row gap-16">
            {/* Visuals - Sleek style */}
            <div className="md:w-1/2 space-y-6">
              <div className="aspect-square rounded-[2rem] bg-slate-50 border border-slate-100 overflow-hidden shadow-inner flex items-center justify-center p-8 group">
                <img 
                  src={product.image} 
                  alt={product.title} 
                  className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-700" 
                  referrerPolicy="no-referrer" 
                />
              </div>
              <div className="grid grid-cols-4 gap-4">
                {[1, 2, 3, 4].map(i => (
                  <div key={i} className="aspect-square rounded-2xl border-2 border-slate-50 bg-slate-50 overflow-hidden cursor-pointer hover:border-primary hover:shadow-lg transition-all">
                    <img src={`https://picsum.photos/seed/product-detail-${i}/300/300`} className="w-full h-full object-cover opacity-60 hover:opacity-100 transition-opacity" referrerPolicy="no-referrer" />
                  </div>
                ))}
              </div>
            </div>

            {/* Config Area */}
            <div className="md:w-1/2 space-y-8">
              <div className="flex items-center gap-3">
                <span className="bg-primary-dark text-white text-[10px] font-black px-3 py-1 rounded-full shadow-lg shadow-primary/20 flex items-center gap-1.5 uppercase tracking-widest">
                  <ShieldCheck size={12} /> Elite Supplier
                </span>
                <div className="flex items-center gap-1 text-yellow-500 ml-auto bg-slate-50 px-3 py-1 rounded-full">
                  <Star size={14} fill="currentColor" />
                  <span className="text-xs font-black text-slate-900">{product.ratingAverage}</span>
                </div>
              </div>

              <h1 className="text-3xl font-black text-slate-900 leading-[1.1] tracking-tighter">
                {product.title}
              </h1>

              <div className="bg-slate-50/50 rounded-3xl p-8 space-y-3 border border-slate-100 shadow-sm">
                <div className="flex items-baseline gap-4">
                  <span className="text-5xl font-black text-primary-dark tracking-tighter">{product.price.split(' - ')[0]}</span>
                  <span className="text-[10px] text-slate-400 font-extrabold uppercase tracking-[0.2em]">/ Unit Price</span>
                </div>
                <div className="flex justify-between items-center pt-4 border-t border-slate-100">
                   <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest">Batch Minimum: <span className="text-slate-900 ml-2">{product.minOrder}</span></p>
                   <span className="text-[10px] bg-green-100 text-green-600 px-2 py-0.5 rounded font-black uppercase">In Stock</span>
                </div>
              </div>

              <div className="space-y-6">
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Order Volume</label>
                    <span className="text-[10px] font-bold text-primary">BULK DISCOUNTS AVAILABLE</span>
                  </div>
                  <div className="flex items-center bg-slate-50 rounded-2xl p-1.5 border border-slate-200">
                    <button onClick={() => setQuantity(q => Math.max(10, q - 10))} className="w-12 h-12 flex items-center justify-center bg-white rounded-xl shadow-sm text-slate-400 hover:text-primary hover:shadow-md transition-all font-black text-xl">-</button>
                    <input type="number" value={quantity} onChange={(e) => setQuantity(parseInt(e.target.value) || 0)} className="flex-1 bg-transparent text-center font-black text-slate-900 focus:outline-none" />
                    <button onClick={() => setQuantity(q => q + 10)} className="w-12 h-12 flex items-center justify-center bg-white rounded-xl shadow-sm text-slate-400 hover:text-primary hover:shadow-md transition-all font-black text-xl">+</button>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 pt-4">
                  <button className="flex-grow bg-primary text-white py-5 rounded-2xl font-black text-xs uppercase tracking-[0.2em] hover:bg-primary-dark hover:scale-[1.02] transition-all shadow-2xl shadow-primary/30 flex items-center justify-center gap-3">
                    <Mail size={18} /> Send Inquiry
                  </button>
                  <button className="flex-grow border-2 border-slate-100 text-slate-900 py-5 rounded-2xl font-black text-xs uppercase tracking-[0.2em] hover:bg-slate-50 hover:border-slate-200 transition-all flex items-center justify-center gap-3">
                    <Box size={18} /> Fast Sample
                  </button>
                </div>

                <div className="flex items-center justify-center gap-12 pt-6 border-t border-slate-50">
                  <button className="flex items-center gap-2 text-[10px] font-black text-slate-400 hover:text-primary uppercase tracking-widest transition-all group">
                    <Heart size={16} className="group-hover:fill-primary" /> Save Product
                  </button>
                  <button className="flex items-center gap-2 text-[10px] font-black text-slate-400 hover:text-primary uppercase tracking-widest transition-all">
                    <Share2 size={16} /> Export Specs
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Feature Specs - Sleek style */}
          <div className="bg-white rounded-[2.5rem] border border-slate-200 overflow-hidden shadow-xl shadow-slate-200/40">
            <div className="flex bg-slate-50/50">
              <button className="px-12 py-6 text-xs font-black text-primary border-b-4 border-primary uppercase tracking-[0.2em] bg-white">Full Schematics</button>
              <button className="px-12 py-6 text-xs font-black text-slate-400 hover:text-slate-900 uppercase tracking-[0.2em] transition-colors border-b-4 border-transparent">Client Reviews (1.4k)</button>
              <button className="px-12 py-6 text-xs font-black text-slate-400 hover:text-slate-900 uppercase tracking-[0.2em] transition-colors border-b-4 border-transparent">Factory Audit</button>
            </div>
            <div className="p-12">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-20 gap-y-8">
                {product.features.map((feature, i) => (
                  <div key={i} className="flex items-center justify-between group">
                    <span className="text-[10px] text-slate-400 uppercase font-black tracking-widest group-hover:text-primary transition-colors">Parameter {i + 1}</span>
                    <span className="text-sm text-slate-900 font-bold bg-slate-50 px-4 py-2 rounded-xl border border-slate-100">{feature}</span>
                  </div>
                ))}
                <div className="flex items-center justify-between group">
                  <span className="text-[10px] text-slate-400 uppercase font-black tracking-widest group-hover:text-primary transition-colors">Lead Time</span>
                  <span className="text-sm text-slate-900 font-bold bg-slate-50 px-4 py-2 rounded-xl border border-slate-100">12 - 15 Days</span>
                </div>
                <div className="flex items-center justify-between group">
                  <span className="text-[10px] text-slate-400 uppercase font-black tracking-widest group-hover:text-primary transition-colors">Port of Entry</span>
                  <span className="text-sm text-slate-900 font-bold bg-slate-50 px-4 py-2 rounded-xl border border-slate-100">Guangzhou / Ningbo</span>
                </div>
              </div>
              
              <div className="mt-16 bg-primary-dark rounded-[2rem] p-10 text-white relative overflow-hidden">
                <Box size={140} className="absolute -bottom-10 -right-10 opacity-10 rotate-12" />
                <div className="max-w-lg">
                  <h4 className="text-2xl font-black mb-4 uppercase tracking-tighter">Manufacturing Capacity</h4>
                  <p className="text-sm opacity-70 leading-relaxed font-medium mb-8">
                    This supplier produces 500k+ units annually across three ISO-9001 certified sites. Custom tooling and OEM branding are available upon verified request.
                  </p>
                  <Link to={`/supplier/${supplier.id}`} className="inline-block bg-white text-primary-dark px-10 py-4 rounded-xl font-black text-xs uppercase tracking-widest hover:bg-blue-50 transition-all">
                    Download Factory Report
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar - Supplier Column */}
        <div className="space-y-10">
          <div className="bg-white rounded-[2rem] border border-slate-200 overflow-hidden shadow-2xl shadow-slate-200/50">
            <div className="bg-slate-900 text-white p-8 relative">
               <div className="absolute top-0 right-0 w-24 h-24 bg-white opacity-5 -mr-12 -mt-12 rounded-full" />
               <h3 className="font-black text-[10px] uppercase tracking-[0.2em] relative z-10 opacity-60">Verified Portfolio</h3>
            </div>
            <div className="p-8">
              <div className="flex items-center gap-6 mb-10">
                <div className="w-20 h-20 bg-slate-50 rounded-2xl p-3 border border-slate-100 flex-shrink-0 group-hover:scale-105 transition-transform">
                  <img src={supplier.logo} alt={supplier.name} className="w-full h-full object-contain" referrerPolicy="no-referrer" />
                </div>
                <div>
                  <h4 className="font-black text-slate-900 leading-[1.2] text-sm hover:text-primary cursor-pointer transition-colors">
                    {supplier.name}
                  </h4>
                  <div className="flex items-center gap-3 mt-2">
                    <span className="text-[9px] bg-primary-light text-primary font-black px-2 py-1 rounded-full uppercase">12Y Tenure</span>
                    <ShieldCheck size={16} className="text-primary" />
                  </div>
                </div>
              </div>

              <div className="space-y-5 mb-10">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-400 font-extrabold uppercase tracking-widest text-[9px]">Business Class</span>
                  <span className="text-slate-900 font-black tracking-tight">Direct Manufacturer</span>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-400 font-extrabold uppercase tracking-widest text-[9px]">Response Index</span>
                  <span className="text-green-600 font-black tracking-tight">Fast ({supplier.responseRate})</span>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-400 font-extrabold uppercase tracking-widest text-[9px]">Territory</span>
                  <span className="text-slate-900 font-black tracking-tight">{supplier.country}</span>
                </div>
              </div>

              <div className="space-y-4">
                <Link to={`/supplier/${supplier.id}`} className="block w-full bg-slate-900 text-white text-center py-4 rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-slate-800 transition shadow-xl">
                  Analyze Profile
                </Link>
                <button className="w-full bg-slate-50 text-slate-500 border border-slate-200 text-center py-4 rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-white hover:text-primary hover:border-primary transition-all">
                  Contact Manufacturer
                </button>
              </div>
            </div>
          </div>

          {/* Sourcing Hub Tile */}
          <div className="bg-primary rounded-[2.5rem] p-10 text-white shadow-2xl shadow-primary/30 relative group overflow-hidden">
            <div className="absolute inset-0 bg-blue-900 opacity-0 group-hover:opacity-10 transition-opacity"></div>
            <div className="flex items-center gap-4 mb-6">
              <div className="bg-white/20 p-2.5 rounded-xl"><Info size={24} /></div>
              <h4 className="font-black text-sm uppercase tracking-[0.2em]">Procurement Help</h4>
            </div>
            <p className="text-xs opacity-70 leading-relaxed font-bold italic mb-8">
              "Struggling to find the right specs? Our trade experts can mediate the factory selection process for your specific SKU."
            </p>
            <button className="w-full bg-white text-primary py-4 rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] hover:bg-blue-50 transition-all shadow-lg">
              Start Consulation
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
