import { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2, X, Search, Mail, Phone, Building2, User } from 'lucide-react';
import { supabase, type CustomerRow } from '../../lib/supabase';

const emptyForm = { name: '', email: '', phone: '', company: '', notes: '' };

export default function CustomersManager() {
  const [customers, setCustomers] = useState<CustomerRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<CustomerRow | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);
  const [search, setSearch] = useState('');

  const load = async () => {
    setLoading(true);
    const { data } = await supabase.from('customers').select('*').order('created_at', { ascending: false });
    setCustomers(data ?? []);
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, []);

  const openAdd = () => {
    setEditing(null);
    setForm(emptyForm);
    setShowForm(true);
  };

  const openEdit = (c: CustomerRow) => {
    setEditing(c);
    setForm({ name: c.name, email: c.email ?? '', phone: c.phone ?? '', company: c.company ?? '', notes: c.notes ?? '' });
    setShowForm(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    const payload = {
      name: form.name,
      email: form.email || null,
      phone: form.phone || null,
      company: form.company || null,
      notes: form.notes || null,
    };
    if (editing) {
      await supabase.from('customers').update(payload).eq('id', editing.id);
    } else {
      await supabase.from('customers').insert(payload);
    }
    setSaving(false);
    setShowForm(false);
    load();
  };

  const handleDelete = async (c: CustomerRow) => {
    if (!confirm(`هل أنت متأكد من حذف العميل "${c.name}"؟ سيتم حذف جميع اشتراكاته أيضاً.`)) return;
    await supabase.from('customers').delete().eq('id', c.id);
    load();
  };

  const filtered = customers.filter(
    (c) => c.name.includes(search) || (c.email ?? '').includes(search) || (c.phone ?? '').includes(search) || (c.company ?? '').includes(search)
  );

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900">إدارة العملاء</h2>
          <p className="text-sm text-slate-500 font-bold mt-1">سجل بيانات العملاء ومعلومات التواصل</p>
        </div>
        <button onClick={openAdd} className="btn-primary">
          <Plus className="w-5 h-5" />
          إضافة عميل
        </button>
      </div>

      <div className="relative max-w-md">
        <Search className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="بحث بالاسم، البريد، الهاتف..."
          className="w-full pr-12 pl-4 py-3 rounded-xl bg-white border border-slate-200 focus:outline-none focus:border-teal-400 focus:ring-4 focus:ring-teal-100 transition-all"
        />
      </div>

      {loading ? (
        <div className="text-center py-12 text-slate-400 font-bold">جاري التحميل...</div>
      ) : filtered.length === 0 ? (
        <div className="card p-12 text-center">
          <User className="w-12 h-12 text-slate-300 mx-auto mb-3" />
          <p className="text-slate-400 font-bold">لا يوجد عملاء مسجلون بعد</p>
        </div>
      ) : (
        <div className="card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-right">
              <thead className="bg-slate-50 border-b border-slate-100">
                <tr className="text-sm text-slate-500 font-bold">
                  <th className="px-5 py-3.5">الاسم</th>
                  <th className="px-5 py-3.5">البريد</th>
                  <th className="px-5 py-3.5">الهاتف</th>
                  <th className="px-5 py-3.5">الشركة</th>
                  <th className="px-5 py-3.5">تاريخ التسجيل</th>
                  <th className="px-5 py-3.5">إجراءات</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((c) => (
                  <tr key={c.id} className="border-b border-slate-50 last:border-0 hover:bg-slate-50/50">
                    <td className="px-5 py-4 font-extrabold text-slate-900">{c.name}</td>
                    <td className="px-5 py-4 text-sm text-slate-600" dir="ltr">{c.email ?? '—'}</td>
                    <td className="px-5 py-4 text-sm text-slate-600" dir="ltr">{c.phone ?? '—'}</td>
                    <td className="px-5 py-4 text-sm text-slate-600">{c.company ?? '—'}</td>
                    <td className="px-5 py-4 text-sm text-slate-500">{new Date(c.created_at).toLocaleDateString('ar')}</td>
                    <td className="px-5 py-4">
                      <div className="flex gap-1.5">
                        <button onClick={() => openEdit(c)} className="p-2 rounded-lg bg-slate-50 text-slate-600 hover:bg-slate-100 transition-colors">
                          <Pencil className="w-4 h-4" />
                        </button>
                        <button onClick={() => handleDelete(c)} className="p-2 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 transition-colors">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {showForm && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4 overflow-y-auto" onClick={() => setShowForm(false)}>
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg my-8" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
              <h3 className="text-lg font-extrabold text-slate-900">{editing ? 'تعديل العميل' : 'إضافة عميل جديد'}</h3>
              <button onClick={() => setShowForm(false)} className="w-9 h-9 rounded-lg flex items-center justify-center text-slate-400 hover:bg-slate-100">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSave} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1.5">الاسم الكامل *</label>
                <div className="relative">
                  <User className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                  <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="input pr-12" />
                </div>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1.5">البريد الإلكتروني</label>
                  <div className="relative">
                    <Mail className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                    <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} dir="ltr" className="input pr-12" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1.5">رقم الهاتف</label>
                  <div className="relative">
                    <Phone className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                    <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} dir="ltr" className="input pr-12" />
                  </div>
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1.5">الشركة</label>
                <div className="relative">
                  <Building2 className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                  <input value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} className="input pr-12" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1.5">ملاحظات</label>
                <textarea value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} rows={3} className="input resize-none" />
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
