import { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2, X, Search, Image as ImageIcon, Eye, EyeOff } from 'lucide-react';
import { supabase, type GalleryImageRow } from '../../lib/supabase';

const emptyForm = { title: '', description: '', image_url: '', category: '', sort_order: '0', is_published: true };

export default function GalleryManager() {
  const [images, setImages] = useState<GalleryImageRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<GalleryImageRow | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);
  const [search, setSearch] = useState('');

  const load = async () => {
    setLoading(true);
    const { data } = await supabase.from('gallery_images').select('*').order('sort_order', { ascending: true });
    setImages(data ?? []);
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

  const openEdit = (img: GalleryImageRow) => {
    setEditing(img);
    setForm({
      title: img.title ?? '',
      description: img.description ?? '',
      image_url: img.image_url,
      category: img.category ?? '',
      sort_order: String(img.sort_order ?? 0),
      is_published: img.is_published,
    });
    setShowForm(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    const payload = {
      title: form.title || null,
      description: form.description || null,
      image_url: form.image_url,
      category: form.category || null,
      sort_order: parseInt(form.sort_order) || 0,
      is_published: form.is_published,
    };
    if (editing) {
      await supabase.from('gallery_images').update(payload).eq('id', editing.id);
    } else {
      await supabase.from('gallery_images').insert(payload);
    }
    setSaving(false);
    setShowForm(false);
    load();
  };

  const handleDelete = async (img: GalleryImageRow) => {
    if (!confirm('هل أنت متأكد من حذف هذه الصورة؟')) return;
    await supabase.from('gallery_images').delete().eq('id', img.id);
    load();
  };

  const togglePublish = async (img: GalleryImageRow) => {
    await supabase.from('gallery_images').update({ is_published: !img.is_published }).eq('id', img.id);
    load();
  };

  const filtered = images.filter(
    (i) => (i.title ?? '').includes(search) || (i.category ?? '').includes(search)
  );

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900">معرض الصور</h2>
          <p className="text-sm text-slate-500 font-bold mt-1">أضف وأدر صور المعرض المعروضة في الصفحة الرئيسية</p>
        </div>
        <button onClick={openAdd} className="btn-primary">
          <Plus className="w-5 h-5" />
          إضافة صورة
        </button>
      </div>

      <div className="relative max-w-md">
        <Search className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="بحث بالعنوان أو التصنيف..."
          className="w-full pr-12 pl-4 py-3 rounded-xl bg-white border border-slate-200 focus:outline-none focus:border-teal-400 focus:ring-4 focus:ring-teal-100 transition-all"
        />
      </div>

      {loading ? (
        <div className="text-center py-12 text-slate-400 font-bold">جاري التحميل...</div>
      ) : filtered.length === 0 ? (
        <div className="card p-12 text-center">
          <ImageIcon className="w-12 h-12 text-slate-300 mx-auto mb-3" />
          <p className="text-slate-400 font-bold">لا توجد صور في المعرض بعد</p>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((img) => (
            <div key={img.id} className="card overflow-hidden group hover:shadow-lg hover:shadow-slate-200/50 transition-all">
              <div className="relative aspect-video bg-slate-100 overflow-hidden">
                <img src={img.image_url} alt={img.title ?? ''} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute top-3 right-3 flex gap-1.5">
                  <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${img.is_published ? 'bg-green-500 text-white' : 'bg-slate-500 text-white'}`}>
                    {img.is_published ? 'منشور' : 'مخفي'}
                  </span>
                </div>
              </div>
              <div className="p-4">
                {img.title && <h3 className="font-extrabold text-slate-900 mb-1 truncate">{img.title}</h3>}
                {img.description && <p className="text-sm text-slate-500 line-clamp-2 mb-2">{img.description}</p>}
                {img.category && <span className="inline-block text-xs font-bold text-teal-700 bg-teal-50 px-2.5 py-1 rounded-full">{img.category}</span>}
                <div className="flex gap-2 mt-4 pt-3 border-t border-slate-100">
                  <button onClick={() => openEdit(img)} className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg bg-slate-50 text-slate-700 font-bold text-sm hover:bg-slate-100 transition-colors">
                    <Pencil className="w-4 h-4" /> تعديل
                  </button>
                  <button onClick={() => togglePublish(img)} className="px-3 py-2 rounded-lg bg-teal-50 text-teal-600 hover:bg-teal-100 transition-colors" title={img.is_published ? 'إخفاء' : 'نشر'}>
                    {img.is_published ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                  <button onClick={() => handleDelete(img)} className="px-3 py-2 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 transition-colors">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {showForm && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4 overflow-y-auto" onClick={() => setShowForm(false)}>
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg my-8" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 sticky top-0 bg-white rounded-t-2xl">
              <h3 className="text-lg font-extrabold text-slate-900">{editing ? 'تعديل الصورة' : 'إضافة صورة جديدة'}</h3>
              <button onClick={() => setShowForm(false)} className="w-9 h-9 rounded-lg flex items-center justify-center text-slate-400 hover:bg-slate-100">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSave} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1.5">رابط الصورة *</label>
                <input required value={form.image_url} onChange={(e) => setForm({ ...form, image_url: e.target.value })} dir="ltr" placeholder="https://images.pexels.com/..." className="input" />
                {form.image_url && (
                  <div className="mt-3 rounded-xl overflow-hidden border border-slate-100 aspect-video bg-slate-50">
                    <img src={form.image_url} alt="preview" className="w-full h-full object-cover" />
                  </div>
                )}
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1.5">العنوان</label>
                <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="input" />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1.5">الوصف</label>
                <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} rows={2} className="input resize-none" />
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1.5">التصنيف</label>
                  <input value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} placeholder="التطبيقات" className="input" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1.5">ترتيب العرض</label>
                  <input type="number" value={form.sort_order} onChange={(e) => setForm({ ...form, sort_order: e.target.value })} dir="ltr" className="input" />
                </div>
              </div>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={form.is_published} onChange={(e) => setForm({ ...form, is_published: e.target.checked })} className="w-5 h-5 rounded accent-teal-600" />
                <span className="text-sm font-bold text-slate-700">منشور (ظاهر في الموقع)</span>
              </label>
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
