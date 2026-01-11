import React, { useState } from 'react';
import { 
  Warehouse as WarehouseIcon, MapPin, Package, Box, ArrowUpRight, 
  Plus, X, CheckCircle2, Search, ArrowRightLeft, History, Clock,
  ArrowRight, Landmark, Building2, Layers
} from 'lucide-react';
import { Warehouse, Product, StockTransfer } from '../types';

interface WarehouseViewProps {
  warehouses: Warehouse[];
  setWarehouses: React.Dispatch<React.SetStateAction<Warehouse[]>>;
  products: Product[];
  transfers: StockTransfer[];
  onAddTransfer: (t: StockTransfer) => void;
  onUpdateTransfer: (t: StockTransfer) => void;
}

export const WarehouseView: React.FC<WarehouseViewProps> = ({ 
  warehouses, setWarehouses, products, transfers, onAddTransfer, onUpdateTransfer 
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isTransferModalOpen, setIsTransferModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'hubs' | 'transfers'>('hubs');
  
  const [formData, setFormData] = useState<Partial<Warehouse>>({
    name: '', location: '', capacity: 0
  });

  const [transferData, setTransferData] = useState<Partial<StockTransfer>>({
    productId: '', fromWarehouseId: '', toWarehouseId: '', quantity: 0
  });

  const handleAddWarehouse = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.capacity) return;
    
    const newWh: Warehouse = {
      id: `w-${Date.now()}`,
      name: formData.name!,
      location: formData.location || 'Unknown',
      capacity: Number(formData.capacity),
      currentStock: 0
    };
    
    setWarehouses(prev => [...prev, newWh]);
    setIsModalOpen(false);
    setFormData({ name: '', location: '', capacity: 0 });
  };

  const handleCreateTransfer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!transferData.productId || !transferData.fromWarehouseId || !transferData.toWarehouseId || !transferData.quantity) return;
    
    const product = products.find(p => p.id === transferData.productId);
    const newTransfer: StockTransfer = {
      id: `TR-${Date.now().toString().slice(-6)}`,
      productId: transferData.productId!,
      productName: product?.name || 'Unknown',
      fromWarehouseId: transferData.fromWarehouseId!,
      toWarehouseId: transferData.toWarehouseId!,
      quantity: Number(transferData.quantity),
      date: Date.now(),
      status: 'Pending'
    };

    onAddTransfer(newTransfer);
    setIsTransferModalOpen(false);
    setTransferData({ productId: '', fromWarehouseId: '', toWarehouseId: '', quantity: 0 });
  };

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-3xl font-black text-slate-800 dark:text-slate-100 tracking-tight">Supply Chain & Logistics</h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">Coordinate regional inventory storage and node distribution.</p>
        </div>
        <div className="flex gap-4">
           <div className="flex bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-1 rounded-xl shadow-sm">
             {(['hubs', 'transfers'] as const).map(tab => (
               <button 
                 key={tab}
                 onClick={() => setActiveTab(tab)}
                 className={`px-6 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === tab ? 'bg-slate-900 text-white dark:bg-indigo-600' : 'text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'}`}
               >
                 {tab === 'hubs' ? 'Nodes' : 'Transfers'}
               </button>
             ))}
           </div>
           <button 
             onClick={() => activeTab === 'hubs' ? setIsModalOpen(true) : setIsTransferModalOpen(true)}
             className="bg-indigo-600 text-white px-8 py-3 rounded-2xl font-black text-sm shadow-xl hover:bg-indigo-700 transition-all flex items-center gap-2 active:scale-95"
           >
             <Plus size={18} /> {activeTab === 'hubs' ? 'New Hub' : 'Stock Move'}
           </button>
        </div>
      </div>

      {activeTab === 'hubs' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {warehouses.map(wh => {
            const usage = (wh.currentStock / wh.capacity) * 100;
            return (
              <div key={wh.id} className="bg-white dark:bg-slate-900 p-8 rounded-[3rem] border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all group overflow-hidden relative">
                <div className="flex items-start justify-between mb-8 relative z-10">
                  <div className="w-14 h-14 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 rounded-2xl flex items-center justify-center shadow-sm">
                    <WarehouseIcon size={28} />
                  </div>
                  <button className="p-2 text-slate-200 dark:text-slate-700 hover:text-indigo-600 transition-colors"><ArrowUpRight size={24} /></button>
                </div>
                
                <div className="relative z-10">
                   <h3 className="text-xl font-black text-slate-800 dark:text-white mb-1">{wh.name}</h3>
                   <div className="flex items-center gap-1.5 text-[10px] font-black text-slate-400 uppercase tracking-widest mb-8">
                     <MapPin size={12} className="text-indigo-400" /> {wh.location}
                   </div>

                   <div className="space-y-6">
                     <div className="flex justify-between items-end">
                       <div className="space-y-1">
                         <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Capacity Load</p>
                         <p className="text-3xl font-black text-slate-900 dark:text-white">{usage.toFixed(1)}%</p>
                       </div>
                       <div className="text-right">
                         <p className="text-[10px] font-bold text-slate-400 uppercase">{wh.currentStock.toLocaleString()} / {wh.capacity.toLocaleString()} Units</p>
                       </div>
                     </div>
                     
                     <div className="h-2.5 bg-slate-50 dark:bg-slate-800 rounded-full overflow-hidden shadow-inner">
                       <div 
                         className={`h-full rounded-full transition-all duration-1000 ${usage > 85 ? 'bg-rose-500' : usage > 65 ? 'bg-orange-500' : 'bg-emerald-500'}`}
                         style={{ width: `${usage}%` }}
                       />
                     </div>

                     <div className="grid grid-cols-2 gap-4 pt-6 border-t border-slate-50 dark:border-slate-800">
                       <div className="flex items-center gap-3">
                         <Package className="text-indigo-600" size={18} />
                         <div>
                            <p className="text-[9px] font-black text-slate-400 uppercase">Active SKUs</p>
                            <p className="text-xs font-black dark:text-white">124 Types</p>
                         </div>
                       </div>
                       <div className="flex items-center gap-3">
                         <History className="text-emerald-600" size={18} />
                         <div>
                            <p className="text-[9px] font-black text-slate-400 uppercase">Status</p>
                            <p className="text-xs font-black dark:text-white">Operational</p>
                         </div>
                       </div>
                     </div>
                   </div>
                </div>

                <div className="absolute top-[-20%] right-[-20%] w-64 h-64 bg-indigo-500/5 rounded-full blur-[80px] pointer-events-none group-hover:bg-indigo-500/10 transition-all duration-700"></div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="bg-white dark:bg-slate-900 rounded-[3rem] border border-slate-100 dark:border-slate-800 shadow-sm overflow-hidden flex flex-col min-h-[500px]">
           <div className="p-8 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50/50 dark:bg-slate-800/30">
              <div className="flex items-center gap-4">
                 <div className="w-12 h-12 bg-emerald-600 text-white rounded-2xl flex items-center justify-center shadow-lg">
                    <ArrowRightLeft size={24} />
                 </div>
                 <h3 className="font-black text-slate-800 dark:text-white uppercase tracking-widest text-sm">Inter-Node Transfer Log</h3>
              </div>
           </div>

           <div className="overflow-x-auto">
              <table className="w-full text-left">
                 <thead>
                    <tr className="bg-slate-50/20 dark:bg-slate-800/20">
                       <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Reference ID</th>
                       <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Item Description</th>
                       <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest text-center">Movement Path</th>
                       <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">Quantity</th>
                       <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">Status</th>
                    </tr>
                 </thead>
                 <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {transfers.length > 0 ? transfers.map(t => (
                      <tr key={t.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/50 transition-colors">
                        <td className="px-8 py-6 font-mono text-xs font-bold text-slate-400">{t.id}</td>
                        <td className="px-8 py-6">
                           <p className="font-black text-slate-800 dark:text-white text-sm">{t.productName}</p>
                           <p className="text-[10px] font-bold text-slate-400 uppercase">{new Date(t.date).toLocaleDateString()}</p>
                        </td>
                        <td className="px-8 py-6">
                           <div className="flex items-center justify-center gap-4">
                              <span className="text-[10px] font-black uppercase text-indigo-600 bg-indigo-50 dark:bg-indigo-900/30 px-3 py-1 rounded-full">{warehouses.find(w => w.id === t.fromWarehouseId)?.name || 'HUB_A'}</span>
                              <ArrowRight size={14} className="text-slate-300" />
                              <span className="text-[10px] font-black uppercase text-emerald-600 bg-emerald-50 dark:bg-emerald-900/30 px-3 py-1 rounded-full">{warehouses.find(w => w.id === t.toWarehouseId)?.name || 'HUB_B'}</span>
                           </div>
                        </td>
                        <td className="px-8 py-6 text-right font-black text-slate-800 dark:text-white">{t.quantity}</td>
                        <td className="px-8 py-6 text-right">
                           <span className={`px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest ${t.status === 'Completed' ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10' : 'bg-amber-50 text-amber-600 dark:bg-amber-500/10 animate-pulse'}`}>
                              {t.status}
                           </span>
                        </td>
                      </tr>
                    )) : (
                      <tr>
                        <td colSpan={5} className="py-24 text-center">
                           <div className="flex flex-col items-center opacity-30">
                              <History size={48} className="mb-4 text-slate-300" />
                              <p className="font-black text-slate-400 uppercase tracking-widest text-xs">No active transfer history</p>
                           </div>
                        </td>
                      </tr>
                    )}
                 </tbody>
              </table>
           </div>
        </div>
      )}

      {/* New Warehouse Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[150] flex items-center justify-center bg-slate-900/60 backdrop-blur-md p-4">
          <div className="bg-white dark:bg-slate-900 w-full max-w-lg rounded-[2.5rem] shadow-2xl overflow-hidden animate-in zoom-in duration-300">
            <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-indigo-600 text-white rounded-xl flex items-center justify-center"><Building2 size={20} /></div>
                <h3 className="font-black text-slate-800 dark:text-white">Register Regional Hub</h3>
              </div>
              <button onClick={() => setIsModalOpen(false)} className="p-2 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full"><X size={24} /></button>
            </div>
            <form onSubmit={handleAddWarehouse} className="p-8 space-y-6">
               <div className="space-y-4">
                 <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase ml-1 tracking-widest">Hub Name</label>
                    <input required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="wh-input" placeholder="e.g. Takoradi Node" />
                 </div>
                 <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase ml-1 tracking-widest">Location (Region)</label>
                    <input required value={formData.location} onChange={e => setFormData({...formData, location: e.target.value})} className="wh-input" placeholder="e.g. Western Region" />
                 </div>
                 <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase ml-1 tracking-widest">Storage Capacity (Units)</label>
                    <input required type="number" value={formData.capacity || ''} onChange={e => setFormData({...formData, capacity: Number(e.target.value)})} className="wh-input" placeholder="Max unit capacity" />
                 </div>
               </div>
               <button type="submit" className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-black text-xs uppercase shadow-xl hover:bg-indigo-700 transition-all active:scale-[0.98]">Confirm Deployment</button>
            </form>
          </div>
        </div>
      )}

      {/* Stock Transfer Modal */}
      {isTransferModalOpen && (
        <div className="fixed inset-0 z-[150] flex items-center justify-center bg-slate-900/60 backdrop-blur-md p-4">
          <div className="bg-white dark:bg-slate-900 w-full max-w-lg rounded-[2.5rem] shadow-2xl overflow-hidden animate-in zoom-in duration-300">
            <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-indigo-600 text-white rounded-xl flex items-center justify-center"><ArrowRightLeft size={20} /></div>
                <h3 className="font-black text-slate-800 dark:text-white">Inter-Node Transfer</h3>
              </div>
              <button onClick={() => setIsTransferModalOpen(false)} className="p-2 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full"><X size={24} /></button>
            </div>
            <form onSubmit={handleCreateTransfer} className="p-8 space-y-6">
               <div className="space-y-4">
                 <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase ml-1 tracking-widest">Select Catalog Item</label>
                    <select required value={transferData.productId} onChange={e => setTransferData({...transferData, productId: e.target.value})} className="wh-input">
                       <option value="">Select a product...</option>
                       {products.map(p => <option key={p.id} value={p.id}>{p.name} (SKU: {p.sku})</option>)}
                    </select>
                 </div>
                 <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                       <label className="text-[10px] font-black text-slate-400 uppercase ml-1 tracking-widest">From Node</label>
                       <select required value={transferData.fromWarehouseId} onChange={e => setTransferData({...transferData, fromWarehouseId: e.target.value})} className="wh-input">
                          <option value="">Source...</option>
                          {warehouses.map(w => <option key={w.id} value={w.id}>{w.name}</option>)}
                       </select>
                    </div>
                    <div className="space-y-2">
                       <label className="text-[10px] font-black text-slate-400 uppercase ml-1 tracking-widest">To Node</label>
                       <select required value={transferData.toWarehouseId} onChange={e => setTransferData({...transferData, toWarehouseId: e.target.value})} className="wh-input">
                          <option value="">Destination...</option>
                          {warehouses.map(w => <option key={w.id} value={w.id}>{w.name}</option>)}
                       </select>
                    </div>
                 </div>
                 <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase ml-1 tracking-widest">Quantity Move</label>
                    <input required type="number" value={transferData.quantity || ''} onChange={e => setTransferData({...transferData, quantity: Number(e.target.value)})} className="wh-input" placeholder="Units to move" />
                 </div>
               </div>
               <button type="submit" className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-black text-xs uppercase shadow-xl hover:bg-indigo-700 transition-all active:scale-[0.98]">Authorize Movement</button>
            </form>
          </div>
        </div>
      )}

      <style>{`
        .wh-input {
          width: 100%; background: #f8fafc; border: 1px solid #f1f5f9; border-radius: 1rem;
          padding: 0.875rem 1.25rem; font-size: 0.875rem; font-weight: 700; color: #1e293b;
          outline: none; transition: all 0.2s;
        }
        .dark .wh-input { background: #1e293b; border-color: #334155; color: #f1f5f9; }
        .wh-input:focus { border-color: #6366f1; box-shadow: 0 0 0 4px rgba(99, 102, 241, 0.05); }
      `}</style>
    </div>
  );
};