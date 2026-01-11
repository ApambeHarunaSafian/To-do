
import React, { useState, useMemo, useEffect } from 'react';
import { 
  ShoppingBag, Search, Phone, MapPin, Instagram, 
  Facebook, Twitter, ChevronRight, Star, Heart, 
  ShieldCheck, Truck, Clock, ArrowRight, MessageCircle,
  Zap, ShoppingCart, X, Minus, Plus, Eye, ArrowUpRight,
  TrendingUp, Award, CheckCircle2, Menu, Sparkles, Gift, Flame,
  CreditCard, Banknote, User, Check
} from 'lucide-react';
import { Product, SystemSettings, Transaction } from '../types';
import { CATEGORIES } from '../constants';

interface StorefrontViewProps {
  products: Product[];
  settings: SystemSettings;
  onDirectCheckout?: (t: Transaction) => void;
  onAddCustomer?: (name: string, phone: string) => string;
}

interface WebsiteCartItem extends Product {
  quantity: number;
}

export const StorefrontView: React.FC<StorefrontViewProps> = ({ products, settings, onDirectCheckout, onAddCustomer }) => {
  const { 
    businessName, adminWhatsApp, storefrontHeroTitle, storefrontHeroSubtitle, 
    storefrontPromoBanner, storefrontLocation, storefrontInstagram, 
    storefrontFacebook, storefrontTwitter, storefrontPromoTitle, 
    storefrontPromoHighlight, storefrontPromoDesc, taxRate 
  } = settings;

  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [webCart, setWebCart] = useState<WebsiteCartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutMode, setIsCheckoutMode] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [showAnnouncement, setShowAnnouncement] = useState(true);

  // Customer Form State
  const [customerInfo, setCustomerInfo] = useState({ name: '', phone: '', paymentMethod: 'Digital' as Transaction['paymentMethod'] });

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const filteredProducts = useMemo(() => {
    return products.filter(p => {
      const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
      const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                           p.brand.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [products, selectedCategory, searchTerm]);

  const featuredProducts = useMemo(() => products.slice(0, 4), [products]);

  const addToWebCart = (product: Product) => {
    setWebCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromWebCart = (productId: string) => {
    setWebCart(prev => prev.filter(item => item.id !== productId));
  };

  const updateWebQty = (productId: string, delta: number) => {
    setWebCart(prev => prev.map(item => {
      if (item.id === productId) {
        return { ...item, quantity: Math.max(1, item.quantity + delta) };
      }
      return item;
    }));
  };

  const subtotal = webCart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const tax = subtotal * (taxRate / 100);
  const cartTotal = subtotal + tax;
  const cartCount = webCart.reduce((sum, item) => sum + item.quantity, 0);

  const cleanWhatsAppNumber = adminWhatsApp.startsWith('0') 
    ? `233${adminWhatsApp.substring(1)}` 
    : adminWhatsApp.replace(/\+/g, '');

  const handleFinalOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!onDirectCheckout || !onAddCustomer) return;

    // Register customer
    const cId = onAddCustomer(customerInfo.name, customerInfo.phone);

    // Create system transaction
    const tx: Transaction = {
      id: `WEB-${Date.now().toString().slice(-6)}`,
      timestamp: Date.now(),
      items: webCart.map(i => ({ ...i })),
      total: cartTotal,
      tax: tax,
      discount: 0,
      paymentMethod: customerInfo.paymentMethod,
      customerId: cId
    };

    onDirectCheckout(tx);
    setShowSuccess(true);
    setWebCart([]);
    setIsCheckoutMode(false);
    setIsCartOpen(false);
  };

  return (
    <div className="bg-white dark:bg-slate-950 min-h-screen font-sans selection:bg-indigo-100 dark:selection:bg-indigo-900 transition-colors duration-300">
      
      {/* Success Modal */}
      {showSuccess && (
        <div className="fixed inset-0 z-[300] flex items-center justify-center bg-slate-950/90 backdrop-blur-xl p-4">
           <div className="bg-white dark:bg-slate-900 w-full max-w-sm rounded-[3rem] p-10 text-center shadow-2xl border border-white/10 animate-bounce-in">
              <div className="w-20 h-20 bg-emerald-500 text-white rounded-[2rem] flex items-center justify-center mx-auto mb-8 shadow-2xl shadow-emerald-500/30">
                 <CheckCircle2 size={40} strokeWidth={3} />
              </div>
              <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-2">Order Confirmed!</h2>
              <p className="text-slate-500 dark:text-slate-400 text-sm mb-10 leading-relaxed font-medium">Your request has been logged in our system. A staff member will contact you shortly to arrange delivery.</p>
              <button 
                onClick={() => setShowSuccess(false)}
                className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl shadow-indigo-500/20 active:scale-95 transition-all"
              >
                Continue Browsing
              </button>
           </div>
        </div>
      )}

      {/* Top Announcement Banner */}
      {showAnnouncement && storefrontPromoBanner && (
        <div className="bg-indigo-600 text-white py-2 px-4 relative z-[110] overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
          <div className="max-w-7xl mx-auto flex items-center justify-center gap-4 relative z-10">
            <p className="text-[10px] md:text-xs font-black uppercase tracking-[0.1em] text-center">
               🚀 <span className="hidden sm:inline">Limited Time:</span> {storefrontPromoBanner} ⚡
            </p>
            <button 
              onClick={() => setShowAnnouncement(false)}
              className="p-1 hover:bg-white/10 rounded-md transition-colors absolute right-4"
              aria-label="Close announcement"
            >
              <X size={14} />
            </button>
          </div>
        </div>
      )}

      {/* Dynamic Navigation */}
      <nav className={`fixed left-0 right-0 z-[100] transition-all duration-500 ${(showAnnouncement && storefrontPromoBanner) ? 'top-[32px]' : 'top-0'} ${scrolled ? 'bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl py-3 shadow-lg' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2 group cursor-pointer" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}>
              <div className="w-10 h-10 bg-indigo-600 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-indigo-500/20 group-hover:rotate-12 transition-transform">
                <ShoppingBag size={20} />
              </div>
              <span className={`font-black uppercase tracking-tighter text-xl transition-colors ${scrolled ? 'text-slate-900 dark:text-white' : 'text-slate-900 dark:text-white'}`}>
                {businessName}
              </span>
            </div>

            <div className="hidden lg:flex items-center gap-10">
              {['Catalog', 'Featured', 'About', 'Contact'].map(link => (
                <a key={link} href={`#${link.toLowerCase()}`} className="text-[11px] font-black uppercase tracking-[0.2em] text-slate-500 hover:text-indigo-600 transition-colors relative group">
                  {link}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-indigo-600 transition-all group-hover:w-full"></span>
                </a>
              ))}
            </div>

            <div className="flex items-center gap-3 md:gap-6">
               <button 
                 onClick={() => setIsCartOpen(true)}
                 className="relative p-2.5 bg-slate-100 dark:bg-slate-800 rounded-2xl text-slate-600 dark:text-slate-300 hover:bg-indigo-600 hover:text-white transition-all active:scale-90"
                 aria-label="View shopping bag"
               >
                 <ShoppingCart size={20} />
                 {cartCount > 0 && (
                   <span className="absolute -top-1 -right-1 w-5 h-5 bg-rose-500 text-white text-[10px] font-black flex items-center justify-center rounded-full border-2 border-white dark:border-slate-900 animate-in zoom-in">
                     {cartCount}
                   </span>
                 )}
               </button>
               <button className="lg:hidden p-2.5 text-slate-600 dark:text-slate-300" aria-label="Open menu">
                 <Menu size={24} />
               </button>
               <a 
                 href={`https://wa.me/${cleanWhatsAppNumber}`}
                 target="_blank"
                 rel="noopener noreferrer"
                 className="hidden sm:flex items-center gap-2 bg-[#25D366] text-white px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-xl shadow-green-500/20 active:scale-95 transition-all hover:brightness-110"
               >
                 <MessageCircle size={16} />
                 Live Support
               </a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="relative pt-40 pb-20 md:pt-56 md:pb-40 overflow-hidden bg-slate-50 dark:bg-slate-900 transition-colors">
        <div className="absolute inset-0 z-0 opacity-[0.03] dark:opacity-[0.05]" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%234f46e5' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2v-4h4v-2h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2v-4h4v-2H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")` }}></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col lg:flex-row items-center gap-16">
          <div className="flex-1 text-center lg:text-left space-y-8 max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-indigo-100 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-[0.2em] animate-in slide-in-from-left duration-700">
              <Zap size={14} className="fill-indigo-600 dark:fill-indigo-400" /> Premium Quality • Node Accra-01
            </div>
            <h1 className="text-5xl md:text-8xl font-black text-slate-900 dark:text-white leading-[0.9] tracking-tighter animate-in slide-in-from-left duration-1000 delay-100">
              {storefrontHeroTitle.split(' ').slice(0, -2).join(' ')} <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-indigo-500 to-indigo-400">{storefrontHeroTitle.split(' ').slice(-2).join(' ')}</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-500 dark:text-slate-400 leading-relaxed font-medium max-w-xl mx-auto lg:mx-0 animate-in slide-in-from-left duration-1000 delay-200">
              {storefrontHeroSubtitle}
            </p>
            <div className="flex flex-wrap justify-center lg:justify-start gap-4 pt-4 animate-in slide-in-from-bottom-8 duration-1000 delay-300">
               <a href="#catalog" className="bg-indigo-600 text-white px-10 py-5 rounded-[2rem] font-black text-sm uppercase tracking-widest shadow-2xl shadow-indigo-500/40 active:scale-95 transition-all flex items-center gap-3 hover:bg-indigo-700">
                 Explore Catalog <ArrowRight size={20} />
               </a>
               <button className="bg-white dark:bg-slate-800 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 px-10 py-5 rounded-[2rem] font-black text-sm uppercase tracking-widest active:scale-95 transition-all hover:bg-slate-50 dark:hover:bg-slate-700 shadow-xl shadow-black/5">
                 Watch Film
               </button>
            </div>
          </div>

          <div className="flex-1 relative animate-in zoom-in duration-1000 delay-300">
             <div className="relative z-10 w-full max-w-md mx-auto aspect-square rounded-[3rem] overflow-hidden shadow-[0_50px_100px_rgba(0,0,0,0.2)] dark:shadow-indigo-500/10 group">
                <img src={products[0]?.image || "https://picsum.photos/seed/shop/800/800"} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[2s]" alt="Hero" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col justify-end p-10">
                   <p className="text-white/60 text-[10px] font-black uppercase tracking-[0.3em] mb-2">Editor's Choice</p>
                   <h2 className="text-white text-3xl font-black tracking-tight">{products[0]?.name || "Artisan Goods"}</h2>
                </div>
             </div>
             <div className="absolute -top-10 -right-10 w-40 h-40 bg-indigo-600 rounded-[2rem] -rotate-12 blur-3xl opacity-20 animate-pulse"></div>
             <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-emerald-500 rounded-full blur-3xl opacity-10 animate-pulse delay-700"></div>
          </div>
        </div>

        <div className="absolute top-1/2 right-[-10%] w-[600px] h-[600px] bg-indigo-500/5 rounded-full blur-[120px]" />
      </header>

      {/* Featured Section */}
      <section className="py-24 bg-white dark:bg-slate-950 transition-colors" id="featured">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-12">
            <div>
              <p className="text-indigo-600 dark:text-indigo-400 text-[10px] font-black uppercase tracking-[0.3em] mb-2">Trend Report</p>
              <h2 className="text-3xl md:text-5xl font-black text-slate-900 dark:text-white tracking-tighter">Featured Arrivals</h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {featuredProducts.map(p => (
              <div key={p.id} className="group relative">
                <div className="relative aspect-[4/5] rounded-[2.5rem] overflow-hidden bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-sm transition-all duration-500 group-hover:-translate-y-2 group-hover:shadow-2xl group-hover:shadow-indigo-500/10">
                   <img src={p.image} className="w-full h-full object-cover transition-transform duration-[1.5s] group-hover:scale-110" alt={p.name} />
                   <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors duration-500"></div>
                   <div className="absolute top-4 right-4">
                      <button className="w-10 h-10 rounded-full bg-white/90 dark:bg-slate-800/90 backdrop-blur-md flex items-center justify-center text-slate-400 hover:text-rose-500 transition-all shadow-lg active:scale-90">
                        <Heart size={18} />
                      </button>
                   </div>
                   <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0">
                      <button 
                        onClick={() => setQuickViewProduct(p)}
                        className="bg-white text-slate-950 px-5 py-2.5 rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-xl flex items-center gap-2 active:scale-95"
                      >
                        <Eye size={14} /> Quick Look
                      </button>
                      <button 
                        onClick={() => addToWebCart(p)}
                        className="w-10 h-10 bg-indigo-600 text-white rounded-2xl flex items-center justify-center shadow-xl active:scale-90"
                      >
                        <Plus size={20} />
                      </button>
                   </div>
                </div>
                <div className="mt-6 px-2">
                  <div className="flex justify-between items-center mb-1">
                    <p className="text-[10px] font-black text-indigo-600 dark:text-indigo-400 uppercase tracking-widest">{p.category}</p>
                    <div className="flex items-center gap-1 text-amber-500">
                      <Star size={10} fill="currentColor" />
                      <span className="text-[10px] font-black">4.9</span>
                    </div>
                  </div>
                  <h3 className="text-lg font-black text-slate-900 dark:text-white line-clamp-1">{p.name}</h3>
                  <p className="text-slate-400 dark:text-slate-500 text-xs font-bold mt-1">GH₵{p.price.toFixed(2)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Catalog */}
      <section className="py-24 bg-slate-50 dark:bg-slate-900 transition-colors" id="catalog">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <header className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div className="space-y-4">
              <h2 className="text-4xl md:text-6xl font-black text-slate-900 dark:text-white tracking-tighter">Full Collection</h2>
              <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
                {CATEGORIES.map(cat => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-6 py-3 rounded-[1.5rem] text-[10px] font-black uppercase tracking-widest whitespace-nowrap transition-all border ${selectedCategory === cat ? 'bg-indigo-600 border-indigo-600 text-white shadow-xl shadow-indigo-500/20' : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-500 hover:border-indigo-400'}`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="relative w-full md:w-80">
               <Search size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" />
               <input 
                 type="text" 
                 placeholder="Search Essentials..."
                 value={searchTerm}
                 onChange={(e) => setSearchTerm(e.target.value)}
                 className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-[2rem] py-4 pl-12 pr-6 text-sm font-bold text-slate-900 dark:text-white outline-none focus:ring-4 focus:ring-indigo-500/5 transition-all shadow-sm"
               />
            </div>
          </header>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
            {filteredProducts.map(p => (
              <div key={p.id} className="group flex flex-col bg-white dark:bg-slate-800 rounded-[3rem] p-4 border border-white dark:border-slate-700 hover:shadow-[0_40px_80px_rgba(0,0,0,0.08)] transition-all duration-500">
                 <div className="relative aspect-square rounded-[2rem] overflow-hidden bg-slate-50 dark:bg-slate-700 mb-6">
                    <img src={p.image} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" alt={p.name} />
                    <button 
                      onClick={() => addToWebCart(p)}
                      className="absolute bottom-4 right-4 w-12 h-12 bg-white dark:bg-slate-900 rounded-2xl flex items-center justify-center text-indigo-600 dark:text-indigo-400 shadow-xl opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500 hover:bg-indigo-600 hover:text-white active:scale-90"
                    >
                      <Plus size={24} />
                    </button>
                 </div>
                 <div className="px-4 pb-4 space-y-2 flex-1 flex flex-col">
                    <h3 className="text-lg font-black text-slate-900 dark:text-white flex-1">{p.name}</h3>
                    <div className="pt-4 border-t border-slate-50 dark:border-slate-700 flex items-center justify-between">
                       <p className="text-xl font-black text-indigo-600">GH₵{p.price.toFixed(2)}</p>
                       <button 
                         onClick={() => setQuickViewProduct(p)}
                         className="p-2 text-slate-300 hover:text-slate-600 dark:hover:text-slate-400 transition-colors"
                       >
                         <Eye size={18} />
                       </button>
                    </div>
                 </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cart Drawer with Checkout Flow */}
      {isCartOpen && (
        <div className="fixed inset-0 z-[200] flex justify-end bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-300">
           <div className="w-full max-w-lg bg-white dark:bg-slate-900 h-full shadow-2xl flex flex-col animate-in slide-in-from-right duration-500">
              <div className="p-8 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50/50 dark:bg-slate-800/30">
                 <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-indigo-600 text-white rounded-2xl flex items-center justify-center shadow-xl shadow-indigo-500/20">
                       <ShoppingCart size={24} />
                    </div>
                    <div>
                       <h3 className="font-black text-slate-900 dark:text-white uppercase tracking-tight text-lg">
                         {isCheckoutMode ? 'Secure Checkout' : 'Shopping Cart'}
                       </h3>
                       <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{webCart.length} Items</p>
                    </div>
                 </div>
                 <button 
                   onClick={() => { setIsCartOpen(false); setIsCheckoutMode(false); }}
                   className="p-3 hover:bg-white dark:hover:bg-slate-800 rounded-2xl text-slate-400 transition-all border border-transparent hover:border-slate-100"
                 >
                    <X size={28} />
                 </button>
              </div>

              {!isCheckoutMode ? (
                <>
                  <div className="flex-1 overflow-y-auto p-8 space-y-6 custom-scrollbar">
                    {webCart.length > 0 ? webCart.map(item => (
                      <div key={item.id} className="flex gap-6 p-4 bg-slate-50 dark:bg-white/5 rounded-[2rem] border border-transparent hover:border-indigo-100 transition-all group">
                         <div className="w-20 h-20 rounded-2xl overflow-hidden bg-white dark:bg-slate-800 shrink-0 border border-slate-100 dark:border-slate-700 shadow-sm">
                            <img src={item.image} className="w-full h-full object-cover" alt="" />
                         </div>
                         <div className="flex-1 min-w-0 flex flex-col justify-between py-1">
                            <div>
                               <h4 className="font-black text-slate-900 dark:text-white truncate text-base">{item.name}</h4>
                            </div>
                            <div className="flex items-center justify-between">
                               <div className="flex items-center gap-3 bg-white dark:bg-slate-800 rounded-xl p-1 border border-slate-100 dark:border-slate-700">
                                  <button onClick={() => updateWebQty(item.id, -1)} className="p-1.5 text-slate-400 hover:text-indigo-600"><Minus size={16} /></button>
                                  <span className="w-6 text-center text-xs font-black text-slate-900 dark:text-white">{item.quantity}</span>
                                  <button onClick={() => updateWebQty(item.id, 1)} className="p-1.5 text-slate-400 hover:text-indigo-600"><Plus size={16} /></button>
                               </div>
                               <button onClick={() => removeFromWebCart(item.id)} className="text-[10px] font-black uppercase text-rose-500 hover:underline">Remove</button>
                            </div>
                         </div>
                         <div className="text-right">
                            <p className="font-black text-slate-900 dark:text-white">GH₵{(item.price * item.quantity).toFixed(2)}</p>
                         </div>
                      </div>
                    )) : (
                      <div className="h-full flex flex-col items-center justify-center text-center opacity-30">
                         <ShoppingBag size={80} className="text-slate-300 mb-6" />
                         <p className="text-xl font-black text-slate-900 dark:text-white uppercase tracking-widest">Cart Is Empty</p>
                      </div>
                    )}
                  </div>
                  <div className="p-8 bg-slate-900 text-white space-y-6">
                    <div className="space-y-3">
                       <div className="flex justify-between text-xs font-bold text-slate-400 uppercase tracking-widest">
                          <span>Bag Subtotal</span>
                          <span>GH₵{subtotal.toFixed(2)}</span>
                       </div>
                       <div className="pt-4 border-t border-white/5 flex justify-between items-end">
                          <div>
                             <p className="text-[10px] font-black text-indigo-400 uppercase tracking-[0.3em] mb-1">Grand Total</p>
                             <p className="text-3xl font-black">GH₵{cartTotal.toFixed(2)}</p>
                          </div>
                       </div>
                    </div>
                    <button 
                      onClick={() => webCart.length > 0 && setIsCheckoutMode(true)}
                      className={`w-full py-5 rounded-[2rem] font-black text-xs uppercase tracking-widest flex items-center justify-center gap-3 transition-all active:scale-95 shadow-2xl ${webCart.length > 0 ? 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-indigo-500/20' : 'bg-white/10 text-white/20 pointer-events-none'}`}
                    >
                       Place Order Direct <ArrowRight size={18} />
                    </button>
                  </div>
                </>
              ) : (
                <form onSubmit={handleFinalOrder} className="flex-1 flex flex-col">
                  <div className="flex-1 overflow-y-auto p-8 space-y-8 custom-scrollbar">
                    <div className="space-y-6">
                       <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-indigo-600 border-b pb-4">Personal Details</h4>
                       <div className="space-y-4">
                          <div className="space-y-1.5">
                             <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Full Name</label>
                             <div className="relative">
                                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                                <input required type="text" value={customerInfo.name} onChange={e => setCustomerInfo(p => ({...p, name: e.target.value}))} className="store-input" placeholder="e.g. Ama Kwamina" />
                             </div>
                          </div>
                          <div className="space-y-1.5">
                             <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Phone Link</label>
                             <div className="relative">
                                <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                                <input required type="tel" value={customerInfo.phone} onChange={e => setCustomerInfo(p => ({...p, phone: e.target.value}))} className="store-input" placeholder="+233..." />
                             </div>
                          </div>
                       </div>
                    </div>

                    <div className="space-y-6">
                       <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-indigo-600 border-b pb-4">Payment Selection</h4>
                       <div className="grid grid-cols-2 gap-3">
                          <button type="button" onClick={() => setCustomerInfo(p => ({...p, paymentMethod: 'Digital'}))} className={`p-5 rounded-3xl border-2 flex flex-col items-center gap-3 transition-all ${customerInfo.paymentMethod === 'Digital' ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-900/20' : 'border-slate-100 dark:border-slate-800'}`}>
                             <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${customerInfo.paymentMethod === 'Digital' ? 'bg-indigo-600 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-400'}`}>
                                <Zap size={20} />
                             </div>
                             <span className={`text-[10px] font-black uppercase tracking-widest ${customerInfo.paymentMethod === 'Digital' ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-400'}`}>Momo / Card</span>
                          </button>
                          <button type="button" onClick={() => setCustomerInfo(p => ({...p, paymentMethod: 'Cash'}))} className={`p-5 rounded-3xl border-2 flex flex-col items-center gap-3 transition-all ${customerInfo.paymentMethod === 'Cash' ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-900/20' : 'border-slate-100 dark:border-slate-800'}`}>
                             <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${customerInfo.paymentMethod === 'Cash' ? 'bg-indigo-600 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-400'}`}>
                                <Banknote size={20} />
                             </div>
                             <span className={`text-[10px] font-black uppercase tracking-widest ${customerInfo.paymentMethod === 'Cash' ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-400'}`}>Cash at Hub</span>
                          </button>
                       </div>
                    </div>
                  </div>
                  
                  <div className="p-8 bg-slate-900 text-white space-y-6">
                    <div className="flex justify-between items-end">
                       <div>
                          <p className="text-[10px] font-black text-indigo-400 uppercase tracking-[0.3em] mb-1">Amount Due</p>
                          <p className="text-3xl font-black">GH₵{cartTotal.toFixed(2)}</p>
                       </div>
                       <span className="text-[10px] font-black text-slate-500 uppercase">VAT Included</span>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                       <button type="button" onClick={() => setIsCheckoutMode(false)} className="py-5 bg-white/10 text-white rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-white/20 transition-all">Back</button>
                       <button type="submit" className="py-5 bg-indigo-600 text-white rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl shadow-indigo-500/20 hover:bg-indigo-700 transition-all active:scale-95">Complete Order</button>
                    </div>
                  </div>
                </form>
              )}
           </div>
        </div>
      )}

      <style>{`
        .store-input {
          width: 100%; background: #f8fafc; border: 1px solid #f1f5f9; border-radius: 1.25rem;
          padding: 1rem 1.25rem 1rem 3.5rem; font-size: 0.875rem; font-weight: 700; color: #1e293b;
          outline: none; transition: all 0.2s;
        }
        .dark .store-input { background: #1e293b; border-color: #334155; color: #f1f5f9; }
        .store-input:focus { border-color: #6366f1; box-shadow: 0 0 0 4px rgba(99, 102, 241, 0.05); }
      `}</style>
    </div>
  );
};
