import { useEffect, useState } from 'react';
import { Check, Crown, Sparkles, Star } from 'lucide-react';
import { supabase, type PlanRow } from '../lib/supabase';

const planIcons: Record<number, typeof Star> = {
  1: Star,
  2: Crown,
  3: Sparkles,
};

const planBadges: Record<number, string> = {
  2: 'الأكثر طلباً',
  3: 'أفضل قيمة',
};

export default function Pricing() {
  const [plans, setPlans] = useState<PlanRow[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const { data } = await supabase
        .from('plans')
        .select('*')
        .eq('is_active', true)
        .order('sort_order', { ascending: true });
      setPlans(data ?? []);
      setLoading(false);
    })();
  }, []);

  return (
    <section id="pricing" className="py-20 lg:py-28 relative overflow-hidden">
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-amber-50 rounded-full blur-3xl opacity-60" />

      <div className="container-x relative">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="section-eyebrow mb-4">
            <Crown className="w-4 h-4" />
            باقات الاشتراك
          </span>
          <h2 className="text-3xl lg:text-4xl font-black text-slate-900 mb-4" style={{ fontFamily: 'Cairo, sans-serif' }}>
            اختر الباقة المناسبة لك
          </h2>
          <p className="text-lg text-slate-500 leading-relaxed">
            اشتراكات سنوية مرنة — سنة، سنتان، أو ثلاث سنوات. كلما زادت المدة، زاد التوفير
          </p>
        </div>

        {loading ? (
          <div className="grid md:grid-cols-3 gap-6 lg:gap-8 max-w-5xl mx-auto">
            {[1, 2, 3].map((i) => (
              <div key={i} className="card p-8 animate-pulse">
                <div className="w-14 h-14 rounded-xl bg-slate-200 mb-5" />
                <div className="h-5 bg-slate-200 rounded w-2/3 mb-2" />
                <div className="h-4 bg-slate-200 rounded w-1/2 mb-5" />
                <div className="h-10 bg-slate-200 rounded w-1/2 mb-1" />
                <div className="h-4 bg-slate-200 rounded w-1/3 mb-6" />
                <div className="space-y-3 mb-8">
                  {[1, 2, 3, 4].map((j) => (
                    <div key={j} className="h-4 bg-slate-200 rounded w-full" />
                  ))}
                </div>
                <div className="h-12 bg-slate-200 rounded-xl" />
              </div>
            ))}
          </div>
        ) : (
          <div className="grid md:grid-cols-3 gap-6 lg:gap-8 max-w-5xl mx-auto">
            {plans.map((plan) => {
              const Icon = planIcons[plan.duration_years] ?? Star;
              const badge = planBadges[plan.duration_years];
              const highlighted = plan.is_popular;
              return (
                <div
                  key={plan.id}
                  className={`relative card p-8 flex flex-col ${
                    highlighted
                      ? 'border-2 border-teal-500 shadow-2xl shadow-teal-200/50 lg:scale-105 lg:-translate-y-2'
                      : 'hover:shadow-xl hover:shadow-slate-200/50 hover:border-teal-100'
                  }`}
                >
                  {badge && (
                    <div className={`absolute -top-3.5 right-1/2 translate-x-1/2 px-4 py-1.5 rounded-full text-xs font-bold ${highlighted ? 'bg-teal-600 text-white shadow-lg shadow-teal-500/40' : 'bg-amber-100 text-amber-700 border border-amber-200'}`}>
                      {badge}
                    </div>
                  )}

                  <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-5 ${highlighted ? 'bg-gradient-to-br from-teal-500 to-teal-700 shadow-lg shadow-teal-500/30' : 'bg-gradient-to-br from-teal-50 to-teal-100'}`}>
                    <Icon className={`w-7 h-7 ${highlighted ? 'text-white' : 'text-teal-600'}`} strokeWidth={2} />
                  </div>

                  <h3 className="text-xl font-extrabold text-slate-900 mb-1">{plan.name}</h3>
                  <p className="text-sm text-slate-500 font-bold mb-5">{plan.description}</p>

                  <div className="flex items-baseline gap-1 mb-1">
                    <span className="text-4xl font-black text-slate-900">{plan.price}</span>
                    <span className="text-xl font-bold text-slate-400">{plan.currency === 'USD' ? '$' : '₪'}</span>
                  </div>
                  <p className="text-sm text-slate-500 font-bold mb-6">/ {plan.duration_years} {plan.duration_years === 1 ? 'سنة' : 'سنوات'}</p>

                  <ul className="flex flex-col gap-3 mb-8 flex-1">
                    {(plan.features ?? []).map((f, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-[15px] text-slate-600">
                        <div className="mt-0.5 w-5 h-5 rounded-full bg-teal-50 flex items-center justify-center flex-shrink-0">
                          <Check className="w-3.5 h-3.5 text-teal-600" strokeWidth={3} />
                        </div>
                        {f}
                      </li>
                    ))}
                  </ul>

                  <a href="#support" className={`w-full py-3.5 rounded-xl font-bold text-[15px] transition-all duration-300 ${highlighted ? 'bg-teal-600 text-white hover:bg-teal-700 hover:shadow-lg hover:shadow-teal-500/30' : 'bg-white text-teal-700 border border-teal-200 hover:bg-teal-50'}`}>
                    اشترك الآن
                  </a>
                </div>
              );
            })}
          </div>
        )}

        <p className="text-center text-sm text-slate-400 font-bold mt-8">
          جميع الباقات تشمل تحديثات مجانية ودعم فني طوال فترة الاشتراك
        </p>
      </div>
    </section>
  );
}
