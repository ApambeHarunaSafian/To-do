import React, { useState, useEffect, useMemo } from 'react';
import { 
  Product, Customer, CartItem, Transaction, ShopTask, ViewState, SystemSettings, User, Expense, Purchase, AppReturn, PayrollRecord, UserRole, Warehouse, StockTransfer
} from './types';
import { INITIAL_PRODUCTS } from './constants';
import { DashboardView } from './components/DashboardView';
import { POSView } from './components/POSView';
import { InventoryView } from './components/InventoryView';
import { ReportsView } from './components/ReportsView';
import { AIAssistantView } from './components/AIAssistantView';
import { BoardView } from './components/BoardView';
import { CustomersView } from './components/CustomersView';
import { WarehouseView } from './components/WarehouseView';
import { ExpensesView } from './components/ExpensesView';
import { PurchasesView } from './components/PurchasesView';
import { UsersView } from './components/UsersView';
import { ReturnsView } from './components/ReturnsView';
import { PnLView } from './components/PnLView';
import { ProfileView } from './components/ProfileView';
import { SettingsView } from './components/SettingsView';
import { ImageGeneratorView } from './components/ImageGeneratorView';
import { CreditLedgerView } from './components/CreditLedgerView';
import { PayrollView } from './components/PayrollView';
import { StorefrontView } from './components/StorefrontView';
import { ProjectEstimatorView } from './components/ProjectEstimatorView';
import { LoginView } from './components/LoginView';
import { 
  LayoutDashboard, ShoppingCart, Package, BarChart3, BrainCircuit, 
  ClipboardList, Users as UsersIcon, Warehouse as WarehouseIcon, 
  Receipt, Truck, Undo2, Scale, UserCircle, Banknote,
  Settings, Wand2, LogOut, Menu, X, MoreHorizontal, Wallet, Wifi, WifiOff, AlertCircle,
  Sun, Moon, Zap, Globe, Calculator, Search, ChevronRight, Cloud, ShieldCheck
} from 'lucide-react';

const MOCK_USERS: User[] = [
  { id: 'u-1', name: 'Alhaja S. Admin', email: 'alhajabusafian@gmail.com', role: 'Admin', status: 'Active', avatar: 'https://ui-avatars.com/api/?name=Alhaja+Admin&background=6366f1&color=fff', password: '12345678' },
  { id: 'u-2', name: 'Sarah Mensah', email: 'sarah.m@geminipos.com', role: 'Cashier', status: 'Active', avatar: 'https://i.pravatar.cc/150?u=sarah', password: 'cashier123' }
];

const INITIAL_CUSTOMERS: Customer[] = [
  { id: 'c-1', name: 'Kwame Mensah', phone: '+233 24 123 4567', email: 'kwame@ghana.com', totalSpent: 450, creditBalance: 120, lastVisit: Date.now() - 86400000 },
  { id: 'c-2', name: 'Ama Serwaa', phone: '+233 50 987 6543', email: 'ama@ghana.com', totalSpent: 1200, creditBalance: 0, lastVisit: Date.now() - 172800000 }
];

const INITIAL_WAREHOUSES: Warehouse[] = [
  { id: 'w-1', name: 'Accra Central Hub', location: 'Greater Accra', capacity: 10000, currentStock: 2500 },
  { id: 'w-2', name: 'Kumasi Distribution', location: 'Ashanti Region', capacity: 8000, currentStock: 1200 }
];

const STORAGE_KEYS = {
  PRODUCTS: 'pos_products',
  CUSTOMERS: 'pos_customers',
  TRANSACTIONS: 'pos_transactions',
  TASKS: 'pos_tasks',
  EXPENSES: 'pos_expenses',
  PURCHASES: 'pos_purchases',
  USERS: 'pos_users',
  RETURNS: 'pos_returns',
  SETTINGS: 'pos_settings',
  THEME: 'pos_theme',
  PAYROLL: 'pos_payroll',
  AUTH: 'pos_auth_session',
  WAREHOUSES: 'pos_warehouses',
  TRANSFERS: 'pos_transfers'
};

const APP_VERSION = "v1.0.0-STABLE";

const safeParse = (key: string, fallback: any) => {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch (e) {
    return fallback;
  }
};

