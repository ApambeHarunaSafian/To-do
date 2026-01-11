
import React, { useMemo, useState } from 'react';
import { Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ComposedChart, Bar, Line } from 'recharts';
import { DollarSign, ShoppingBag, Package, AlertTriangle, ArrowRight, TrendingUp, History, BrainCircuit, ListTodo, Wallet, CreditCard, ShoppingCart, Printer, Target, BarChart4, Globe, ExternalLink, ShieldCheck, Banknote, Undo2 } from 'lucide-react';
import { Product, Transaction, ViewState, ShopTask, Customer } from '../types';

interface DashboardViewProps {
  transactions: Transaction[];
  products: Product[];
  tasks: ShopTask[];
  setView: (view: ViewState) => void;
  customers?: Customer[];
  businessName: string;
}

export const DashboardView: React.FC<DashboardViewProps> = ({ transactions, products, tasks, setView, customers = [], businessName }) => {
  const [printTx, setPrintTx] = useState<Transaction | null>(null);

  const stats = useMemo(() => {
    const today = new Date().toLocaleDateString();
    const todayTrans = transactions.filter(t => new Date(t.timestamp).toLocaleDateString() === today && !t.isSettlement);
    const todayRevenue = todayTrans.reduce((sum, t) => sum + t.total, 0);
    const todayCost = todayTrans.reduce((sum, t) => sum + t.items.reduce((itemSum, item) => itemSum + ((item.costPrice || 0) * item.quantity), 0), 0);
    const allSalesTrans = transactions.filter(t => !t.isSettlement);
    const totalSalesAllTime = allSalesTrans.reduce((sum, t) => sum + t.total, 0);
    const totalCostAllTime = allSalesTrans.reduce((sum, t) => sum + t.items.reduce((itemSum, item) => itemSum + ((item.costPrice || 0) * item.quantity), 0), 0);
    const totalDebt = customers.reduce((sum, c) => sum + (c.creditBalance || 0), 0);
    const last7Days = Array.from({ length: 7 }, (_, i) => { const d = new Date(); d.setDate(d.getDate() - i); return d.toLocaleDateString(); }).reverse();
    const chartData = last7Days.map(date => {
      const dailySales = transactions.filter(t => new Date(t.timestamp).toLocaleDateString() === date && !t.isSettlement);
      return { name: date.split('/').slice(0, 2).join('/'), revenue: dailySales.reduce((sum, t) => sum + t.total, 0), orders: dailySales.length };
    });
    const debtors = customers.filter(c => c.creditBalance > 0).sort((a, b) => b.creditBalance - a.creditBalance).slice(0, 4);
    return { todayRevenue, todayCost, totalSalesAllTime, totalCostAllTime, todayOrders: todayTrans.length, totalDebt, chartData, debtors, recentTransactions: [...transactions].sort((a, b) => b.timestamp - a.timestamp).slice(0, 5), lowStockProducts: products.filter(p => p.stock <= 5).slice(0, 4) };
  }, [transactions, products, tasks, customers]);

  const handlePrint = (tx: Transaction) => {
    setPrintTx(tx);
    setTimeout(() => { window.print(); setPrintTx(null); }, 100);
  };

  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto space-y-8 animate-in fade-in duration-500">
      {/* Visual Identity Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-3xl font-black text-slate-800 dark:text-slate-100 tracking-tight">Mission Control</h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">Real-time store management and operational steering.</p>
        </div>
        <div className="flex items-center gap-3">
           <div className="hidden sm:flex bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest border border-emerald-100 dark:border-emerald-800 items-center gap-2">
             <ShieldCheck size={14} /> Node Active
           </div>
           <button onClick={() => setView('pos')} className="bg-indigo-600 text-white px-8 py-3 rounded-2xl font-black text-sm shadow-xl shadow-indigo-100 dark:shadow-none hover:bg-indigo-700 transition-all flex items-center justify-center gap-2 active:scale-95">
            <ShoppingCart size={18} /> New Transaction
          </button>
        </div>
      </div>

      {/* Quick Launch Hub */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        <LaunchCard onClick={() => setView('pos')} label="Terminal" icon={<ShoppingCart size={24} />} color="bg-indigo-600" desc="Checkout items" />
        <LaunchCard onClick={() => setView('inventory')} label="Inventory" icon={<Package size={24} />} color="bg-slate-900" desc="Track stock" />
        <LaunchCard onClick={() => setView('pnl')} label="P&L" icon={<TrendingUp size={24} />} color="bg-emerald-600" desc="View margins" />
        <LaunchCard onClick={() => setView('credit-ledger')} label="Credit" icon={<Wallet size={24} />} color="bg-rose-600" desc="Manage debt" />
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6">
        <SummaryCard label="Today's Sales" value={`GH₵${stats.todayRevenue.toLocaleString()}`} icon={<DollarSign size={20} />} bg="bg-emerald-50 dark:bg-emerald-500/10" text="text-emerald-600" />
        <SummaryCard label="BNPL Receivables" value={`GH₵${stats.totalDebt.toLocaleString()}`} icon={<Wallet size={20} />} bg="bg-rose-50 dark:bg-rose-500/10" text="text-rose-600" />
        <SummaryCard label="Daily Count" value={stats.todayOrders.toString()} icon={<ShoppingBag size={20} />} bg="bg-indigo-50 dark:bg-indigo-500/10" text="text-indigo-600" />
        <SummaryCard label="Node Value" value={`GH₵${(stats.totalSalesAllTime / 1000).toFixed(1)}k`} icon={<Target size={20} />} bg="bg-slate-100 dark:bg-slate-800" text="text-slate-600" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-white dark:bg-slate-900 p-8 rounded-[3rem] border border-slate-100 dark:border-slate-800 shadow-sm transition-colors overflow-hidden relative group">
            <h3 className="font-black text-slate-800 dark:text-slate-100 flex items-center gap-2 mb-8 uppercase tracking-widest text-xs">
              <TrendingUp size={18} className="text-indigo-600" /> Revenue Stream Forecast
            </h3>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart data={stats.chartData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="currentColor" className="text-slate-100 dark:text-slate-800" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 9, fontWeight: 900, fill: 'currentColor'}} className="text-slate-400 uppercase" />
                  <YAxis axisLine={false} tickLine={false} tick={{fontSize: 9, fontWeight: 900, fill: 'currentColor'}} className="text-slate-400" hide={window.innerWidth < 640} />
                  <Tooltip contentStyle={{borderRadius: '24px', border: 'none', boxShadow: '0 25px 50px -12px rgb(0 0 0 / 0.25)', backgroundColor: '#1e293b', color: '#fff'}} />
                  <Area type="monotone" dataKey="revenue" stroke="#6366f1" strokeWidth={4} fill="#6366f1" fillOpacity={0.05} />
                </ComposedChart>
              </ResponsiveContainer>
            </div>
            <div className="absolute top-[-20%] right-[-10%] w-64 h-64 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none group-hover:bg-indigo-500/10 transition-all duration-700"></div>
          </div>

          <div className="bg-white dark:bg-slate-900 p-8 rounded-[3rem] border border-slate-100 dark:border-slate-800 shadow-sm transition-colors">
            <div className="flex items-center justify-between mb-8">
              <h3 className="font-black text-slate-800 dark:text-slate-100 flex items-center gap-2 uppercase tracking-widest text-xs"><History size={18} className="text-indigo-600" /> Node Event Log</h3>
              <button onClick={() => setView('reports')} className="text-indigo-600 dark:text-indigo-400 text-[10px] font-black uppercase tracking-[0.2em] hover:underline transition-all">Full Archives</button>
            </div>
            <div className="space-y-4">
              {stats.recentTransactions.map(tx => (
                <div key={tx.id} className="flex items-center justify-between p-4 bg-slate-50/50 dark:bg-slate-800/50 rounded-2xl group hover:bg-slate-100 dark:hover:bg-slate-800 transition-all cursor-pointer">
                  <div className="flex items-center gap-4 min-w-0">
                    <div className="w-10 h-10 rounded-xl bg-white dark:bg-slate-700 flex items-center justify-center shadow-sm text-lg shrink-0">
                       {tx.isSettlement ? '🤝' : tx.paymentMethod === 'Card' ? '💳' : tx.paymentMethod === 'Cash' ? '💵' : '🕒'}
                    </div>
                    <div className="min-w-0">
                      <p className="font-black text-xs text-slate-800 dark:text-slate-100 truncate uppercase tracking-tight">{tx.id}</p>
                      <p className="text-[9px] text-slate-400 font-bold uppercase">{new Date(tx.timestamp).toLocaleTimeString()}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <p className={`font-black text-sm whitespace-nowrap ${tx.isSettlement ? 'text-emerald-600' : 'text-indigo-600 dark:text-indigo-400'}`}>
                      {tx.isSettlement ? '+' : ''}GH₵{tx.total.toFixed(2)}
                    </p>
                    <button onClick={() => handlePrint(tx)} className="p-2 text-slate-300 hover:text-indigo-600 transition-colors opacity-0 group-hover:opacity-100"><Printer size={16} /></button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-8">
          <div className="bg-indigo-600 p-8 rounded-[3rem] text-white shadow-2xl relative overflow-hidden group">
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-6">
                <BrainCircuit size={20} className="text-indigo-200" />
                <span className="text-[10px] font-black uppercase tracking-[0.3em] text-indigo-200">Neural Engine</span>
              </div>
              <p className="text-lg font-bold leading-tight mb-4 group-hover:translate-x-1 transition-transform duration-500">Inventory Alert: 3 high-turnover items reaching critical levels.</p>
              <button onClick={() => setView('ai-assistant')} className="bg-white/10 hover:bg-white/20 w-full py-4 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-2 border border-white/10">Launch Strategic Hub <ArrowRight size={16} /></button>
            </div>
            <div className="absolute top-[-20%] right-[-20%] w-64 h-64 bg-indigo-500 rounded-full blur-3xl opacity-50 group-hover:scale-125 transition-transform duration-1000"></div>
          </div>

          <div className="bg-white dark:bg-slate-900 p-8 rounded-[3rem] border border-slate-100 dark:border-slate-800 shadow-sm transition-colors">
            <h3 className="font-black text-slate-800 dark:text-slate-100 text-xs uppercase tracking-widest flex items-center gap-2 mb-6"><AlertTriangle size={18} className="text-orange-500" /> Priority Stock</h3>
            <div className="space-y-4">
              {stats.lowStockProducts.map(p => (
                <div key={p.id} className="flex items-center gap-4 group">
                  <div className="w-12 h-12 rounded-2xl bg-slate-50 dark:bg-slate-800 overflow-hidden shrink-0 border border-slate-100 dark:border-slate-700"><img src={p.image} className="w-full h-full object-cover group-hover:scale-110 transition-all" /></div>
                  <div className="flex-1 min-w-0"><p className="font-bold text-xs text-slate-800 dark:text-slate-200 truncate">{p.name}</p><p className="text-[9px] font-black text-rose-500 uppercase">{p.stock} units remain</p></div>
                  <button onClick={() => setView('inventory')} className="p-2 bg-slate-50 dark:bg-slate-800 rounded-lg text-slate-300 hover:text-indigo-600 transition-colors"><ArrowRight size={14}/></button>
                </div>
              ))}
              {stats.lowStockProducts.length === 0 && <p className="text-center text-[10px] font-black text-slate-400 uppercase py-4">Stock health is nominal</p>}
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 p-8 rounded-[3rem] border border-slate-100 dark:border-slate-800 shadow-sm">
             <div className="flex items-center justify-between mb-6">
                <h3 className="font-black text-slate-800 dark:text-slate-100 text-xs uppercase tracking-widest flex items-center gap-2"><Undo2 size={18} className="text-indigo-600" /> Reversals</h3>
                <span className="text-[10px] font-black text-slate-400">Total: 0</span>
             </div>
             <p className="text-xs text-slate-400 font-medium leading-relaxed mb-6">Process customer refunds or supplier inventory returns from the centralized module.</p>
             <button onClick={() => setView('returns')} className="w-full py-3.5 bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-indigo-50 hover:text-indigo-600 transition-all border border-transparent hover:border-indigo-100">Open Reversal Engine</button>
          </div>
        </div>
      </div>

      {printTx && (
        <div id="receipt-printable-area" className="hidden print:block printable-area">
          <div className="receipt-container">
            <div className="text-center mb-4">
              <h1 className="text-lg font-bold uppercase tracking-tight">{businessName}</h1>
              <p className="text-sm">Verified Transaction Record</p>
              <div className="border-b border-black border-dashed my-2"></div>
            </div>
            <div className="mb-4 text-[11px] leading-tight space-y-1">
              <p><span className="font-bold">ID:</span> {printTx.id}</p>
              <p><span className="font-bold">DATE:</span> {new Date(printTx.timestamp).toLocaleString()}</p>
              <p><span className="font-bold">PAYMENT:</span> {printTx.paymentMethod}</p>
            </div>
            <div className="border-b border-black border-dashed mb-2"></div>
            <div className="space-y-1 text-[11px]">
              {printTx.items.length > 0 ? printTx.items.map((item, idx) => (
                <div key={idx} className="flex justify-between items-start gap-4">
                  <span className="flex-1 truncate">{item.quantity}x {item.name}</span>
                  <span className="font-mono">{(item.price * item.quantity).toFixed(2)}</span>
                </div>
              )) : <div className="text-center py-2 font-bold uppercase italic">Debt Settlement Payment</div>}
            </div>
            <div className="border-b border-black border-dashed my-2"></div>
            <div className="flex justify-between font-bold text-base mt-1 pt-1 border-t border-black border-double">
              <span>TOTAL (GHS)</span>
              <span className="font-mono">₵{printTx.total.toFixed(2)}</span>
            </div>
            <div className="text-center mt-10">
              <img src={`https://bwipjs-api.metafloor.com/?bcid=code128&text=${printTx.id}&scale=1&rotate=N&includetext=false`} alt="Barcode" className="h-10 w-auto mt-4 mx-auto" />
              <p className="text-[9px] mt-2 opacity-50 uppercase font-bold tracking-widest">{printTx.id}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const LaunchCard: React.FC<{ label: string; icon: React.ReactNode; color: string; desc: string; onClick: () => void }> = ({ label, icon, color, desc, onClick }) => (
  <button onClick={onClick} className="flex flex-col items-start p-6 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-[2.5rem] shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all group text-left">
    <div className={`w-14 h-14 ${color} text-white rounded-[1.5rem] flex items-center justify-center mb-6 shadow-lg transition-transform group-hover:scale-110 group-hover:rotate-3`}>{icon}</div>
    <h4 className="text-lg font-black text-slate-800 dark:text-white leading-none mb-2">{label}</h4>
    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{desc}</p>
  </button>
);

const SummaryCard: React.FC<{ label: string; value: string; icon: React.ReactNode; bg: string; text: string }> = ({ label, value, icon, bg, text }) => (
  <div className="p-6 rounded-[2.5rem] bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-sm flex flex-col items-center text-center transition-all hover:shadow-md">
    <div className={`w-12 h-12 ${bg} ${text} rounded-2xl flex items-center justify-center mb-4 shrink-0`}>{icon}</div>
    <p className="text-[9px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-[0.2em] mb-1 truncate w-full">{label}</p>
    <p className="text-lg md:text-2xl font-black text-slate-800 dark:text-slate-100 tracking-tighter truncate w-full">{value}</p>
  </div>
);
