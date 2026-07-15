import { useEffect, useState } from 'react';
import { Smartphone, Monitor, Cloud, Download, Star, ExternalLink } from 'lucide-react';
import { supabase, type AppRow } from '../lib/supabase';

function getPlatformIcon(platform: string) {
  const p = platform ?? '';
  if (p.includes('Android') || p.includes('iOS') || p.includes('Mobile')) return Smartphone;
  if (p.includes('Web') || p.includes('Cloud')) return Cloud;
  return Monitor;
}

export default function AppsShowcase() {
  const [apps, setApps] = useState<AppRow[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const { data } = await supabase
        .from('apps')
        .select('*')
        .eq('is_published', true)
        .order('sort_order', { ascending: true });
      setApps(data ?? []);
      setLoading(false);
    })();
  }, []);

  return (
    <section id="apps" className="py-20 lg:py-28 relative">
      <div className="container-x">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="section-eyebrow mb-4">
            <Download className="w-4 h-4" />
            التطبيقات المتاحة
          </span>
          <h2 className="text-3xl lg:text-4xl font-black text-slate-900 mb-4" style={{ fontFamily: 'Cairo, sans-serif' }}>
            تطبيقات مصممة لتسهيل عملك
          </h2>
          <p className="text-lg text-slate-500 leading-relaxed">
            اختر التطبيق المناسب لاحتياجاتك — تحميل مباشر وسريع لجميع التطبيقات
          </p>
        </div>

        {loading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="card p-7 animate-pulse">
                <div className="w-16 h-16 rounded-2xl bg-slate-200 mb-6" />
                <div className="h-4 bg-slate-200 rounded w-20 mb-3" />
                <div className="h-6 bg-slate-200 rounded w-3/4 mb-2" />
                <div className="h-4 bg-slate-200 rounded w-full mb-2" />
                <div className="h-4 bg-slate-200 rounded w-2/3 mb-5" />
                <div className="h-12 bg-slate-200 rounded-xl" />
              </div>
            ))}
          </div>
        ) : apps.length === 0 ? (
          <div className="text-center py-12 text-slate-400 font-bold">لا توجد تطبيقات منشورة حالياً</div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {apps.map((app) => {
              const Icon = getPlatformIcon(app.platform ?? '');
              const hasDownload = app.download_url && app.download_url !== '#';
              const hasCloud = app.cloud_url;
              return (
                <article key={app.id} className="card p-7 hover:shadow-xl hover:shadow-slate-200/50 hover:-translate-y-1.5 hover:border-teal-100 group">
                  <div className="flex items-start justify-between mb-6">
                    {app.icon_url ? (
                      <img src={app.icon_url} alt={app.name} className="w-16 h-16 rounded-2xl object-cover shadow-lg group-hover:scale-110 transition-transform duration-500" />
                    ) : (
                      <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-teal-500 to-teal-700 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-500">
                        <Icon className="w-8 h-8 text-white" strokeWidth={2} />
                      </div>
                    )}
                    <div className="flex items-center gap-1 px-3 py-1.5 rounded-full bg-amber-50 border border-amber-100">
                      <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                      <span className="text-sm font-bold text-amber-700">{app.rating}</span>
                    </div>
                  </div>

                  {app.category && (
                    <span className="inline-block text-xs font-bold text-teal-700 bg-teal-50 px-3 py-1 rounded-full mb-3">
                      {app.category ?? ''}
                    </span>
                  )}

                  <h3 className="text-xl font-extrabold text-slate-900 mb-2">{app.name}</h3>
                  {app.tagline && <p className="text-sm text-teal-600 font-bold mb-2">{app.tagline ?? ''}</p>}
                  <p className="text-[15px] text-slate-500 leading-relaxed mb-5 line-clamp-3">{app.description ?? ''}</p>

                  <div className="flex items-center justify-between text-xs text-slate-400 font-bold mb-5 pb-5 border-b border-slate-100">
                    <span>الإصدار {app.version}</span>
                    <span>الحجم: {app.file_size}</span>
                  </div>

                  {/* Download buttons */}
                  <div className="flex flex-col gap-2">
                    {hasDownload && (
                      <a href={app.download_url ?? '#'} target="_blank" rel="noopener noreferrer" className="btn-primary w-full">
                        <Download className="w-5 h-5" />
                        تحميل التطبيق
                      </a>
                    )}
                    {hasCloud && (
                      <a href={app.cloud_url ?? '#'} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-xl bg-cyan-50 text-cyan-700 font-bold text-[15px] border border-cyan-100 hover:bg-cyan-100 transition-all">
                        <Cloud className="w-5 h-5" />
                        النسخة السحابية
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                    {!hasDownload && !hasCloud && (
                      <a href="#pricing" className="btn-primary w-full">
                        <Download className="w-5 h-5" />
                        اشترك للتحميل
                      </a>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Platform note */}
        <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-6 text-center">
          <div className="flex items-center gap-2 text-slate-500 font-bold">
            <Monitor className="w-5 h-5 text-teal-600" />
            متوافق مع Windows
          </div>
          <div className="w-1.5 h-1.5 rounded-full bg-slate-300 hidden sm:block" />
          <div className="flex items-center gap-2 text-slate-500 font-bold">
            <Smartphone className="w-5 h-5 text-teal-600" />
            متوافق مع Android و iOS
          </div>
          <div className="w-1.5 h-1.5 rounded-full bg-slate-300 hidden sm:block" />
          <div className="flex items-center gap-2 text-slate-500 font-bold">
            <Cloud className="w-5 h-5 text-teal-600" />
            نسخة سحابية متاحة
          </div>
        </div>
      </div>
    </section>
  );
}