const App: React.FC = () => {
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [currentUser, setCurrentUser] = useState<User | null>(() => safeParse(STORAGE_KEYS.AUTH, null));
  const [view, setView] = useState<ViewState>('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => safeParse(STORAGE_KEYS.THEME, false));
  const [navSearch, setNavSearch] = useState('');

  const [products, setProducts] = useState<Product[]>(() => safeParse(STORAGE_KEYS.PRODUCTS, INITIAL_PRODUCTS));
  const [customers, setCustomers] = useState<Customer[]>(() => safeParse(STORAGE_KEYS.CUSTOMERS, INITIAL_CUSTOMERS));
  const [cart, setCart] = useState<CartItem[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>(() => safeParse(STORAGE_KEYS.TRANSACTIONS, []));
  const [tasks, setTasks] = useState<ShopTask[]>(() => safeParse(STORAGE_KEYS.TASKS, []));
  const [expenses, setExpenses] = useState<Expense[]>(() => safeParse(STORAGE_KEYS.EXPENSES, []));
  const [purchases, setPurchases] = useState<Purchase[]>(() => safeParse(STORAGE_KEYS.PURCHASES, []));
  const [users, setUsers] = useState<User[]>(() => safeParse(STORAGE_KEYS.USERS, MOCK_USERS));
  const [returns, setReturns] = useState<AppReturn[]>(() => safeParse(STORAGE_KEYS.RETURNS, []));
  const [payroll, setPayroll] = useState<PayrollRecord[]>(() => safeParse(STORAGE_KEYS.PAYROLL, []));
  const [warehouses, setWarehouses] = useState<Warehouse[]>(() => safeParse(STORAGE_KEYS.WAREHOUSES, INITIAL_WAREHOUSES));
  const [transfers, setTransfers] = useState<StockTransfer[]>(() => safeParse(STORAGE_KEYS.TRANSFERS, []));

  const [settings, setSettings] = useState<SystemSettings>(() => safeParse(STORAGE_KEYS.SETTINGS, {
    businessName: 'GeminiPOS Pro',
    adminWhatsApp: '0248074898',
    taxRate: 8,
    baseCurrency: 'GHS (GH₵)',
    primaryLanguage: 'English (Ghana)',
    allowTransactionDeletion: false,
    lockSystemCurrency: true,
    enabledModules: {
      dashboard: true, pos: true, inventory: true, reports: true, 'ai-assistant': true, 
      board: true, customers: true, warehouse: true, expenses: true, purchases: true, 
      users: true, returns: true, pnl: true, profile: true, settings: true, 
      'image-generator': true, 'credit-ledger': true, payroll: true, storefront: true,
      'project-estimator': true
    },
    managerPermissions: {
      reports: true, inventory: true, customers: true, warehouse: true, 
      expenses: true, purchases: true, users: true, pnl: true, returns: true,
      'project-estimator': true
    },
    cashierPermissions: {
      pos: true, inventory: true, customers: true, 'credit-ledger': true
    },
    storefrontHeroTitle: 'Shop The Future Now.',
    storefrontHeroSubtitle: 'Experience a new standard of retail.',
    storefrontPromoBanner: 'Free Shipping this weekend!',
    storefrontLocation: 'Accra Gateway Node, Ghana',
    storefrontInstagram: '', storefrontFacebook: '', storefrontTwitter: '',
    storefrontPromoTitle: 'Seasonal Clearance', storefrontPromoHighlight: 'Up to 40% Off.',
    storefrontPromoDesc: 'Refresh your inventory now.'
  }));

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  useEffect(() => { document.title = `${settings.businessName} | Retail Intelligence`; }, [settings.businessName]);
  useEffect(() => { localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(products)); }, [products]);
  useEffect(() => { localStorage.setItem(STORAGE_KEYS.CUSTOMERS, JSON.stringify(customers)); }, [customers]);
  useEffect(() => { localStorage.setItem(STORAGE_KEYS.TRANSACTIONS, JSON.stringify(transactions)); }, [transactions]);
  useEffect(() => { localStorage.setItem(STORAGE_KEYS.TASKS, JSON.stringify(tasks)); }, [tasks]);
  useEffect(() => { localStorage.setItem(STORAGE_KEYS.EXPENSES, JSON.stringify(expenses)); }, [expenses]);
  useEffect(() => { localStorage.setItem(STORAGE_KEYS.PURCHASES, JSON.stringify(purchases)); }, [purchases]);
  useEffect(() => { localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users)); }, [users]);
  useEffect(() => { localStorage.setItem(STORAGE_KEYS.RETURNS, JSON.stringify(returns)); }, [returns]);
  useEffect(() => { localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings)); }, [settings]);
  useEffect(() => { localStorage.setItem(STORAGE_KEYS.PAYROLL, JSON.stringify(payroll)); }, [payroll]);
  useEffect(() => { localStorage.setItem(STORAGE_KEYS.WAREHOUSES, JSON.stringify(warehouses)); }, [warehouses]);
  useEffect(() => { localStorage.setItem(STORAGE_KEYS.TRANSFERS, JSON.stringify(transfers)); }, [transfers]);
  
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.THEME, JSON.stringify(isDarkMode));
    if (isDarkMode) document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
  }, [isDarkMode]);

  const handleLogin = (user: User, persistent: boolean) => {
    setCurrentUser(user);
    if (persistent) localStorage.setItem(STORAGE_KEYS.AUTH, JSON.stringify(user));
    else localStorage.removeItem(STORAGE_KEYS.AUTH);
  };

  const handleLogout = () => { setCurrentUser(null); localStorage.removeItem(STORAGE_KEYS.AUTH); };

  const saveTransaction = (transaction: Transaction) => {
    setTransactions(prev => [transaction, ...prev]);
    if (!transaction.isSettlement) {
      setProducts(prev => prev.map(p => {
        const itemInCart = transaction.items.find(i => i.id === p.id);
        return itemInCart ? { ...p, stock: p.stock - itemInCart.quantity } : p;
      }));
    }
    if (transaction.customerId) {
      setCustomers(prev => prev.map(c => c.id === transaction.customerId ? {
        ...c,
        totalSpent: transaction.isSettlement ? c.totalSpent : c.totalSpent + transaction.total,
        creditBalance: transaction.paymentMethod === 'Credit' ? c.creditBalance + transaction.total : (transaction.isSettlement ? Math.max(0, c.creditBalance - transaction.total) : c.creditBalance),
        lastVisit: Date.now()
      } : c));
    }
  };

  const hasAccess = (targetView: ViewState): boolean => {
    if (!currentUser) return false;
    if (targetView === 'profile' || targetView === 'dashboard') return true;
    if (targetView === 'settings' && currentUser.role !== 'Admin') return false;
    if (settings.enabledModules[targetView] === false) return false;
    if (currentUser.role === 'Admin') return true;
    if (currentUser.role === 'Manager') return !!settings.managerPermissions[targetView];
    if (currentUser.role === 'Cashier') return !!settings.cashierPermissions[targetView];
    return false;
  };

  const addQuickCustomer = (name: string, phone: string) => {
    const newId = `c-${Date.now()}`;
    setCustomers(prev => [...prev, { id: newId, name, phone, email: '', totalSpent: 0, creditBalance: 0, lastVisit: Date.now() }]);
    return newId;
  };

  const navGroups = [
    { name: 'Core Retail', items: ['dashboard', 'pos', 'storefront', 'reports'] },
    { name: 'Supply Chain', items: ['inventory', 'warehouse', 'returns', 'purchases'] },
    { name: 'Financials', items: ['pnl', 'credit-ledger', 'expenses'] },
    { name: 'People & Teams', items: ['customers', 'users', 'payroll'] },
    { name: 'Intelligence', items: ['ai-assistant', 'image-generator', 'project-estimator', 'board'] }
  ];

  const allNavItemsMap = {
    dashboard: { label: 'Dashboard', icon: LayoutDashboard },
    pos: { label: 'Terminal', icon: ShoppingCart },
    reports: { label: 'Analytics', icon: BarChart3 },
    storefront: { label: 'Web Shop', icon: Globe },
    inventory: { label: 'Inventory', icon: Package },
    warehouse: { label: 'Storage', icon: WarehouseIcon },
    returns: { label: 'Reversals', icon: Undo2 },
    purchases: { label: 'Orders', icon: Truck },
    pnl: { label: 'P&L Statement', icon: Scale },
    'credit-ledger': { label: 'BNPL Ledger', icon: Wallet },
    expenses: { label: 'Expense Log', icon: Receipt },
    customers: { label: 'Directory', icon: UsersIcon },
    users: { label: 'Staff Roster', icon: UserCircle },
    payroll: { label: 'Payroll', icon: Banknote },
    'ai-assistant': { label: 'AI Strategy', icon: BrainCircuit },
    'image-generator': { label: 'Creative', icon: Wand2 },
    'project-estimator': { label: 'Project Calc', icon: Calculator },
    board: { label: 'Operations', icon: ClipboardList }
  };

  const renderView = () => {
    if (!hasAccess(view) && view !== 'dashboard' && view !== 'profile') {
      return <DashboardView transactions={transactions} products={products} tasks={tasks} setView={setView} customers={customers} businessName={settings.businessName} />;
    }
    switch (view) {
      case 'dashboard': return <DashboardView transactions={transactions} products={products} tasks={tasks} setView={setView} customers={customers} businessName={settings.businessName} />;
      case 'pos': return <POSView products={products} customers={customers} cart={cart} addToCart={p => setCart(prev => { const ex = prev.find(i => i.id === p.id); return ex ? prev.map(i => i.id === p.id ? {...i, quantity: i.quantity+1} : i) : [...prev, {...p, quantity: 1}] })} updateQuantity={(id, delta) => setCart(prev => prev.map(i => i.id === id ? { ...i, quantity: Math.max(1, i.quantity + delta) } : i))} removeFromCart={id => setCart(prev => prev.filter(i => i.id !== id))} onCheckout={saveTransaction} clearCart={() => setCart([])} onQuickAddCustomer={(name, phone) => addQuickCustomer(name, phone)} businessName={settings.businessName} />;
      case 'inventory': return <InventoryView products={products} setProducts={setProducts} userRole={currentUser?.role} isOnline={isOnline} />;
      case 'customers': return <CustomersView customers={customers} setCustomers={setCustomers} transactions={transactions} onSettleDebt={(id, amt, met) => saveTransaction({ id: `PAY-${Date.now().toString().slice(-6)}`, timestamp: Date.now(), items: [], total: amt, tax: 0, discount: 0, paymentMethod: met, customerId: id, isSettlement: true })} />;
      case 'credit-ledger': return <CreditLedgerView customers={customers} setCustomers={setCustomers} transactions={transactions} onSettleDebt={(id, amt, met) => saveTransaction({ id: `PAY-${Date.now().toString().slice(-6)}`, timestamp: Date.now(), items: [], total: amt, tax: 0, discount: 0, paymentMethod: met, customerId: id, isSettlement: true })} businessName={settings.businessName} />;
      case 'reports': return <ReportsView transactions={transactions} businessName={settings.businessName} />;
      case 'ai-assistant': return <AIAssistantView products={products} transactions={transactions} isOnline={isOnline} />;
      case 'warehouse': return <WarehouseView warehouses={warehouses} setWarehouses={setWarehouses} products={products} transfers={transfers} onAddTransfer={t => setTransfers(prev => [t, ...prev])} onUpdateTransfer={up => setTransfers(prev => prev.map(t => t.id === up.id ? up : t))} />;
      case 'expenses': return <ExpensesView expenses={expenses} onAddExpense={e => setExpenses(prev => [e, ...prev])} onUpdateExpense={up => setExpenses(prev => prev.map(e => e.id === up.id ? up : e))} onDeleteExpense={id => setExpenses(prev => prev.filter(e => e.id !== id))} />;
      case 'purchases': return <PurchasesView purchases={purchases} onAddPurchase={p => setPurchases(prev => [p, ...prev])} />;
      case 'users': return <UsersView users={users} setUsers={setUsers} settings={settings} onSaveSettings={setSettings} isAdmin={currentUser?.role === 'Admin'} />;
      case 'returns': return <ReturnsView returns={returns} transactions={transactions} purchases={purchases} onProcessReturn={r => { setReturns(prev => [r, ...prev]); setProducts(prev => prev.map(p => { const ri = r.items.find(i => i.productId === p.id); return ri ? { ...p, stock: p.stock + (r.type === 'Sales' ? ri.quantity : -ri.quantity) } : p; })); }} />;
      case 'pnl': return <PnLView transactions={transactions} expenses={expenses} purchases={purchases} isOnline={isOnline} />;
      case 'payroll': return <PayrollView users={users} payroll={payroll} setPayroll={setPayroll} onAddExpense={e => setExpenses(prev => [e, ...prev])} businessName={settings.businessName} />;
      case 'profile': return currentUser ? <ProfileView user={currentUser} onUpdate={u => { setCurrentUser(u); if (localStorage.getItem(STORAGE_KEYS.AUTH)) localStorage.setItem(STORAGE_KEYS.AUTH, JSON.stringify(u)); }} /> : null;
      case 'settings': return <SettingsView initialSettings={settings} onSave={setSettings} />;
      case 'image-generator': return <ImageGeneratorView isOnline={isOnline} />;
      case 'project-estimator': return <ProjectEstimatorView />;
      case 'storefront': return <StorefrontView products={products} settings={settings} onDirectCheckout={saveTransaction} onAddCustomer={addQuickCustomer} />;
      case 'board': return <BoardView tasks={tasks} setTasks={setTasks} products={products} transactions={transactions} />;
      default: return <DashboardView transactions={transactions} products={products} tasks={tasks} setView={setView} customers={customers} businessName={settings.businessName} />;
    }
  };

  if (!currentUser) return <LoginView onLogin={handleLogin} businessName={settings.businessName} adminWhatsApp={settings.adminWhatsApp} mockUsers={users} setUsers={setUsers} />;

  return (
    <div className={`flex h-screen bg-slate-50 dark:bg-slate-950 overflow-hidden font-sans transition-colors duration-300`}>
      {/* Sidebar Navigation */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-72 bg-slate-900 text-white flex flex-col shrink-0 transition-transform duration-300 md:relative md:translate-x-0 ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="p-6 border-b border-white/10 flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/20"><Zap size={22} className="fill-white" /></div>
              <h1 className="font-black text-sm tracking-tight leading-none">{settings.businessName} <br/><span className="text-[10px] text-slate-500 uppercase tracking-widest">Enterprise Cloud</span></h1>
            </div>
            <button className="md:hidden p-1 text-slate-400" onClick={() => setIsSidebarOpen(false)}><X size={20} /></button>
          </div>
          
          {/* Menu Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={14} />
            <input 
              type="text" 
              placeholder="Quick search tools..." 
              value={navSearch}
              onChange={e => setNavSearch(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-xl py-2 pl-9 pr-4 text-xs font-bold outline-none focus:bg-white/10 transition-all placeholder:text-slate-600"
            />
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto p-4 custom-scrollbar space-y-8">
          {navGroups.map(group => {
            const allowedItems = group.items.filter(id => {
              const item = allNavItemsMap[id as keyof typeof allNavItemsMap];
              return hasAccess(id as ViewState) && item.label.toLowerCase().includes(navSearch.toLowerCase());
            });
            if (allowedItems.length === 0) return null;
            return (
              <div key={group.name} className="space-y-2">
                <p className="px-4 text-[10px] font-black uppercase tracking-[0.2em] text-slate-600">{group.name}</p>
                <div className="space-y-1">
                  {allowedItems.map(id => {
                    const item = allNavItemsMap[id as keyof typeof allNavItemsMap];
                    return (
                      <button 
                        key={id} 
                        onClick={() => { setView(id as ViewState); setIsSidebarOpen(false); }} 
                        className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-sm font-bold transition-all ${view === id ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-400 hover:bg-white/5 hover:text-white'}`}
                      >
                        <div className="flex items-center gap-3">
                          <item.icon size={18} /> {item.label}
                        </div>
                        {view === id && <ChevronRight size={14} className="opacity-50" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </nav>

        <div className="p-4 border-t border-white/10 bg-slate-950/20 space-y-4">
          <div className="px-4 flex items-center justify-between">
             <span className="text-[9px] font-black text-slate-600 uppercase tracking-widest">{APP_VERSION}</span>
             <div className="flex items-center gap-1.5">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div>
                <span className="text-[9px] font-black text-slate-600 uppercase tracking-widest">PROD_STABLE</span>
             </div>
          </div>
          {currentUser.role === 'Admin' && (
            <button onClick={() => { setView('settings'); setIsSidebarOpen(false); }} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold ${view === 'settings' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:bg-white/5'}`}><Settings size={18} /> Settings</button>
          )}
          <button onClick={handleLogout} className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold text-rose-400 hover:bg-rose-500/10 transition-colors"><LogOut size={18} /> Sign Out</button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden relative pb-16 md:pb-0">
        <header className="h-16 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between px-4 md:px-8 shrink-0 z-40 transition-colors">
          <div className="flex items-center gap-4">
            <button className="md:hidden p-2 text-slate-600 dark:text-slate-300" onClick={() => setIsSidebarOpen(true)}><Menu size={22} /></button>
            <div className="hidden sm:flex items-center gap-2 text-xs font-black uppercase tracking-widest text-slate-400">
               <Cloud size={14} className="text-indigo-400" />
               <span>VERCEL DEPLOY</span>
               <ChevronRight size={12} className="text-slate-200 dark:text-slate-700" />
               <span className="text-indigo-600 dark:text-indigo-400">{(allNavItemsMap[view as keyof typeof allNavItemsMap]?.label || view).toUpperCase()}</span>
            </div>
          </div>
          <div className="flex items-center gap-2 md:gap-4">
            <div className={`hidden lg:flex items-center gap-2 px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-[0.2em] ${isOnline ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' : 'bg-rose-50 text-rose-600 border border-rose-100'}`}>
               {isOnline ? <ShieldCheck size={12} /> : <AlertCircle size={12} />}
               {isOnline ? 'CLOUD SYNC ACTIVE' : 'LOCAL CACHE MODE'}
            </div>
            <button onClick={() => setIsDarkMode(!isDarkMode)} className="p-2.5 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-all">{isDarkMode ? <Sun size={20} /> : <Moon size={20} />}</button>
            <div className="h-8 w-[1px] bg-slate-200 dark:bg-slate-800 mx-1"></div>
            <button onClick={() => setView('profile')} className="flex items-center gap-3 pl-2 pr-1 py-1 rounded-2xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-all group">
              <div className="text-right hidden md:block">
                <p className="text-[11px] font-black text-slate-800 dark:text-slate-100 leading-none mb-1">{currentUser?.name}</p>
                <p className="text-[9px] font-bold text-indigo-600 uppercase tracking-tighter leading-none">{currentUser?.role}</p>
              </div>
              <div className="w-9 h-9 rounded-xl bg-slate-100 overflow-hidden border-2 border-transparent group-hover:border-indigo-600 transition-all shadow-sm">
                <img src={currentUser?.avatar} className="w-full h-full object-cover" />
              </div>
            </button>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto no-scrollbar bg-slate-50 dark:bg-slate-950">{renderView()}</div>

        {/* Mobile View Fast Nav Overlay (Structured Grid) */}
        <nav className="md:hidden fixed bottom-0 left-0 right-0 h-16 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 flex items-center justify-around px-2 z-[40] shadow-xl">
          {[
            { id: 'dashboard', label: 'Home', icon: LayoutDashboard },
            { id: 'pos', label: 'Terminal', icon: ShoppingCart },
            { id: 'inventory', label: 'Stock', icon: Package },
            { id: 'reports', label: 'P&L', icon: BarChart3 }
          ].map(item => (
            <button key={item.id} onClick={() => setView(item.id as ViewState)} className={`flex flex-col items-center gap-1 min-w-[64px] ${view === item.id ? 'text-indigo-600' : 'text-slate-400'}`}>
              <item.icon size={20} /><span className="text-[9px] font-black uppercase tracking-tighter">{item.label}</span>
            </button>
          ))}
          <button onClick={() => setIsSidebarOpen(true)} className="flex flex-col items-center gap-1 min-w-[64px] text-slate-400">
            <MoreHorizontal size={20} /><span className="text-[9px] font-black uppercase tracking-tighter">Tools</span>
          </button>
        </nav>
      </main>
    </div>
  );
};

export default App;