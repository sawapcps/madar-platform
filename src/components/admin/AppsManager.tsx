import { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2, X, Star, ExternalLink, Search, Download, Cloud } from 'lucide-react';
import { supabase, type AppRow } from '../../lib/supabase';

const emptyForm = {
  name: '',
  slug: '',
  tagline: '',
  description: '',
  category: '',
  platform: '',
  icon_url: '',
  download_url: '',
  cloud_url: '',
  version: '1.0.0',
  file_size: '',
  rating: '5.0',
  is_featured: false,
  is_published: true,
  sort_order: '0',
};

export default function AppsManager() {
  const [apps, setApps] = useState<AppRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<AppRow | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);
  const [search, setSearch] = useState('');

  const loadApps = async () => {
    setLoading(true);
    const { data } = await supabase.from('apps').select('*').order('sort_order', { ascending: true });
    setApps(data ?? []);
    setLoading(false);
  };

  useEffect(() => {
    loadApps();
  }, []);

  const openAdd = () => {
    setEditing(null);
    setForm(emptyForm);
    setShowForm(true);
  };

  const openEdit = (app: AppRow) => {
    setEditing(app);
    setForm({
      name: app.name,
      slug: app.slug,
      tagline: app.tagline ?? '',
      description: app.description ?? '',
      category: app.category ?? '',
      platform: app.platform ?? '',
      icon_url: app.icon_url ?? '',
      download_url: app.download_url ?? '',
      cloud_url: app.cloud_url ?? '',
      version: app.version ?? '1.0.0',
      file_size: app.file_size ?? '',
      rating: String(app.rating ?? 5.0),
      is_featured: app.is_featured,
      is_published: app.is_published,
      sort_order: String(app.sort_order ?? 0),
    });
    setShowForm(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    const payload = {
      name: form.name,
      slug: form.slug || form.name.replace(/\s+/g, '-').toLowerCase(),
      tagline: form.tagline || null,
      description: form.description || null,
      category: form.category || null,
      platform: form.platform || null,
      icon_url: form.icon_url || null,
      download_url: form.download_url || null,
      cloud_url: form.cloud_url || null,
      version: form.version || null,
      file_size: form.file_size || null,
      rating: parseFloat(form.rating) || 5.0,
      is_featured: form.is_featured,
      is_published: form.is_published,
      sort_order: parseInt(form.sort_order) || 0,
    };

    if (editing) {
      await supabase.from('apps').update(payload).eq('id', editing.id);
    } else {
      await supabase.from('apps').insert(payload);
    }

    setSaving(false);
    setShowForm(false);
    loadApps();
  };

  const handleDelete = async (app: AppRow) => {
    if (!confirm(`هل أنت متأكد من حذف "${app.name}"؟`)) return;
    await supabase.from('apps').delete().eq('id', app.id);
    loadApps();
  };

  const filtered = apps.filter(
    (a) => a.name.includes(search) || (a.category ?? '').includes(search) || (a.platform ?? '').includes(search)
  );

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900">إدارة التطبيقات</h2>
          <p className="text-sm text-slate-500 font-bold mt-1">أضف وعدّل التطبيقات وروابط التحميل والنسخ السحابية</p>
        </div>
        <button onClick={openAdd} className="btn-primary">
          <Plus className="w-5 h-5" />
          إضافة تطبيق
        </button>
      </div>

      {/* Search */}
      <div className="relative max-w-md">
        <Search className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="بحث عن تطبيق..."
          className="w-full pr-12 pl-4 py-3 rounded-xl bg-white border border-slate-200 focus:outline-none focus:border-teal-400 focus:ring-4 focus:ring-teal-100 transition-all"
        />
      </div>

      {/* Grid */}
      {loading ? (
        <div className="text-center py-12 text-slate-400 font-bold">جاري التحميل...</div>
      ) : filtered.length === 0 ? (
        <div className="card p-12 text-center">
          <p className="text-slate-400 font-bold">لا توجد تطبيقات. ابدأ بإضافة تطبيق جديد.</p>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((app) => (
            <div key={app.id} className="card p-5 hover:shadow-lg hover:shadow-slate-200/50 transition-all">
              <div className="flex items-start gap-4 mb-4">
                {app.icon_url ? (
                  <img src={app.icon_url} alt={app.name} className="w-14 h-14 rounded-xl object-cover flex-shrink-0" />
                ) : (
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-teal-500 to-teal-700 flex items-center justify-center flex-shrink-0">
                    <Download className="w-7 h-7 text-white" />
                  </div>
                )}
                <div className="flex-1 min-w-0">
                  <h3 className="font-extrabold text-slate-900 truncate">{app.name}</h3>
                  <p className="text-sm text-slate-500 truncate">{app.category}</p>
                  <div className="flex items-center gap-1 mt-1">
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    <span className="text-xs font-bold text-slate-500">{app.rating}</span>
                    <span className="text-xs text-slate-400">• v{app.version}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 mb-3">
                <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${app.is_published ? 'bg-green-50 text-green-700' : 'bg-slate-100 text-slate-500'}`}>
                  {app.is_published ? 'منشور' : 'مخفي'}
                </span>
                {app.is_featured && (
                  <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-amber-50 text-amber-700">مميز</span>
                )}
              </div>

              {/* Links */}
              <div className="flex flex-col gap-1.5 mb-4 text-sm">
                {app.download_url && app.download_url !== '#' && (
                  <a href={app.download_url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-teal-600 font-bold hover:underline">
                    <Download className="w-4 h-4" /> رابط التحميل المباشر
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
                {app.cloud_url && (
                  <a href={app.cloud_url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-cyan-600 font-bold hover:underline">
                    <Cloud className="w-4 h-4" /> النسخة السحابية
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
                {(!app.download_url || app.download_url === '#') && !app.cloud_url && (
                  <p className="text-slate-400 text-xs">لا توجد روابط مضافة بعد</p>
                )}
              </div>

              {/* Actions */}
              <div className="flex gap-2 pt-3 border-t border-slate-100">
                <button onClick={() => openEdit(app)} className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg bg-slate-50 text-slate-700 font-bold text-sm hover:bg-slate-100 transition-colors">
                  <Pencil className="w-4 h-4" /> تعديل
                </button>
                <button onClick={() => handleDelete(app)} className="px-3 py-2 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 transition-colors">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Form modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4 overflow-y-auto" onClick={() => setShowForm(false)}>
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl my-8" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 sticky top-0 bg-white rounded-t-2xl">
              <h3 className="text-lg font-extrabold text-slate-900">{editing ? 'تعديل التطبيق' : 'إضافة تطبيق جديد'}</h3>
              <button onClick={() => setShowForm(false)} className="w-9 h-9 rounded-lg flex items-center justify-center text-slate-400 hover:bg-slate-100">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="p-6 space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <Field label="اسم التطبيق *">
                  <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="input" />
                </Field>
                <Field label="المعرّف (slug)">
                  <input value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} dir="ltr" placeholder="auto-generated" className="input" />
                </Field>
              </div>

              <Field label="الوصف القصير (tagline)">
                <input value={form.tagline} onChange={(e) => setForm({ ...form, tagline: e.target.value })} className="input" />
              </Field>

              <Field label="الوصف الكامل">
                <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} rows={3} className="input resize-none" />
              </Field>

              <div className="grid sm:grid-cols-2 gap-4">
                <Field label="التصنيف">
                  <input value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} placeholder="أنظمة الإدارة" className="input" />
                </Field>
                <Field label="المنصة">
                  <input value={form.platform} onChange={(e) => setForm({ ...form, platform: e.target.value })} placeholder="Windows / Web" className="input" />
                </Field>
              </div>

              <Field label="رابط الأيقونة (صورة)">
                <input value={form.icon_url} onChange={(e) => setForm({ ...form, icon_url: e.target.value })} dir="ltr" placeholder="https://..." className="input" />
              </Field>

              <div className="bg-teal-50/50 border border-teal-100 rounded-xl p-4 space-y-4">
                <p className="text-sm font-extrabold text-teal-800 flex items-center gap-2">
                  <Download className="w-4 h-4" /> روابط التحميل
                </p>
                <Field label="رابط التحميل المباشر (madartech.uk)">
                  <input value={form.download_url} onChange={(e) => setForm({ ...form, download_url: e.target.value })} dir="ltr" placeholder="https://madartech.uk/downloads/app.exe" className="input" />
                </Field>
                <Field label="رابط النسخة السحابية">
                  <input value={form.cloud_url} onChange={(e) => setForm({ ...form, cloud_url: e.target.value })} dir="ltr" placeholder="https://app.madartech.uk" className="input" />
                </Field>
              </div>

              <div className="grid sm:grid-cols-3 gap-4">
                <Field label="الإصدار">
                  <input value={form.version} onChange={(e) => setForm({ ...form, version: e.target.value })} dir="ltr" className="input" />
                </Field>
                <Field label="الحجم">
                  <input value={form.file_size} onChange={(e) => setForm({ ...form, file_size: e.target.value })} placeholder="85 MB" className="input" />
                </Field>
                <Field label="التقييم (0-5)">
                  <input type="number" step="0.1" min="0" max="5" value={form.rating} onChange={(e) => setForm({ ...form, rating: e.target.value })} dir="ltr" className="input" />
                </Field>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <Field label="ترتيب العرض">
                  <input type="number" value={form.sort_order} onChange={(e) => setForm({ ...form, sort_order: e.target.value })} dir="ltr" className="input" />
                </Field>
                <div className="flex items-end gap-5 pb-1">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" checked={form.is_published} onChange={(e) => setForm({ ...form, is_published: e.target.checked })} className="w-5 h-5 rounded accent-teal-600" />
                    <span className="text-sm font-bold text-slate-700">منشور</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" checked={form.is_featured} onChange={(e) => setForm({ ...form, is_featured: e.target.checked })} className="w-5 h-5 rounded accent-teal-600" />
                    <span className="text-sm font-bold text-slate-700">مميز</span>
                  </label>
                </div>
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

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="block text-sm font-bold text-slate-700 mb-1.5">{label}</label>
      {children}
    </div>
  );
}
