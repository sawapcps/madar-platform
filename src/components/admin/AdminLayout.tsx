import { useState, type ReactNode } from 'react';
import {
  Orbit,
  LayoutDashboard,
  AppWindow,
  Users,
  CreditCard,
  Image,
  LogOut,
  Menu,
  X,
  ExternalLink,
} from 'lucide-react';

export type AdminTab = 'dashboard' | 'apps' | 'customers' | 'subscriptions' | 'gallery';

interface Props {
  current: AdminTab;
  onTabChange: (tab: AdminTab) => void;
  onSignOut: () => void;
  children: ReactNode;
}

const navItems: { id: AdminTab; label: string; icon: typeof LayoutDashboard }[] = [
  { id: 'dashboard', label: 'الرئيسية', icon: LayoutDashboard },
  { id: 'apps', label: 'التطبيقات', icon: AppWindow },
  { id: 'customers', label: 'العملاء', icon: Users },
  { id: 'subscriptions', label: 'الاشتراكات', icon: CreditCard },
  { id: 'gallery', label: 'معرض الصور', icon: Image },
];

export default function AdminLayout({ current, onTabChange, onSignOut, children }: Props) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleTab = (tab: AdminTab) => {
    onTabChange(tab);
    setMobileOpen(false);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Sidebar */}
      <aside
        className={`fixed lg:sticky top-0 right-0 z-40 h-screen w-72 bg-slate-900 flex flex-col transition-transform duration-300 ${
          mobileOpen ? 'translate-x-0' : 'translate-x-full lg:translate-x-0'
        }`}
      >
        {/* Logo */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-500 to-teal-700 flex items-center justify-center shadow-lg shadow-teal-500/30">
              <Orbit className="w-6 h-6 text-white" strokeWidth={2.5} />
            </div>
            <div className="flex flex-col leading-tight">
              <span className="text-base font-extrabold text-white" style={{ fontFamily: 'Cairo, sans-serif' }}>
                مدار تيك
              </span>
              <span className="text-[10px] font-bold text-teal-400 tracking-wider">ADMIN PANEL</span>
            </div>
          </div>
          <button
            onClick={() => setMobileOpen(false)}
            className="lg:hidden w-9 h-9 rounded-lg flex items-center justify-center text-slate-400 hover:bg-slate-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-4 py-6 flex flex-col gap-1.5 overflow-y-auto">
          <p className="px-3 text-xs font-bold text-slate-500 mb-2">القائمة الرئيسية</p>
          {navItems.map((item) => {
            const active = current === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleTab(item.id)}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-[15px] font-bold transition-all ${
                  active
                    ? 'bg-teal-600 text-white shadow-lg shadow-teal-600/30'
                    : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                }`}
              >
                <item.icon className="w-5 h-5" strokeWidth={2} />
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="px-4 py-4 border-t border-slate-800 flex flex-col gap-2">
          <a
            href="/"
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold text-slate-400 hover:bg-slate-800 hover:text-white transition-all"
          >
            <ExternalLink className="w-5 h-5" />
            عرض الموقع
          </a>
          <button
            onClick={onSignOut}
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold text-red-400 hover:bg-red-500/10 transition-all"
          >
            <LogOut className="w-5 h-5" />
            تسجيل الخروج
          </button>
        </div>
      </aside>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-30 bg-black/40 lg:hidden" onClick={() => setMobileOpen(false)} />
      )}

      {/* Main */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top bar */}
        <header className="sticky top-0 z-20 glass border-b border-slate-200/60 px-5 lg:px-8 py-4 flex items-center justify-between">
          <button
            onClick={() => setMobileOpen(true)}
            className="lg:hidden w-10 h-10 rounded-lg flex items-center justify-center text-slate-700 hover:bg-slate-100"
          >
            <Menu className="w-6 h-6" />
          </button>
          <h1 className="text-lg font-extrabold text-slate-900 hidden lg:block">
            {navItems.find((n) => n.id === current)?.label}
          </h1>
          <div className="flex items-center gap-2 text-sm text-slate-500 font-bold">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            متصل
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 p-5 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
