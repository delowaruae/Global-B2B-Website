import { Link } from 'react-router-dom';
import { products } from '../../data/mock';
import { Star, ShieldCheck } from 'lucide-react';

export default function FeaturedProducts() {
  return (
    <section className="py-16 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-end mb-10">
          <div>
            <h2 className="text-2xl font-black text-slate-800 tracking-tight flex items-baseline gap-3 uppercase">
              Trending <span className="text-slate-400 font-bold text-lg">Products</span>
            </h2>
            <div className="h-1 w-20 bg-primary mt-2 rounded-full"></div>
          </div>
          <Link to="/search" className="text-primary text-sm font-black hover:underline tracking-tighter uppercase">Browse Collection &rsaquo;</Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product) => (
            <Link 
              key={product.id} 
              to={`/product/${product.id}`}
              className="group bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-xl hover:border-primary/30 transition-all duration-500 overflow-hidden flex flex-col"
            >
              <div className="aspect-square bg-slate-100 relative overflow-hidden flex items-center justify-center p-4">
                <img 
                  src={product.image} 
                  alt={product.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[1000ms]"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-3 left-3 bg-primary text-white text-[9px] font-black px-2.5 py-1 rounded-full flex items-center gap-1 shadow-lg shadow-primary/20 uppercase tracking-widest">
                  <ShieldCheck size={10} /> Verified
                </div>
              </div>
              
              <div className="p-5 flex-grow flex flex-col">
                <h3 className="text-sm font-bold text-slate-700 group-hover:text-primary line-clamp-1 mb-2 transition-colors">
                  {product.title}
                </h3>
                <div className="mt-auto">
                  <p className="text-xl font-black text-primary-dark">{product.price}</p>
                  <p className="text-[10px] font-bold text-slate-400 mt-1 uppercase tracking-tight">MOQ: {product.minOrder}</p>
                  
                  <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between">
                    <div className="flex items-center gap-1">
                      <div className="w-5 h-5 bg-slate-100 rounded-full flex items-center justify-center group-hover:bg-primary-light transition-colors">
                        <Star size={10} className="text-yellow-500" fill="currentColor" />
                      </div>
                      <span className="text-[10px] font-black text-slate-800">{product.ratingAverage}</span>
                    </div>
                    <span className="text-[10px] font-bold text-slate-500 italic">Fast Shipping</span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
