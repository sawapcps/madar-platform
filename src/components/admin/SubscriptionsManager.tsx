import { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2, X, Search, CreditCard, Calendar, KeyRound, Copy, Check } from 'lucide-react';
import { supabase, type SubscriptionRow, type CustomerRow, type AppRow, type PlanRow } from '../../lib/supabase';

const emptyForm = {
  customer_id: '',
  plan_id: '',
  app_id: '',
  start_date: new Date().toISOString().split('T')[0],
  end_date: '',
  status: 'active',
  amount_paid: '',
  payment_method: '',
  activation_code: '',
  notes: '',
};

function generateCode() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const segments = Array.from({ length: 4 }, () =>
    Array.from({ length: 5 }, () => chars[Math.floor(Math.random() * chars.length)]).join('')
  );
  return segments.join('-');
}

export default function SubscriptionsManager() {
  const [subs, setSubs] = useState<(SubscriptionRow & { customer_name?: string; app_name?: string; plan_name?: string })[]>([]);
  const [customers, setCustomers] = useState<CustomerRow[]>([]);
  const [apps, setApps] = useState<AppRow[]>([]);
  const [plans, setPlans] = useState<PlanRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<SubscriptionRow | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);
  const [search, setSearch] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const load = async () => {
    setLoading(true);
    const [subsRes, custRes, appsRes, plansRes] = await Promise.all([
      supabase.from('subscriptions').select('*').order('created_at', { ascending: false }),
      supabase.from('customers').select('*').order('name'),
      supabase.from('apps').select('*').order('name'),
      supabase.from('plans').select('*').order('sort_order'),
    ]);

    const custMap = new Map((custRes.data ?? []).map((c) => [c.id, c.name]));
    const appMap = new Map((appsRes.data ?? []).map((a) => [a.id, a.name]));
    const planMap = new Map((plansRes.data ?? []).map((p) => [p.id, p.name]));

    const enriched = (subsRes.data ?? []).map((s) => ({
      ...s,
      customer_name: custMap.get(s.customer_id),
      app_name: s.app_id ? appMap.get(s.app_id) : undefined,
      plan_name: s.plan_id ? planMap.get(s.plan_id) : undefined,
    }));

    setSubs(enriched);
    setCustomers(custRes.data ?? []);
    setApps(appsRes.data ?? []);
    setPlans(plansRes.data ?? []);
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, []);

  const openAdd = () => {
    setEditing(null);
    setForm({ ...emptyForm, activation_code: generateCode() });
    setShowForm(true);
  };

  const openEdit = (s: SubscriptionRow) => {
    setEditing(s);
    setForm({
      customer_id: s.customer_id,
      plan_id: s.plan_id ?? '',
      app_id: s.app_id ?? '',
      start_date: s.start_date,
      end_date: s.end_date,
      status: s.status,
      amount_paid: s.amount_paid ? String(s.amount_paid) : '',
      payment_method: s.payment_method ?? '',
      activation_code: s.activation_code ?? '',
      notes: s.notes ?? '',
    });
    setShowForm(true);
  };

  const handlePlanChange = (planId: string) => {
    const plan = plans.find((p) => p.id === planId);
    if (plan) {
      const start = new Date(form.start_date);
      const end = new Date(start);
      end.setFullYear(end.getFullYear() + plan.duration_years);
      setForm({ ...form, plan_id: planId, end_date: end.toISOString().split('T')[0], amount_paid: String(plan.price) });
    } else {
      setForm({ ...form, plan_id: '' });
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    const payload = {
      customer_id: form.customer_id,
      plan_id: form.plan_id || null,
      app_id: form.app_id || null,
      start_date: form.start_date,
      end_date: form.end_date,
      status: form.status,
      amount_paid: form.amount_paid ? parseFloat(form.amount_paid) : null,
      payment_method: form.payment_method || null,
      activation_code: form.activation_code || null,
      notes: form.notes || null,
    };
    if (editing) {
      await supabase.from('subscriptions').update(payload).eq('id', editing.id);
    } else {
      await supabase.from('subscriptions').insert(payload);
    }
    setSaving(false);
    setShowForm(false);
    load();
  };

  const handleDelete = async (s: SubscriptionRow) => {
    if (!confirm('هل أنت متأكد من حذف هذا الاشتراك؟')) return;
    await supabase.from('subscriptions').delete().eq('id', s.id);
    load();
  };

  const copyCode = (id: string, code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const filtered = subs.filter(
    (s) => (s.customer_name ?? '').includes(search) || (s.activation_code ?? '').includes(search) || (s.status ?? '').includes(search)
  );

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900">إدارة الاشتراكات</h2>
          <p className="text-sm text-slate-500 font-bold mt-1">سجل اشتراكات العملاء وأكواد التفعيل وتواريخ الانتهاء</p>
        </div>
        <button onClick={openAdd} className="btn-primary">
          <Plus className="w-5 h-5" />
          إضافة اشتراك
        </button>
      </div>

      <div className="relative max-w-md">
        <Search className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="بحث بالعميل، كود التفعيل، الحالة..."
          className="w-full pr-12 pl-4 py-3 rounded-xl bg-white border border-slate-200 focus:outline-none focus:border-teal-400 focus:ring-4 focus:ring-teal-100 transition-all"
        />
      </div>

      {loading ? (
        <div className="text-center py-12 text-slate-400 font-bold">جاري التحميل...</div>
      ) : filtered.length === 0 ? (
        <div className="card p-12 text-center">
          <CreditCard className="w-12 h-12 text-slate-300 mx-auto mb-3" />
          <p className="text-slate-400 font-bold">لا توجد اشتراكات مسجلة بعد</p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 gap-4">
          {filtered.map((s) => {
            const isExpired = s.status === 'expired' || new Date(s.end_date) < new Date();
            return (
              <div key={s.id} className="card p-5 hover:shadow-lg hover:shadow-slate-200/50 transition-all">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="font-extrabold text-slate-900 text-lg">{s.customer_name ?? '—'}</h3>
                    <p className="text-sm text-slate-500">{s.plan_name ?? 'بدون باقة'}</p>
                    {s.app_name && <p className="text-xs text-teal-600 font-bold mt-0.5">{s.app_name}</p>}
                  </div>
                  <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${isExpired ? 'bg-red-50 text-red-700' : 'bg-green-50 text-green-700'}`}>
                    {isExpired ? 'منتهي' : 'نشط'}
                  </span>
                </div>

                <div className="flex items-center gap-2 mb-3 text-sm text-slate-600">
                  <Calendar className="w-4 h-4 text-slate-400" />
                  <span dir="ltr">{s.start_date} ← {s.end_date}</span>
                </div>

                {s.activation_code && (
                  <div className="flex items-center gap-2 mb-3">
                    <div className="flex items-center gap-2 flex-1 px-3 py-2 rounded-lg bg-slate-50 border border-slate-100">
                      <KeyRound className="w-4 h-4 text-amber-500 flex-shrink-0" />
                      <code dir="ltr" className="text-sm font-bold text-slate-700 truncate">{s.activation_code}</code>
                    </div>
                    <button onClick={() => copyCode(s.id, s.activation_code ?? '')} className="p-2 rounded-lg bg-slate-50 text-slate-600 hover:bg-slate-100 transition-colors" title="نسخ">
                      {copiedId === s.id ? <Check className="w-4 h-4 text-green-600" /> : <Copy className="w-4 h-4" />}
                    </button>
                  </div>
                )}

                {s.amount_paid && (
                  <p className="text-sm text-slate-500 mb-3">المبلغ المدفوع: <span className="font-bold text-slate-700">{s.amount_paid} ₪</span></p>
                )}

                <div className="flex gap-2 pt-3 border-t border-slate-100">
                  <button onClick={() => openEdit(s)} className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg bg-slate-50 text-slate-700 font-bold text-sm hover:bg-slate-100 transition-colors">
                    <Pencil className="w-4 h-4" /> تعديل
                  </button>
                  <button onClick={() => handleDelete(s)} className="px-3 py-2 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 transition-colors">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {showForm && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4 overflow-y-auto" onClick={() => setShowForm(false)}>
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl my-8" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 sticky top-0 bg-white rounded-t-2xl">
              <h3 className="text-lg font-extrabold text-slate-900">{editing ? 'تعديل الاشتراك' : 'إضافة اشتراك جديد'}</h3>
              <button onClick={() => setShowForm(false)} className="w-9 h-9 rounded-lg flex items-center justify-center text-slate-400 hover:bg-slate-100">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1.5">العميل *</label>
                <select required value={form.customer_id} onChange={(e) => setForm({ ...form, customer_id: e.target.value })} className="input">
                  <option value="">اختر العميل...</option>
                  {customers.map((c) => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1.5">الباقة</label>
                  <select value={form.plan_id} onChange={(e) => handlePlanChange(e.target.value)} className="input">
                    <option value="">بدون باقة</option>
                    {plans.map((p) => (
                      <option key={p.id} value={p.id}>{p.name} ({p.duration_years} سنة)</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1.5">التطبيق</label>
                  <select value={form.app_id} onChange={(e) => setForm({ ...form, app_id: e.target.value })} className="input">
                    <option value="">بدون تطبيق محدد</option>
                    {apps.map((a) => (
                      <option key={a.id} value={a.id}>{a.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1.5">تاريخ البدء *</label>
                  <input type="date" required value={form.start_date} onChange={(e) => setForm({ ...form, start_date: e.target.value })} dir="ltr" className="input" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1.5">تاريخ الانتهاء *</label>
                  <input type="date" required value={form.end_date} onChange={(e) => setForm({ ...form, end_date: e.target.value })} dir="ltr" className="input" />
                </div>
              </div>

              <div className="bg-amber-50/50 border border-amber-100 rounded-xl p-4">
                <label className="block text-sm font-bold text-amber-800 mb-1.5 flex items-center gap-2">
                  <KeyRound className="w-4 h-4" /> كود التفعيل
                </label>
                <div className="flex gap-2">
                  <input value={form.activation_code} onChange={(e) => setForm({ ...form, activation_code: e.target.value })} dir="ltr" className="input flex-1 font-mono" placeholder="XXXXX-XXXXX-XXXXX-XXXXX" />
                  <button type="button" onClick={() => setForm({ ...form, activation_code: generateCode() })} className="px-4 py-3 rounded-xl bg-amber-500 text-white font-bold text-sm hover:bg-amber-600 transition-colors whitespace-nowrap">
                    توليد
                  </button>
                </div>
              </div>

              <div className="grid sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1.5">الحالة</label>
                  <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })} className="input">
                    <option value="active">نشط</option>
                    <option value="expired">منتهي</option>
                    <option value="cancelled">ملغي</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1.5">المبلغ المدفوع</label>
                  <input type="number" step="0.01" value={form.amount_paid} onChange={(e) => setForm({ ...form, amount_paid: e.target.value })} dir="ltr" className="input" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1.5">طريقة الدفع</label>
                  <input value={form.payment_method} onChange={(e) => setForm({ ...form, payment_method: e.target.value })} placeholder="تحويل بنكي" className="input" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1.5">ملاحظات</label>
                <textarea value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} rows={2} className="input resize-none" />
              </div>

              <div className="flex gap-3 pt-4 border-t border-slate-100">
                <button type="submit" disabled={saving} className="btn-primary flex-1 disabled:opacity-60">
                  {saving ? 'جاري الحفظ...' : 'حفظ'}
                </button>
                <button type="button" onClick={() => setShowForm(false)} className="btn-ghost">إلغاء</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
