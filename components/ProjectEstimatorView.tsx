
import React, { useState, useMemo } from 'react';
import { 
  Home, Calculator, Building2, HardHat, 
  Layers, Ruler, Info, CheckCircle2, 
  ArrowRight, Download, Share2, TrendingUp,
  FileText, Coins
} from 'lucide-react';

interface MaterialEstimate {
  item: string;
  qty: string;
  unitPrice: number;
  total: number;
}

export const ProjectEstimatorView: React.FC = () => {
  const [projectType, setProjectType] = useState<'2bedroom' | '3bedroom' | 'self-contained'>('2bedroom');
  const [finishLevel, setFinishLevel] = useState<'Basic' | 'Standard' | 'Luxury'>('Standard');
  const [sqm, setSqm] = useState(120);

  const marketRates = {
    Basic: 2800,
    Standard: 3800,
    Luxury: 5500
  };

  const estimatedTotal = useMemo(() => {
    return sqm * marketRates[finishLevel];
  }, [sqm, finishLevel]);

  const materialBreakdown: MaterialEstimate[] = useMemo(() => {
    const total = estimatedTotal;
    return [
      { item: 'Substructure (Foundation)', qty: '15-20%', unitPrice: 0, total: total * 0.18 },
      { item: 'Blocks & Cement (Walling)', qty: '12-15%', unitPrice: 0, total: total * 0.14 },
      { item: 'Roofing System', qty: 'Long span', unitPrice: 0, total: total * 0.15 },
      { item: 'Finishing (Tiles/Paint)', qty: 'High impact', unitPrice: 0, total: total * 0.35 },
      { item: 'Electrical & Plumbing', qty: 'Full MEP', unitPrice: 0, total: total * 0.18 },
    ];
  }, [estimatedTotal]);

  return (
    <div className="p-8 max-w-6xl mx-auto space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-3xl font-black text-slate-800 dark:text-slate-100 tracking-tight flex items-center gap-3">
            <Calculator className="text-indigo-600" />
            GH-Construction Estimator
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">Generate material and labor projections for Ghana-based projects.</p>
        </div>
        <div className="flex gap-3">
           <button className="p-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-400 hover:text-indigo-600 transition-all shadow-sm">
             <Share2 size={18} />
           </button>
           <button className="flex items-center gap-2 bg-slate-900 text-white px-6 py-2.5 rounded-xl font-black text-xs uppercase tracking-widest hover:bg-slate-800 transition-all shadow-lg">
             <Download size={14} /> Export Quote
           </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left: Input Sidebar */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white dark:bg-slate-900 p-8 rounded-[2.5rem] border border-slate-100 dark:border-slate-800 shadow-sm space-y-8">
            <div className="space-y-4">
               <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1 flex items-center gap-2">
                 <Home size={12} /> Project Category
               </label>
               <div className="grid grid-cols-1 gap-2">
                 {[
                   { id: '2bedroom', label: '2-Bedroom Detached', icon: <Building2 size={16} /> },
                   { id: '3bedroom', label: '3-Bedroom Detached', icon: <Home size={16} /> },
                   { id: 'self-contained', label: 'Self-Contained Unit', icon: <HardHat size={16} /> }
                 ].map(type => (
                   <button
                     key={type.id}
                     onClick={() => {
                        setProjectType(type.id as any);
                        if(type.id === '2bedroom') setSqm(120);
                        if(type.id === '3bedroom') setSqm(180);
                        if(type.id === 'self-contained') setSqm(65);
                     }}
                     className={`flex items-center gap-4 p-4 rounded-2xl border text-sm font-bold transition-all ${projectType === type.id ? 'bg-indigo-600 border-indigo-600 text-white shadow-xl shadow-indigo-100' : 'bg-slate-50 dark:bg-slate-800 border-slate-100 dark:border-slate-700 text-slate-600 dark:text-slate-300'}`}
                   >
                     {type.icon} {type.label}
                   </button>
                 ))}
               </div>
            </div>

            <div className="space-y-4">
               <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1 flex items-center gap-2">
                 <Ruler size={12} /> Area (Sq. Meters)
               </label>
               <div className="relative">
                 <input 
                   type="number" 
                   value={sqm}
                   onChange={(e) => setSqm(Number(e.target.value))}
                   className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-2xl py-4 px-6 text-lg font-black focus:ring-2 focus:ring-indigo-500/20 transition-all dark:text-white"
                 />
                 <span className="absolute right-6 top-1/2 -translate-y-1/2 font-black text-slate-300 uppercase text-xs">m²</span>
               </div>
            </div>

            <div className="space-y-4">
               <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1 flex items-center gap-2">
                 <Layers size={12} /> Finishing Standard
               </label>
               <div className="grid grid-cols-3 gap-2">
                 {['Basic', 'Standard', 'Luxury'].map(level => (
                   <button
                     key={level}
                     onClick={() => setFinishLevel(level as any)}
                     className={`py-3 rounded-xl text-[10px] font-black uppercase tracking-tighter border transition-all ${finishLevel === level ? 'bg-indigo-600 border-indigo-600 text-white shadow-lg' : 'bg-slate-50 dark:bg-slate-800 border-slate-100 dark:border-slate-700 text-slate-500'}`}
                   >
                     {level}
                   </button>
                 ))}
               </div>
               <div className="p-4 bg-indigo-50 dark:bg-indigo-900/20 rounded-2xl border border-indigo-100 dark:border-indigo-800 flex items-start gap-3">
                  <Info className="text-indigo-600 shrink-0 mt-0.5" size={14} />
                  <p className="text-[10px] font-bold text-indigo-900 dark:text-indigo-400 leading-relaxed uppercase">
                    {finishLevel === 'Basic' && 'Functional build using local materials and basic fittings.'}
                    {finishLevel === 'Standard' && 'Premium local/imported mix with P.O.P ceilings and quality tiles.'}
                    {finishLevel === 'Luxury' && 'High-end imported smart fixtures, specialized masonry, and landscaping.'}
                  </p>
               </div>
            </div>
          </div>
        </div>

        {/* Right: Output Board */}
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-slate-900 rounded-[3rem] p-10 text-white shadow-2xl relative overflow-hidden group">
             <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20"></div>
             
             <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-10">
                <div className="space-y-6">
                   <div className="flex items-center gap-2 text-indigo-400">
                      <TrendingUp size={20} />
                      <span className="text-[10px] font-black uppercase tracking-[0.3em]">Project Valuation</span>
                   </div>
                   <h3 className="text-5xl font-black tracking-tighter leading-none">
                     <span className="text-2xl font-bold opacity-60">GH₵</span>{estimatedTotal.toLocaleString()}
                   </h3>
                   <p className="text-slate-400 text-sm font-medium leading-relaxed max-w-xs">
                     Estimate based on 2024 regional market rates in Southern Ghana. Actual costs may vary by ±10% based on logistics.
                   </p>
                </div>
                
                <div className="bg-white/5 backdrop-blur-md rounded-3xl p-6 border border-white/10 flex flex-col justify-between">
                   <div className="flex items-center justify-between mb-8">
                      <div className="flex items-center gap-2">
                         <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                         <span className="text-[10px] font-black uppercase tracking-widest text-emerald-400">Verified Rate</span>
                      </div>
                      <Coins className="text-indigo-400" size={20} />
                   </div>
                   <div className="space-y-1">
                      <p className="text-[9px] font-black text-slate-500 uppercase tracking-[0.2em]">Unit Cost Rate</p>
                      <p className="text-xl font-black">GH₵{marketRates[finishLevel].toLocaleString()} / m²</p>
                   </div>
                </div>
             </div>

             <div className="absolute top-[-50px] right-[-50px] w-96 h-96 bg-indigo-600/10 rounded-full blur-[120px]"></div>
          </div>

          <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] border border-slate-100 dark:border-slate-800 shadow-sm overflow-hidden flex flex-col transition-colors">
            <div className="p-6 border-b border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30 flex items-center justify-between">
               <h3 className="font-black text-slate-800 dark:text-white uppercase tracking-widest text-xs flex items-center gap-2">
                 <FileText size={16} className="text-indigo-600" /> Indicative Bill of Quantities
               </h3>
               <span className="bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 px-3 py-1 rounded-full text-[10px] font-black tracking-widest">SMART PROJECTION</span>
            </div>
            
            <div className="overflow-x-auto">
               <table className="w-full text-left">
                 <thead>
                    <tr className="bg-slate-50/20 dark:bg-slate-800/20 border-b border-slate-100 dark:border-slate-800">
                       <th className="px-8 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Operational Phase</th>
                       <th className="px-8 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Weighting</th>
                       <th className="px-8 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">Estimated Amount</th>
                    </tr>
                 </thead>
                 <tbody className="divide-y divide-slate-50 dark:divide-slate-800">
                   {materialBreakdown.map((item, idx) => (
                     <tr key={idx} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors group">
                        <td className="px-8 py-5">
                           <div className="flex items-center gap-4">
                              <div className="w-8 h-8 rounded-lg bg-indigo-50 dark:bg-indigo-900/40 text-indigo-600 dark:text-indigo-400 flex items-center justify-center font-black text-[10px] border dark:border-indigo-800">
                                 0{idx + 1}
                              </div>
                              <p className="font-black text-slate-800 dark:text-slate-100 text-sm uppercase tracking-tighter">{item.item}</p>
                           </div>
                        </td>
                        <td className="px-8 py-5">
                           <div className="flex items-center gap-3">
                              <div className="flex-1 bg-slate-100 dark:bg-slate-800 h-1.5 w-16 rounded-full overflow-hidden">
                                 <div className="bg-indigo-600 h-full" style={{ width: item.qty.split('-')[1] || item.qty }}></div>
                              </div>
                              <span className="text-[10px] font-black text-slate-400">{item.qty}</span>
                           </div>
                        </td>
                        <td className="px-8 py-5 text-right">
                           <p className="font-black text-slate-950 dark:text-white text-base">GH₵{item.total.toLocaleString(undefined, { maximumFractionDigits: 0 })}</p>
                        </td>
                     </tr>
                   ))}
                 </tbody>
               </table>
            </div>
            
            <div className="p-8 bg-slate-50 dark:bg-slate-800/50 flex flex-col md:flex-row items-center justify-between gap-6 border-t border-slate-100 dark:border-slate-700">
               <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-indigo-600 text-white flex items-center justify-center shadow-xl">
                     <HardHat size={24} />
                  </div>
                  <div>
                     <p className="text-[10px] font-black text-indigo-600 dark:text-indigo-400 uppercase tracking-widest leading-none mb-1.5">Labor Allocation</p>
                     <p className="text-xs font-bold text-slate-500 dark:text-slate-400">Project requires approx. 1,200 total man-hours.</p>
                  </div>
               </div>
               <button className="w-full md:w-auto px-10 py-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-slate-50 dark:hover:bg-slate-800 transition-all active:scale-95 flex items-center justify-center gap-2">
                  <CheckCircle2 size={18} className="text-emerald-500" /> Finalize Work Plan
               </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
