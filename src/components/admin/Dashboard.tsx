import { useEffect, useState } from 'react';
import { AppWindow, Users, CreditCard, Image, TrendingUp, Clock, CheckCircle, AlertCircle } from 'lucide-react';
import { supabase, type SubscriptionRow } from '../../lib/supabase';

export default function Dashboard() {
  const [stats, setStats] = useState({ apps: 0, customers: 0, subscriptions: 0, gallery: 0, activeSubs: 0 });
  const [recentSubs, setRecentSubs] = useState<(SubscriptionRow & { customer_name?: string })[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const [apps, customers, subs, gallery] = await Promise.all([
        supabase.from('apps').select('*', { count: 'exact', head: true }),
        supabase.from('customers').select('*', { count: 'exact', head: true }),
        supabase.from('subscriptions').select('*', { count: 'exact', head: true }),
        supabase.from('gallery_images').select('*', { count: 'exact', head: true }),
      ]);

      const activeSubsRes = await supabase.from('subscriptions').select('*', { count: 'exact', head: true }).eq('status', 'active');

      const { data: recent } = await supabase
        .from('subscriptions')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(5);

      let enriched: (SubscriptionRow & { customer_name?: string })[] = [];
      if (recent && recent.length > 0) {
        const customerIds = [...new Set(recent.map((s) => s.customer_id))];
        const { data: custs } = await supabase.from('customers').select('id, name').in('id', customerIds);
        const custMap = new Map((custs ?? []).map((c) => [c.id, c.name]));
        enriched = recent.map((s) => ({ ...s, customer_name: custMap.get(s.customer_id) ?? '—' }));
      }

      setStats({
        apps: apps.count ?? 0,
        customers: customers.count ?? 0,
        subscriptions: subs.count ?? 0,
        gallery: gallery.count ?? 0,
        activeSubs: activeSubsRes.count ?? 0,
      });
      setRecentSubs(enriched);
      setLoading(false);
    })();
  }, []);

  const cards = [
    { label: 'التطبيقات', value: stats.apps, icon: AppWindow, color: 'from-teal-500 to-teal-700', bg: 'bg-teal-50', text: 'text-teal-600' },
    { label: 'العملاء', value: stats.customers, icon: Users, color: 'from-amber-500 to-orange-600', bg: 'bg-amber-50', text: 'text-amber-600' },
    { label: 'الاشتراكات', value: stats.subscriptions, icon: CreditCard, color: 'from-teal-600 to-cyan-700', bg: 'bg-cyan-50', text: 'text-cyan-600' },
    { label: 'معرض الصور', value: stats.gallery, icon: Image, color: 'from-rose-500 to-pink-600', bg: 'bg-rose-50', text: 'text-rose-600' },
  ];

  return (
    <div className="space-y-6">
      {/* Welcome banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-teal-600 via-teal-700 to-teal-800 p-7 lg:p-9">
        <div className="absolute top-0 left-0 w-64 h-64 bg-white/5 rounded-full blur-3xl" />
        <div className="relative">
          <h2 className="text-2xl font-black text-white mb-2" style={{ fontFamily: 'Cairo, sans-serif' }}>
            مرحباً بك في لوحة الإدارة
          </h2>
          <p className="text-teal-50 leading-relaxed max-w-xl">
            من هنا يمكنك إدارة التطبيقات والعملاء والاشتراكات ومعرض الصور. استخدم القائمة الجانبية للتنقل بين الأقسام.
          </p>
          <div className="flex items-center gap-2 mt-5">
            <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/10 border border-white/20">
              <CheckCircle className="w-5 h-5 text-green-300" />
              <span className="text-white font-bold text-sm">{stats.activeSubs} اشتراك نشط</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/10 border border-white/20">
              <TrendingUp className="w-5 h-5 text-amber-300" />
              <span className="text-white font-bold text-sm">{stats.customers} عميل مسجل</span>
            </div>
          </div>
        </div>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5">
        {cards.map((card) => (
          <div key={card.label} className="card p-5 hover:shadow-lg hover:shadow-slate-200/50 transition-all">
            <div className={`w-12 h-12 rounded-xl ${card.bg} flex items-center justify-center mb-4`}>
              <card.icon className={`w-6 h-6 ${card.text}`} strokeWidth={2} />
            </div>
            <p className="text-sm text-slate-500 font-bold mb-1">{card.label}</p>
            <p className="text-3xl font-black text-slate-900">{loading ? '—' : card.value}</p>
          </div>
        ))}
      </div>

      {/* Recent subscriptions */}
      <div className="card p-6">
        <div className="flex items-center justify-between mb-5">
          <h3 className="text-lg font-extrabold text-slate-900">أحدث الاشتراكات</h3>
          <Clock className="w-5 h-5 text-slate-400" />
        </div>

        {recentSubs.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <AlertCircle className="w-10 h-10 text-slate-300 mb-3" />
            <p className="text-slate-400 font-bold">لا توجد اشتراكات بعد</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-right">
              <thead>
                <tr className="border-b border-slate-100 text-sm text-slate-500 font-bold">
                  <th className="pb-3 pr-2">العميل</th>
                  <th className="pb-3 pr-2">تاريخ البدء</th>
                  <th className="pb-3 pr-2">تاريخ الانتهاء</th>
                  <th className="pb-3 pr-2">الحالة</th>
                </tr>
              </thead>
              <tbody>
                {recentSubs.map((sub) => (
                  <tr key={sub.id} className="border-b border-slate-50 last:border-0">
                    <td className="py-3 pr-2 font-bold text-slate-800">{sub.customer_name}</td>
                    <td className="py-3 pr-2 text-sm text-slate-500">{sub.start_date}</td>
                    <td className="py-3 pr-2 text-sm text-slate-500">{sub.end_date}</td>
                    <td className="py-3 pr-2">
                      <span
                        className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                          sub.status === 'active'
                            ? 'bg-green-50 text-green-700'
                            : sub.status === 'expired'
                            ? 'bg-red-50 text-red-700'
                            : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        {sub.status === 'active' ? 'نشط' : sub.status === 'expired' ? 'منتهي' : 'ملغي'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
