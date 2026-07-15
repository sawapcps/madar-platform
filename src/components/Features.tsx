import { ShieldCheck, RefreshCw, Headphones, Zap, BarChart3, Lock } from 'lucide-react';

const features = [
  {
    icon: ShieldCheck,
    title: 'تحميل آمن وموثوق',
    description: 'جميع التطبيقات مفحوصة ومحمية من الفيروسات. تحميل مباشر بدون روابط مزعجة أو إعلانات.',
    gradient: 'from-teal-400 to-teal-600',
  },
  {
    icon: RefreshCw,
    title: 'تحديثات مستمرة',
    description: 'تحديثات دورية مجانية طوال فترة اشتراكك مع إضافات ومميزات جديدة باستمرار.',
    gradient: 'from-cyan-400 to-teal-600',
  },
  {
    icon: Headphones,
    title: 'دعم فني سريع',
    description: 'فريق دعم فني متخصص يرد على استفساراتك خلال 4 ساعات عبر الواتساب والرسائل.',
    gradient: 'from-amber-400 to-orange-500',
  },
  {
    icon: Zap,
    title: 'أداء فائق السرعة',
    description: 'تطبيقات خفيفة ومحسّنة تعمل بسلاسة على جميع الأجهزة بدون بطء أو توقف.',
    gradient: 'from-teal-500 to-cyan-600',
  },
  {
    icon: BarChart3,
    title: 'تقارير وإحصائيات',
    description: 'لوحات تحكم وتقارير مفصلة تساعدك على متابعة أداء عملك واتخاذ قرارات صحيحة.',
    gradient: 'from-rose-400 to-pink-600',
  },
  {
    icon: Lock,
    title: 'حماية البيانات',
    description: 'تشفير كامل للبيانات ونسخ احتياطي تلقائي يضمن عدم فقدان أي معلومة من بياناتك.',
    gradient: 'from-slate-500 to-slate-700',
  },
];

export default function Features() {
  return (
    <section id="features" className="py-20 lg:py-28 bg-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-72 h-72 bg-teal-50 rounded-full blur-3xl opacity-50" />

      <div className="container-x relative">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="section-eyebrow mb-4">
            <Zap className="w-4 h-4" />
            لماذا مدار تيك؟
          </span>
          <h2 className="text-3xl lg:text-4xl font-black text-slate-900 mb-4" style={{ fontFamily: 'Cairo, sans-serif' }}>
            مميزات تجعلنا الخيار الأمثل
          </h2>
          <p className="text-lg text-slate-500 leading-relaxed">
            نقدم لك تجربة استخدام مريحة وأدوات قوية تساعدك على إدارة عملك بكفاءة
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="group p-7 rounded-2xl bg-slate-50/50 border border-slate-100 hover:bg-white hover:shadow-xl hover:shadow-slate-200/50 hover:border-teal-100 transition-all duration-500 hover:-translate-y-1"
            >
              <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-5 shadow-lg ring-1 ring-white/30 group-hover:scale-110 group-hover:shadow-xl transition-all duration-500`}>
                <feature.icon className="w-8 h-8 text-white" strokeWidth={2.5} />
              </div>
              <h3 className="text-lg font-extrabold text-slate-900 mb-2">{feature.title}</h3>
              <p className="text-[15px] text-slate-500 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
