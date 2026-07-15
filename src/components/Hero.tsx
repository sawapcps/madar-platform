import { Download, Sparkles, ShieldCheck, Zap } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 grid-pattern opacity-60" />
      <div className="absolute top-20 -right-20 w-96 h-96 bg-teal-200/30 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-0 -left-20 w-96 h-96 bg-amber-200/20 rounded-full blur-3xl animate-float-delayed" />

      <div className="container-x relative">
        <div className="max-w-3xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-teal-100 shadow-sm shadow-teal-100/50 mb-8 animate-fade-up">
            <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <span className="text-sm font-bold text-slate-700">منصة التطبيقات الحديثة لعام 2026</span>
          </div>

          {/* Heading */}
          <h1
            className="text-4xl sm:text-5xl lg:text-6xl font-black leading-tight mb-6 animate-fade-up"
            style={{ fontFamily: 'Cairo, sans-serif', animationDelay: '0.1s' }}
          >
            حمّل تطبيقاتك المفضلة
            <br />
            <span className="gradient-text">بكل سهولة وأمان</span>
          </h1>

          {/* Subheading */}
          <p
            className="text-lg lg:text-xl text-slate-500 leading-relaxed mb-10 max-w-2xl mx-auto animate-fade-up"
            style={{ animationDelay: '0.2s' }}
          >
            مدار تيك منصة عصرية لتحميل التطبيقات الحديثة — تطبيقات سطح المكتب والتطبيقات السحابية للموبايل، باشتراكات سنوية مرنة ودعم فني سريع على مدار الساعة.
          </p>

          {/* CTAs */}
          <div
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-14 animate-fade-up"
            style={{ animationDelay: '0.3s' }}
          >
            <a href="#apps" className="btn-primary text-base">
              <Download className="w-5 h-5" />
              ابدأ التحميل مجاناً
            </a>
            <a href="#pricing" className="btn-ghost text-base">
              عرض الباقات
            </a>
          </div>

          {/* Stats */}
          <div
            className="grid grid-cols-3 gap-4 sm:gap-8 max-w-2xl mx-auto animate-fade-up"
            style={{ animationDelay: '0.4s' }}
          >
            {[
              { icon: Download, value: '+50', label: 'تطبيق متوفر', gradient: 'from-teal-400 to-teal-600' },
              { icon: ShieldCheck, value: '100%', label: 'تحميل آمن', gradient: 'from-cyan-400 to-teal-600' },
              { icon: Zap, value: '4 ساعات', label: 'رد الدعم الفني', gradient: 'from-amber-400 to-orange-500' },
            ].map((stat) => (
              <div key={stat.label} className="flex flex-col items-center gap-1">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.gradient} flex items-center justify-center shadow-lg mb-2 ring-1 ring-white/30`}>
                  <stat.icon className="w-6 h-6 text-white" strokeWidth={2.5} />
                </div>
                <span className="text-2xl sm:text-3xl font-extrabold text-slate-900">{stat.value}</span>
                <span className="text-sm text-slate-500 font-bold">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
