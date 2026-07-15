import { MessageCircle, Mail, Clock, Headphones, ArrowLeft } from 'lucide-react';

const WHATSAPP_NUMBER = '00972595721428';
const WHATSAPP_DISPLAY = '00972 59 572 1428';
const EMAIL = 'sawapcps@gmail.com';

export default function Support() {
  const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER.replace(/[^0-9]/g, '')}`;
  const emailLink = `mailto:${EMAIL}`;

  return (
    <section id="support" className="py-20 lg:py-28 bg-white relative overflow-hidden">
      <div className="container-x relative">
        <div className="relative rounded-3xl bg-gradient-to-br from-teal-600 via-teal-700 to-teal-800 p-8 lg:p-14 overflow-hidden">
          {/* Decorations */}
          <div className="absolute top-0 left-0 w-80 h-80 bg-white/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-0 w-72 h-72 bg-amber-400/10 rounded-full blur-3xl" />

          <div className="relative grid lg:grid-cols-2 gap-10 items-center">
            {/* Left: text */}
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 mb-5">
                <Headphones className="w-4 h-4 text-amber-300" />
                <span className="text-sm font-bold text-white">الدعم الفني</span>
              </div>

              <h2 className="text-3xl lg:text-4xl font-black text-white mb-4 leading-tight" style={{ fontFamily: 'Cairo, sans-serif' }}>
                نحن هنا لمساعدتك دائماً
              </h2>
              <p className="text-lg text-teal-50 leading-relaxed mb-6">
                فريق الدعم الفني لدينا جاهز للرد على استفساراتك ومساعدتك في تفعيل اشتراكك وتحميل تطبيقاتك خلال 4 ساعات فقط.
              </p>

              <div className="flex items-center gap-3 mb-8">
                <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/10 border border-white/20">
                  <Clock className="w-5 h-5 text-amber-300" />
                  <span className="text-white font-bold text-sm">رد خلال 4 ساعات</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white text-teal-700 font-bold text-[15px] hover:bg-amber-50 hover:shadow-lg transition-all"
                >
                  <MessageCircle className="w-5 h-5" />
                  تواصل عبر الواتساب
                </a>
                <a
                  href={emailLink}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-teal-800/50 text-white font-bold text-[15px] border border-white/20 hover:bg-teal-800 transition-all"
                >
                  <Mail className="w-5 h-5" />
                  راسلنا عبر البريد
                </a>
              </div>
            </div>

            {/* Right: contact cards */}
            <div className="flex flex-col gap-4">
              <div className="p-6 rounded-2xl bg-white/10 border border-white/20 backdrop-blur-sm">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-green-500/20 flex items-center justify-center flex-shrink-0">
                    <MessageCircle className="w-6 h-6 text-green-300" />
                  </div>
                  <div>
                    <p className="text-sm text-teal-100 font-bold mb-0.5">رقم الواتساب والرسائل</p>
                    <p dir="ltr" className="text-lg text-white font-extrabold tracking-wide text-right">
                      {WHATSAPP_DISPLAY}
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-6 rounded-2xl bg-white/10 border border-white/20 backdrop-blur-sm">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-amber-500/20 flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-amber-300" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm text-teal-100 font-bold mb-0.5">البريد الإلكتروني</p>
                    <p dir="ltr" className="text-base text-white font-extrabold truncate text-right">
                      {EMAIL}
                    </p>
                  </div>
                </div>
              </div>

              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-5 rounded-2xl bg-amber-400 text-teal-900 font-bold hover:bg-amber-300 transition-all group"
              >
                <span>تفعيل اشتراكك الآن</span>
                <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
