import { useSearchParams, Link } from 'react-router-dom';
import { products, categories } from '../data/mock';
import { Filter, Star, ShieldCheck, ChevronDown } from 'lucide-react';

export default function SearchPage() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const catParam = searchParams.get('cat') || '';

  const filteredProducts = products.filter(p => {
    const matchesQuery = p.title.toLowerCase().includes(query.toLowerCase());
    const matchesCat = !catParam || p.categoryId === catParam;
    return matchesQuery && matchesCat;
  });

  return (
    <div className="bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex gap-8">
          {/* Filters Sidebar - Sleek style */}
          <div className="hidden lg:block w-72 flex-shrink-0 space-y-6">
            <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
              <div className="flex items-center gap-2 mb-8">
                <Filter size={18} className="text-primary" />
                <h3 className="font-black text-xs uppercase tracking-[0.2em] text-slate-900">Refine Search</h3>
              </div>

              <div className="space-y-10">
                {/* Categories */}
                <div className="space-y-4">
                  <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-50 pb-2">By Industry</h4>
                  <div className="space-y-3">
                    {categories.map(c => (
                      <label key={c.id} className="flex items-center gap-3 text-sm text-slate-600 hover:text-primary transition-colors font-medium cursor-pointer group">
                        <input type="checkbox" className="w-4 h-4 rounded border-slate-300 text-primary focus:ring-primary" defaultChecked={c.id === catParam} />
                        <span className="group-hover:translate-x-0.5 transition-transform">{c.name}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Price Range */}
                <div className="space-y-4">
                  <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-50 pb-2">Price Bracket (USD)</h4>
                  <div className="flex items-center gap-3">
                    <input type="number" placeholder="Min" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-xs font-bold focus:outline-none focus:ring-2 focus:ring-primary focus:bg-white" />
                    <span className="text-slate-300 font-bold">-</span>
                    <input type="number" placeholder="Max" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-xs font-bold focus:outline-none focus:ring-2 focus:ring-primary focus:bg-white" />
                  </div>
                </div>

                {/* Supplier Detail */}
                <div className="space-y-4">
                  <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-50 pb-2">Supplier Verification</h4>
                  <div className="space-y-3">
                    <label className="flex items-center gap-3 text-sm text-slate-600 font-medium">
                      <input type="checkbox" className="w-4 h-4 rounded border-slate-300 text-primary" /> Verified Only
                    </label>
                    <label className="flex items-center gap-3 text-sm text-slate-600 font-medium">
                      <input type="checkbox" className="w-4 h-4 rounded border-slate-300 text-primary" /> Trade Assurance
                    </label>
                  </div>
                </div>
              </div>
            </div>

            {/* Special Offer Tile */}
            <div className="bg-primary-dark rounded-2xl p-6 text-white shadow-xl shadow-primary/20">
              <p className="text-[10px] font-black text-blue-300 uppercase tracking-widest mb-2">Trade Show Exclusive</p>
              <h4 className="font-bold text-lg mb-4">Direct Sourcing Guides</h4>
              <button className="w-full bg-white text-primary-dark py-3 rounded-xl font-bold text-xs uppercase tracking-widest hover:bg-blue-50 transition-colors">Download PDF</button>
            </div>
          </div>

          {/* Results Area */}
          <div className="flex-grow">
            <div className="bg-white px-6 py-4 rounded-2xl border border-slate-200 mb-8 flex justify-between items-center shadow-sm">
              <div className="flex items-baseline gap-2">
                <span className="text-slate-400 text-sm font-bold uppercase tracking-tight">Results for</span>
                <span className="text-slate-900 font-black">"{query || catParam || 'All Marketplace'}"</span>
                <span className="ml-4 text-xs font-black text-primary bg-primary-light px-2 py-0.5 rounded-full">{filteredProducts.length} FOUND</span>
              </div>
              <div className="flex items-center gap-6 text-xs">
                <div className="flex items-center gap-2">
                  <span className="text-slate-400 font-bold uppercase">Sort by:</span>
                  <button className="font-black text-slate-900 flex items-center gap-1 hover:text-primary">Featured <ChevronDown size={14} /></button>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
              {filteredProducts.map(product => (
                <Link 
                  key={product.id} 
                  to={`/product/${product.id}`}
                  className="group bg-white rounded-2xl border border-slate-200 hover:shadow-2xl hover:border-primary/20 transition-all duration-500 overflow-hidden flex flex-col"
                >
                  <div className="aspect-[4/3] bg-slate-50 relative overflow-hidden flex items-center justify-center p-4">
                    <img 
                      src={product.image} 
                      alt={product.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-4 left-4 flex gap-2">
                      <span className="bg-primary text-white text-[9px] font-black px-2.5 py-1 rounded-full flex items-center gap-1 shadow-lg shadow-primary/20 uppercase tracking-widest">
                        <ShieldCheck size={10} /> Verified
                      </span>
                    </div>
                  </div>
                  
                  <div className="p-6 flex-grow flex flex-col">
                    <h3 className="font-bold text-slate-700 line-clamp-2 mb-4 leading-snug group-hover:text-primary transition-colors tracking-tight">
                      {product.title}
                    </h3>
                    <div className="mt-auto">
                      <div className="flex items-baseline gap-1">
                        <span className="text-2xl font-black text-primary-dark">{product.price.split(' - ')[0]}</span>
                        <span className="text-[10px] text-slate-400 font-black uppercase">/ piece</span>
                      </div>
                      <p className="text-[10px] font-bold text-slate-400 mt-1 uppercase tracking-widest">MOQ: {product.minOrder}</p>
                      
                      <div className="mt-6 pt-5 border-t border-slate-50 flex items-center justify-between">
                        <div className="flex items-center gap-1.5 grayscale group-hover:grayscale-0 transition-all">
                          <Star size={12} className="text-yellow-500" fill="currentColor" />
                          <span className="text-xs font-black text-slate-900">{product.ratingAverage}</span>
                          <span className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter">({product.ratingCount})</span>
                        </div>
                        <span className="text-[10px] bg-slate-50 group-hover:bg-primary-light text-slate-500 group-hover:text-primary px-2.5 py-1 rounded-lg font-black uppercase transition-colors">12Y Factory</span>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>

            {filteredProducts.length === 0 && (
              <div className="bg-white p-24 text-center rounded-[2rem] border-2 border-dashed border-slate-200">
                <div className="bg-slate-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 text-slate-300">
                   <Filter size={32} />
                </div>
                <h3 className="text-xl font-black text-slate-900 mb-2 uppercase tracking-tight">No Matches Found</h3>
                <p className="text-slate-400 font-medium max-w-sm mx-auto text-sm leading-relaxed">
                  We couldn't find any products matching your current filters. Try broadening your keywords or removing some constraints.
                </p>
                <button 
                  onClick={() => window.history.back()}
                  className="mt-8 bg-slate-900 text-white px-8 py-3 rounded-xl font-black text-xs uppercase tracking-widest hover:bg-primary transition-colors"
                >
                  Clear All Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
