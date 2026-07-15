import { Orbit, MessageCircle, Mail, Heart } from 'lucide-react';

const WHATSAPP_NUMBER = '00972595721428';
const EMAIL = 'sawapcps@gmail.com';

export default function Footer() {
  const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER.replace(/[^0-9]/g, '')}`;

  return (
    <footer className="bg-slate-900 pt-16 pb-8">
      <div className="container-x">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-500 to-teal-700 flex items-center justify-center shadow-lg shadow-teal-500/30">
                <Orbit className="w-6 h-6 text-white" strokeWidth={2.5} />
              </div>
              <div className="flex flex-col leading-tight">
                <span className="text-lg font-extrabold text-white" style={{ fontFamily: 'Cairo, sans-serif' }}>
                  مدار تيك
                </span>
                <span className="text-[10px] font-bold text-teal-400 tracking-wider">MADAR TECH</span>
              </div>
            </div>
            <p className="text-[15px] text-slate-400 leading-relaxed max-w-md mb-5">
              منصة عصرية لعرض وتحميل التطبيقات الحديثة. نوفر تطبيقات سطح مكتب وتطبيقات سحابية للموبايل باشتراكات سنوية مرنة ودعم فني سريع.
            </p>
            <div className="flex items-center gap-3">
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-slate-800 hover:bg-green-600 flex items-center justify-center transition-colors"
                aria-label="WhatsApp"
              >
                <MessageCircle className="w-5 h-5 text-slate-300 hover:text-white" />
              </a>
              <a
                href={`mailto:${EMAIL}`}
                className="w-10 h-10 rounded-xl bg-slate-800 hover:bg-teal-600 flex items-center justify-center transition-colors"
                aria-label="Email"
              >
                <Mail className="w-5 h-5 text-slate-300 hover:text-white" />
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white font-extrabold mb-4">روابط سريعة</h4>
            <ul className="flex flex-col gap-3">
              {[
                { label: 'الرئيسية', href: '#home' },
                { label: 'التطبيقات', href: '#apps' },
                { label: 'المميزات', href: '#features' },
                { label: 'الأسعار', href: '#pricing' },
                { label: 'الدعم الفني', href: '#support' },
              ].map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-[15px] text-slate-400 hover:text-teal-400 transition-colors">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-extrabold mb-4">تواصل معنا</h4>
            <ul className="flex flex-col gap-3">
              <li className="flex items-center gap-2 text-[15px] text-slate-400">
                <MessageCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                <span dir="ltr">00972 59 572 1428</span>
              </li>
              <li className="flex items-center gap-2 text-[15px] text-slate-400">
                <Mail className="w-5 h-5 text-teal-500 flex-shrink-0" />
                <span dir="ltr" className="truncate">{EMAIL}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-slate-500 font-bold">
            © {new Date().getFullYear()} مدار تيك. جميع الحقوق محفوظة.
          </p>
          <p className="flex items-center gap-1.5 text-sm text-slate-500 font-bold">
            صُنع بـ <Heart className="w-4 h-4 text-red-500 fill-red-500" /> في فلسطين
          </p>
        </div>
      </div>
    </footer>
  );
}
