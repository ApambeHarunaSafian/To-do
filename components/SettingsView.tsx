
import React, { useState } from 'react';
import { 
  Save, Globe, Shield, Lock, UserCog, CheckCircle2, Building2, 
  MessageCircle, Sparkles, Layout, Megaphone, MapPin, 
  Settings as SettingsIcon, Package, BarChart3, Receipt, 
  Truck, LayoutDashboard, BrainCircuit, Undo2, Warehouse as WarehouseIcon,
  Users as CustomersIcon, Wand2, ClipboardList, Wallet, Banknote, Scale,
  Smartphone, Bell, Database, Key, History, UserSquare, Landmark, Percent, Zap,
  ShoppingCart, Share2, Copy, QrCode, ExternalLink
} from 'lucide-react';
import { SystemSettings, ViewState } from '../types';

interface SettingsViewProps {
  initialSettings: SystemSettings;
  onSave: (settings: SystemSettings) => void;
}

export const SettingsView: React.FC<SettingsViewProps> = ({ initialSettings, onSave }) => {
  const [localSettings, setLocalSettings] = useState<SystemSettings>(initialSettings);
  const [isSaving, setIsSaving] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [toastMsg, setToastMsg] = useState('System configuration updated!');
  const [activeTab, setActiveTab] = useState<'system' | 'governance' | 'storefront'>('system');

  const handleModuleToggle = (moduleId: ViewState) => {
    setLocalSettings(prev => ({
      ...prev,
      enabledModules: {
        ...prev.enabledModules,
        [moduleId]: !prev.enabledModules[moduleId]
      }
    }));
  };

  const handlePermissionToggle = (role: 'manager' | 'cashier', moduleId: ViewState) => {
    const key = role === 'manager' ? 'managerPermissions' : 'cashierPermissions';
    setLocalSettings(prev => ({
      ...prev,
      [key]: {
        ...prev[key],
        [moduleId]: !prev[key][moduleId]
      }
    }));
  };

  const handleChange = (key: keyof SystemSettings, value: any) => {
    setLocalSettings(prev => ({ ...prev, [key]: value }));
  };

  const handleSave = () => {
    setIsSaving(true);
    setTimeout(() => {
      onSave(localSettings);
      setIsSaving(false);
      setToastMsg('System configuration updated!');
      setShowToast(true);
      setTimeout(() => setShowToast(false), 3000);
    }, 1200);
  };

  const copyPublicLink = () => {
    const url = `https://geminipos.shop/${localSettings.businessName.toLowerCase().replace(/\s+/g, '-')}`;
    navigator.clipboard.writeText(url);
    setToastMsg('Storefront link copied to clipboard!');
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  const MODULES_LIST: { id: ViewState, label: string, icon: any, desc: string }[] = [
    { id: 'pos', label: 'Sales Terminal', icon: ShoppingCart, desc: 'The core checkout system.' },
    { id: 'inventory', label: 'Inventory', icon: Package, desc: 'Stock levels and product catalogs.' },
    { id: 'reports', label: 'Analytics', icon: BarChart3, desc: 'Sales trends and business reporting.' },
    { id: 'customers', label: 'Customer CRM', icon: CustomersIcon, desc: 'Database of registered clients.' },
    { id: 'credit-ledger', label: 'BNPL / Credit', icon: Wallet, desc: 'Manage debts and payments.' },
    { id: 'payroll', label: 'Staff Payroll', icon: Banknote, desc: 'Worker compensation and taxes.' },
    { id: 'pnl', label: 'P&L Statement', icon: Scale, desc: 'Financial health and margins.' },
    { id: 'expenses', label: 'Expense Tracker', icon: Receipt, desc: 'Operational cost logging.' },
    { id: 'purchases', label: 'Supply Chain', icon: Truck, desc: 'Incoming stock from suppliers.' },
    { id: 'warehouse', label: 'Warehousing', icon: WarehouseIcon, desc: 'Regional node storage info.' },
    { id: 'ai-assistant', label: 'AI Intelligence', icon: BrainCircuit, desc: 'Gemini-powered store insights.' },
    { id: 'board', label: 'Operations Board', icon: ClipboardList, desc: 'Task management for shop floors.' },
    { id: 'image-generator', label: 'Creative Studio', icon: Wand2, desc: 'AI-generated marketing assets.' },
    { id: 'storefront', label: 'Web Storefront', icon: Globe, desc: 'Public customer-facing website.' },
    { id: 'returns', label: 'Reversals', icon: Undo2, desc: 'Handle sales and purchase returns.' },
    { id: 'users', label: 'Staff Roster', icon: UserSquare, desc: 'Internal user management.' },
  ];

  const publicUrl = `https://geminipos.shop/${localSettings.businessName.toLowerCase().replace(/\s+/g, '-')}`;

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8 animate-in fade-in duration-500 pb-20">
      {showToast && (
        <div className="fixed top-20 right-8 z-[100] bg-emerald-600 text-white px-6 py-4 rounded-2xl shadow-2xl flex items-center gap-3 animate-in slide-in-from-right">
          <CheckCircle2 size={20} /><p className="font-bold text-sm">{toastMsg}</p>
        </div>
      )}

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-3xl font-black text-slate-800 dark:text-slate-100 tracking-tight">Admin Control Panel</h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm">Total system customization for authorized administrators.</p>
        </div>
        <div className="flex items-center gap-3">
           <div className="flex bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-1 rounded-xl shadow-sm">
             {(['system', 'governance', 'storefront'] as const).map(tab => (
               <button 
                 key={tab}
                 onClick={() => setActiveTab(tab)}
                 className={`px-6 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === tab ? 'bg-slate-900 text-white dark:bg-indigo-600' : 'text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'}`}
               >
                 {tab}
               </button>
             ))}
           </div>
           <button onClick={handleSave} disabled={isSaving} className="bg-indigo-600 text-white px-8 py-3 rounded-xl font-black text-sm hover:bg-indigo-700 shadow-xl transition-all flex items-center gap-2 active:scale-95 disabled:opacity-50">
             {isSaving ? <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <Save size={18} />}
             {isSaving ? 'Deploying...' : 'Save Settings'}
           </button>
        </div>
      </div>

      {activeTab === 'system' && (
        <div className="grid grid-cols-1 gap-6">
          <SettingsCard icon={<Building2 size={20} />} title="Core Identity">
             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Business Name</label>
                  <input type="text" value={localSettings.businessName} onChange={(e) => handleChange('businessName', e.target.value)} className="config-input" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Support WhatsApp</label>
                  <input type="text" value={localSettings.adminWhatsApp} onChange={(e) => handleChange('adminWhatsApp', e.target.value)} className="config-input" />
                </div>
             </div>
          </SettingsCard>

          <SettingsCard icon={<Landmark size={20} />} title="Financial Policy">
             <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Sales Tax (VAT %)</label>
                  <div className="relative">
                    <Percent className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={16} />
                    <input type="number" step="0.1" value={localSettings.taxRate} onChange={(e) => handleChange('taxRate', parseFloat(e.target.value))} className="config-input pl-11" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Base Currency</label>
                  <select value={localSettings.baseCurrency} onChange={(e) => handleChange('baseCurrency', e.target.value)} className="config-input">
                    <option>GHS (GH₵)</option><option>USD ($)</option><option>EUR (€)</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">System Language</label>
                  <select value={localSettings.primaryLanguage} onChange={(e) => handleChange('primaryLanguage', e.target.value)} className="config-input">
                    <option>English (Ghana)</option><option>English (US)</option><option>Twi</option>
                  </select>
                </div>
             </div>
          </SettingsCard>
        </div>
      )}

      {activeTab === 'governance' && (
        <div className="grid grid-cols-1 gap-8 animate-in slide-in-from-right duration-500">
           <div className="bg-indigo-600 rounded-[2.5rem] p-8 text-white relative overflow-hidden">
              <div className="relative z-10">
                 <div className="flex items-center gap-3 mb-4">
                    <Shield size={24} className="text-indigo-200" />
                    <h3 className="text-xl font-black uppercase tracking-tight">Module Governance</h3>
                 </div>
                 <p className="text-indigo-100 font-medium max-w-2xl leading-relaxed">
                   Deactivate modules to simplify the interface or prevent unauthorized use of advanced features. Disabled modules are hidden from all non-admin navigation.
                 </p>
              </div>
              <Zap className="absolute right-[-20px] bottom-[-20px] text-white/5" size={200} />
           </div>

           <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-6">
                 <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-2 flex items-center gap-2">
                   <LayoutDashboard size={14} /> Global Feature Toggles
                 </h4>
                 <div className="space-y-3">
                   {MODULES_LIST.map(mod => (
                     <GovernanceToggle 
                       key={mod.id}
                       icon={<mod.icon size={18} />}
                       label={mod.label}
                       desc={mod.desc}
                       active={localSettings.enabledModules[mod.id] !== false}
                       onToggle={() => handleModuleToggle(mod.id)}
                     />
                   ))}
                 </div>
              </div>

              <div className="space-y-6">
                 <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-2 flex items-center gap-2">
                   <UserCog size={14} /> Granular Role Access
                 </h4>
                 <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-[2.5rem] overflow-hidden">
                    <div className="p-6 border-b border-slate-50 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30">
                       <p className="text-xs font-black text-slate-800 dark:text-white uppercase tracking-widest">Manager Permissions</p>
                    </div>
                    <div className="p-6 grid grid-cols-2 gap-3">
                       {MODULES_LIST.filter(m => !['users', 'pnl', 'payroll'].includes(m.id)).map(mod => (
                          <button 
                            key={mod.id}
                            onClick={() => handlePermissionToggle('manager', mod.id)}
                            className={`flex items-center gap-2 p-3 rounded-xl border text-[10px] font-bold uppercase transition-all ${localSettings.managerPermissions[mod.id] ? 'bg-emerald-50 dark:bg-emerald-500/10 border-emerald-100 dark:border-emerald-800 text-emerald-600' : 'bg-slate-50 dark:bg-slate-800 border-transparent text-slate-400'}`}
                          >
                             <CheckCircle2 size={12} className={localSettings.managerPermissions[mod.id] ? 'opacity-100' : 'opacity-20'} />
                             {mod.label}
                          </button>
                       ))}
                    </div>
                    
                    <div className="p-6 border-y border-slate-50 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30">
                       <p className="text-xs font-black text-slate-800 dark:text-white uppercase tracking-widest">Cashier Permissions</p>
                    </div>
                    <div className="p-6 grid grid-cols-2 gap-3">
                       {MODULES_LIST.filter(m => ['pos', 'inventory', 'customers', 'credit-ledger'].includes(m.id)).map(mod => (
                          <button 
                            key={mod.id}
                            onClick={() => handlePermissionToggle('cashier', mod.id)}
                            className={`flex items-center gap-2 p-3 rounded-xl border text-[10px] font-bold uppercase transition-all ${localSettings.cashierPermissions[mod.id] ? 'bg-emerald-50 dark:bg-emerald-500/10 border-emerald-100 dark:border-emerald-800 text-emerald-600' : 'bg-slate-50 dark:bg-slate-800 border-transparent text-slate-400'}`}
                          >
                             <CheckCircle2 size={12} className={localSettings.cashierPermissions[mod.id] ? 'opacity-100' : 'opacity-20'} />
                             {mod.label}
                          </button>
                       ))}
                    </div>
                 </div>
              </div>
           </div>
        </div>
      )}

      {activeTab === 'storefront' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 animate-in slide-in-from-right duration-500">
           <div className="space-y-6">
              <SettingsCard icon={<Layout size={20} />} title="Hero Section">
                <div className="space-y-6">
                   <div className="space-y-2"><label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Headline</label><input type="text" value={localSettings.storefrontHeroTitle} onChange={(e) => handleChange('storefrontHeroTitle', e.target.value)} className="config-input" /></div>
                   <div className="space-y-2"><label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Subtitle</label><textarea value={localSettings.storefrontHeroSubtitle} onChange={(e) => handleChange('storefrontHeroSubtitle', e.target.value)} className="config-input h-24 resize-none" /></div>
                </div>
              </SettingsCard>
              <SettingsCard icon={<Megaphone size={20} />} title="Sales & Promotions">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                   <div className="space-y-2"><label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Promo Title</label><input type="text" value={localSettings.storefrontPromoTitle} onChange={(e) => handleChange('storefrontPromoTitle', e.target.value)} className="config-input" /></div>
                   <div className="space-y-2"><label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Promo Highlight</label><input type="text" value={localSettings.storefrontPromoHighlight} onChange={(e) => handleChange('storefrontPromoHighlight', e.target.value)} className="config-input" /></div>
                </div>
              </SettingsCard>
           </div>
           
           <div className="space-y-6">
              <SettingsCard icon={<Globe size={20} />} title="Public Deployment">
                 <div className="bg-slate-50 dark:bg-slate-800/50 p-6 rounded-[2rem] border border-slate-100 dark:border-slate-800 space-y-6">
                    <div className="flex items-center justify-between">
                       <div className="flex items-center gap-2">
                          <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                          <span className="text-[10px] font-black uppercase tracking-widest text-emerald-600 dark:text-emerald-400">Live & Synchronized</span>
                       </div>
                       <Share2 size={16} className="text-slate-300" />
                    </div>
                    
                    <div className="space-y-2">
                       <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Your Store Link</p>
                       <div className="flex gap-2">
                          <input readOnly value={publicUrl} className="config-input flex-1 truncate text-indigo-600 dark:text-indigo-400" />
                          <button 
                            onClick={copyPublicLink}
                            className="bg-indigo-600 text-white p-3 rounded-xl hover:bg-indigo-700 transition-all active:scale-95 shadow-lg shadow-indigo-200 dark:shadow-none"
                          >
                             <Copy size={18} />
                          </button>
                       </div>
                    </div>

                    <div className="flex items-center gap-6 pt-4 border-t border-slate-100 dark:border-slate-800">
                       <div className="w-24 h-24 bg-white p-2 rounded-xl shadow-md shrink-0">
                          <img 
                            src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(publicUrl)}`} 
                            alt="QR Code" 
                            className="w-full h-full object-contain" 
                          />
                       </div>
                       <div className="space-y-2">
                          <p className="text-xs font-bold text-slate-700 dark:text-slate-200">Share with customers</p>
                          <p className="text-[10px] text-slate-400 leading-relaxed font-medium">Download this QR code to place at your counter for instant customer access.</p>
                          <button className="text-[10px] font-black text-indigo-600 uppercase tracking-widest hover:underline flex items-center gap-1">
                             <QrCode size={12} /> Download Asset
                          </button>
                       </div>
                    </div>
                 </div>
              </SettingsCard>

              <SettingsCard icon={<MapPin size={20} />} title="Node Location">
                 <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Physical Store Address</label>
                    <textarea value={localSettings.storefrontLocation} onChange={(e) => handleChange('storefrontLocation', e.target.value)} className="config-input h-20 resize-none" />
                 </div>
              </SettingsCard>
           </div>
        </div>
      )}

      <style>{`
        .config-input {
          width: 100%; background: #f8fafc; border: 1px solid #f1f5f9; border-radius: 1rem;
          padding: 0.75rem 1.25rem; font-size: 0.875rem; font-weight: 700; color: #1e293b;
          outline: none; transition: all 0.2s;
        }
        .dark .config-input { background: #1e293b; border-color: #334155; color: #f1f5f9; }
        .config-input:focus { border-color: #6366f1; box-shadow: 0 0 0 4px rgba(99, 102, 241, 0.05); }
      `}</style>
    </div>
  );
};

const GovernanceToggle = ({ icon, label, desc, active, onToggle }: any) => (
  <div 
    onClick={onToggle}
    className={`p-4 bg-white dark:bg-slate-900 border rounded-[2rem] flex items-center justify-between cursor-pointer group transition-all ${active ? 'border-indigo-100 dark:border-indigo-900 shadow-sm' : 'border-transparent opacity-60 grayscale'}`}
  >
     <div className="flex items-center gap-4">
        <div className={`w-10 h-10 rounded-2xl flex items-center justify-center transition-colors ${active ? 'bg-indigo-600 text-white shadow-lg' : 'bg-slate-100 dark:bg-slate-800 text-slate-400'}`}>
           {icon}
        </div>
        <div>
           <p className={`text-xs font-black uppercase tracking-tight ${active ? 'text-slate-800 dark:text-white' : 'text-slate-400'}`}>{label}</p>
           <p className="text-[10px] font-medium text-slate-400 leading-tight">{desc}</p>
        </div>
     </div>
     <div className={`w-10 h-5 rounded-full relative transition-all ${active ? 'bg-indigo-600' : 'bg-slate-200 dark:bg-slate-700'}`}>
        <div className={`absolute top-1 w-3 h-3 bg-white rounded-full transition-all ${active ? 'translate-x-6' : 'translate-x-1'}`} />
     </div>
  </div>
);

const SettingsCard = ({ icon, title, children }: any) => (
  <div className="bg-white dark:bg-slate-900 p-8 rounded-[2.5rem] border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-md transition-all">
    <div className="flex items-center gap-3 mb-8">
      <div className="w-10 h-10 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 rounded-xl flex items-center justify-center shadow-sm">{icon}</div>
      <h3 className="font-black text-slate-800 dark:text-slate-100 tracking-tight uppercase text-sm tracking-widest">{title}</h3>
    </div>
    {children}
  </div>
);
