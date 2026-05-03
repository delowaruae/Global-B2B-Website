import { Facebook, Twitter, Linkedin, Github } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-400 py-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 border-b border-slate-800 pb-12">
          {/* About */}
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary rounded flex items-center justify-center">
                <span className="text-white font-bold text-lg">T</span>
              </div>
              <span className="text-xl font-black text-white tracking-tighter">Trade<span className="text-primary">Connect</span></span>
            </div>
            <p className="text-sm leading-relaxed opacity-70">
              The professional-grade sourcing platform for global enterprises. Connecting 12,000+ verified verified manufacturers with the world's leading brands.
            </p>
            <div className="flex gap-4">
              <Facebook size={18} className="hover:text-blue-500 cursor-pointer transition-colors" />
              <Twitter size={18} className="hover:text-blue-400 cursor-pointer transition-colors" />
              <Linkedin size={18} className="hover:text-blue-600 cursor-pointer transition-colors" />
              <Github size={18} className="hover:text-white cursor-pointer transition-colors" />
            </div>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-white font-black text-xs uppercase tracking-[0.2em] mb-6">Support Hub</h4>
            <ul className="space-y-4 text-[13px] font-medium">
              <li><Link to="/help" className="hover:text-primary transition-colors">Safety Center</Link></li>
              <li><Link to="/dispute" className="hover:text-primary transition-colors">Trade Assurance</Link></li>
              <li><Link to="/policies" className="hover:text-primary transition-colors">Audit Standards</Link></li>
              <li><Link to="/help" className="hover:text-primary transition-colors">Dispute Resolution</Link></li>
            </ul>
          </div>

          {/* Global Hubs */}
          <div>
            <h4 className="text-white font-black text-xs uppercase tracking-[0.2em] mb-6">Explore</h4>
            <ul className="space-y-4 text-[13px] font-medium">
              <li><Link to="/about" className="hover:text-primary transition-colors">Exhibition Schedule</Link></li>
              <li><Link to="/contact" className="hover:text-primary transition-colors">Investor Relations</Link></li>
              <li><Link to="/careers" className="hover:text-primary transition-colors">Careers</Link></li>
              <li><Link to="/sitemap" className="hover:text-primary transition-colors">Site Map</Link></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="bg-slate-800/50 p-6 rounded-2xl border border-slate-800">
            <h4 className="text-white font-black text-xs uppercase tracking-[0.2em] mb-3">Expert Briefings</h4>
            <p className="text-[11px] mb-4 opacity-70 font-medium">Monthly market reports & production trends.</p>
            <form className="space-y-3">
              <input 
                type="email" 
                placeholder="Work email address" 
                className="bg-slate-900 border border-slate-700 rounded-lg px-4 py-2.5 w-full text-xs focus:ring-1 focus:ring-primary outline-none transition-all"
              />
              <button className="bg-primary text-white w-full py-2.5 rounded-lg hover:bg-blue-600 transition-colors text-xs font-black uppercase tracking-widest">
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="mt-10 flex flex-col md:flex-row justify-between items-center text-[10px] font-black uppercase tracking-widest opacity-40">
          <p>© 2024 TradeConnect B2B Sourcing Platform</p>
          <div className="flex gap-8 mt-4 md:mt-0">
            <span className="flex items-center gap-1.5 underline cursor-pointer hover:opacity-100 transition-opacity whitespace-nowrap">
              <span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span> 12,482 Active Suppliers
            </span>
            <span className="flex items-center gap-1.5 underline cursor-pointer hover:opacity-100 transition-opacity whitespace-nowrap">
              <span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span> 89 New Inquiries / Hr
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
