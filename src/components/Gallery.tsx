import { useEffect, useState } from 'react';
import { Image as ImageIcon, X, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';
import { supabase, type GalleryImageRow } from '../lib/supabase';

export default function Gallery() {
  const [images, setImages] = useState<GalleryImageRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [lightbox, setLightbox] = useState<number | null>(null);

  useEffect(() => {
    (async () => {
      const { data } = await supabase
        .from('gallery_images')
        .select('*')
        .eq('is_published', true)
        .order('sort_order', { ascending: true });
      setImages(data ?? []);
      setLoading(false);
    })();
  }, []);

  const openLightbox = (idx: number) => setLightbox(idx);
  const closeLightbox = () => setLightbox(null);
  const prev = () => setLightbox((i) => (i === null ? null : (i - 1 + images.length) % images.length));
  const next = () => setLightbox((i) => (i === null ? null : (i + 1) % images.length));

  return (
    <section id="gallery" className="py-20 lg:py-28 bg-white relative overflow-hidden">
      <div className="absolute top-0 left-0 w-72 h-72 bg-amber-50 rounded-full blur-3xl opacity-50" />

      <div className="container-x relative">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="section-eyebrow mb-4">
            <ImageIcon className="w-4 h-4" />
            معرض الصور
          </span>
          <h2 className="text-3xl lg:text-4xl font-black text-slate-900 mb-4" style={{ fontFamily: 'Cairo, sans-serif' }}>
            لقطات من التطبيقات
          </h2>
          <p className="text-lg text-slate-500 leading-relaxed">
            تعرف على واجهات التطبيقات ومميزاتها من خلال معرض الصور
          </p>
        </div>

        {loading ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="aspect-video rounded-2xl bg-slate-200 animate-pulse" />
            ))}
          </div>
        ) : images.length === 0 ? (
          <div className="text-center py-12 text-slate-400 font-bold">لا توجد صور في المعرض حالياً</div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {images.map((img, idx) => (
              <button
                key={img.id}
                onClick={() => openLightbox(idx)}
                className="group relative aspect-video rounded-2xl overflow-hidden bg-slate-100 hover:shadow-xl hover:shadow-slate-200/50 transition-all"
              >
                <img
                  src={img.image_url}
                  alt={img.title ?? ''}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute top-4 left-4 w-10 h-10 rounded-xl glass flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <ZoomIn className="w-5 h-5 text-white" />
                </div>
                {(img.title || img.description) && (
                  <div className="absolute bottom-0 inset-x-0 p-4 text-right translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                    {img.title && <h3 className="text-white font-extrabold text-base mb-0.5">{img.title}</h3>}
                    {img.description && <p className="text-white/80 text-sm line-clamp-1">{img.description}</p>}
                  </div>
                )}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Lightbox */}
      {lightbox !== null && images[lightbox] && (
        <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4 animate-scale-in" onClick={closeLightbox}>
          <button className="absolute top-5 left-5 w-11 h-11 rounded-xl glass flex items-center justify-center text-white hover:bg-white/20 transition-colors z-10" onClick={closeLightbox}>
            <X className="w-6 h-6" />
          </button>
          <button className="absolute right-5 top-1/2 -translate-y-1/2 w-12 h-12 rounded-xl glass flex items-center justify-center text-white hover:bg-white/20 transition-colors z-10" onClick={(e) => { e.stopPropagation(); prev(); }}>
            <ChevronRight className="w-7 h-7" />
          </button>
          <button className="absolute left-5 top-1/2 -translate-y-1/2 w-12 h-12 rounded-xl glass flex items-center justify-center text-white hover:bg-white/20 transition-colors z-10" onClick={(e) => { e.stopPropagation(); next(); }}>
            <ChevronLeft className="w-7 h-7" />
          </button>
          <div className="max-w-5xl w-full" onClick={(e) => e.stopPropagation()}>
            <img src={images[lightbox].image_url} alt={images[lightbox].title ?? ''} className="w-full max-h-[80vh] object-contain rounded-xl" />
            {(images[lightbox].title || images[lightbox].description) && (
              <div className="text-center mt-4">
                {images[lightbox].title && <h3 className="text-white font-extrabold text-lg mb-1">{images[lightbox].title}</h3>}
                {images[lightbox].description && <p className="text-white/70 text-sm">{images[lightbox].description}</p>}
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
