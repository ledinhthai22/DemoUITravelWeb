import { Link } from 'react-router-dom';
import {
  MapPin,
  Phone,
  Mail,
  Send,
  ShieldCheck,
  Clock,
} from 'lucide-react';

import Logo from '~/assets/Image/Logo.png';

const QUICK_LINKS = [
  { label: 'Trang chủ', href: '/' },
  { label: 'Tours', href: '/tours' },
  { label: 'Điểm đến', href: '/destinations' },
  { label: 'Khách sạn', href: '/hotel' },
  { label: 'Blog', href: '/blog' },
];

const SERVICES = [
  { label: 'Tour trong nước', href: '/tours?category=domestic' },
  { label: 'Tour quốc tế', href: '/tours?category=international' },
  { label: 'Đặt khách sạn', href: '/hotel' },
  { label: 'Tư vấn hành trình', href: '/contact' },
  { label: 'Dịch vụ đoàn riêng', href: '/contact' },
];

const SUPPORT_LINKS = [
  { label: 'Về chúng tôi', href: '/about' },
  { label: 'Liên hệ', href: '/contact' },
  { label: 'Câu hỏi thường gặp', href: '/contact#faq' },
  { label: 'Chính sách bảo mật', href: '/privacy' },
  { label: 'Điều khoản sử dụng', href: '/terms' },
];

function FooterLink({ href, children }) {
  return (
    <Link
      to={href}
      className="text-sm text-slate-500 transition hover:text-blue-600"
    >
      {children}
    </Link>
  );
}

function SocialButton({ href, icon: Icon, label }) {
  return (
    <a
      href={href}
      aria-label={label}
      className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500 transition hover:-translate-y-0.5 hover:border-blue-200 hover:bg-blue-50 hover:text-blue-600"
    >
      <Icon size={18} />
    </a>
  );
}

export default function Footer() {
  return (
    <footer className="border-t border-slate-100 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-14 md:px-8 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="grid gap-10 md:grid-cols-[1.2fr_0.8fr_0.8fr]">
            <div>
              <Link to="/" className="inline-flex items-center gap-3">
                <img
                  src={Logo}
                  alt="Lối Riêng Travel"
                  className="h-11 w-auto"
                />
                <div>
                  <p className="text-lg font-black text-slate-900">
                    Lối Riêng Travel
                  </p>
                  <p className="text-xs font-medium text-slate-400">
                    Travel your own way
                  </p>
                </div>
              </Link>

              <p className="mt-5 max-w-sm text-sm leading-7 text-slate-500">
                Khám phá thế giới theo cách riêng của bạn với tour, khách sạn
                và hành trình được chọn lọc kỹ lưỡng.
              </p>

              <div className="mt-6 flex gap-3">
                <a
                  href="#"
                  aria-label="Facebook"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500 transition hover:-translate-y-0.5 hover:border-blue-200 hover:bg-blue-50 hover:text-blue-600"
                >
                  <i className="fa-brands fa-facebook-f text-sm" />
                </a>

                <a
                  href="#"
                  aria-label="Instagram"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500 transition hover:-translate-y-0.5 hover:border-pink-200 hover:bg-pink-50 hover:text-pink-500"
                >
                  <i className="fa-brands fa-instagram text-sm" />
                </a>

                <a
                  href="#"
                  aria-label="Youtube"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500 transition hover:-translate-y-0.5 hover:border-red-200 hover:bg-red-50 hover:text-red-500"
                >
                  <i className="fa-brands fa-youtube text-sm" />
                </a>
              </div>
            </div>

            <div>
              <h3 className="text-sm font-bold uppercase tracking-wide text-slate-900">
                Khám phá
              </h3>

              <ul className="mt-5 space-y-3">
                {QUICK_LINKS.map((item) => (
                  <li key={item.href}>
                    <FooterLink href={item.href}>{item.label}</FooterLink>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-bold uppercase tracking-wide text-slate-900">
                Dịch vụ
              </h3>

              <ul className="mt-5 space-y-3">
                {SERVICES.map((item) => (
                  <li key={item.label}>
                    <FooterLink href={item.href}>{item.label}</FooterLink>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="rounded-[2rem] border border-slate-100 bg-slate-50 p-5 md:p-6">
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-1">
              <div>
                <h3 className="text-sm font-bold uppercase tracking-wide text-slate-900">
                  Nhận ưu đãi du lịch
                </h3>

                <p className="mt-3 text-sm leading-6 text-slate-500">
                  Đăng ký để nhận thông tin tour mới, khách sạn tốt và ưu đãi
                  theo mùa.
                </p>

                <form className="mt-5 flex gap-2">
                  <input
                    type="email"
                    placeholder="Email của bạn"
                    className="min-w-0 flex-1 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />

                  <button
                    type="submit"
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-blue-600 text-white transition hover:bg-blue-700"
                    aria-label="Đăng ký nhận tin"
                  >
                    <Send size={18} />
                  </button>
                </form>
              </div>

              <div>
                <h3 className="text-sm font-bold uppercase tracking-wide text-slate-900">
                  Liên hệ nhanh
                </h3>

                <div className="mt-5 space-y-4">
                  <div className="flex gap-3">
                    <MapPin size={18} className="mt-0.5 shrink-0 text-blue-600" />
                    <p className="text-sm leading-6 text-slate-500">
                      123 Đường Lê Lợi, Quận 1, TP. Hồ Chí Minh
                    </p>
                  </div>

                  <div className="flex gap-3">
                    <Phone size={18} className="mt-0.5 shrink-0 text-blue-600" />
                    <a
                      href="tel:0901234567"
                      className="text-sm font-semibold text-slate-600 transition hover:text-blue-600"
                    >
                      090 123 4567
                    </a>
                  </div>

                  <div className="flex gap-3">
                    <Mail size={18} className="mt-0.5 shrink-0 text-blue-600" />
                    <a
                      href="mailto:support@loirieng.vn"
                      className="text-sm font-semibold text-slate-600 transition hover:text-blue-600"
                    >
                      support@loirieng.vn
                    </a>
                  </div>

                  <div className="flex gap-3">
                    <Clock size={18} className="mt-0.5 shrink-0 text-blue-600" />
                    <p className="text-sm leading-6 text-slate-500">
                      08:00 - 18:00, Thứ 2 - Chủ nhật
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-slate-100 pt-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-4">
              <p className="text-sm text-slate-400">
                © {new Date().getFullYear()} Lối Riêng Travel. All rights reserved.
              </p>

              <div className="hidden h-4 w-px bg-slate-200 sm:block" />

              <div className="flex items-center gap-1.5 text-sm text-slate-400">
                <ShieldCheck size={15} className="text-blue-600" />
                Đặt tour an toàn & minh bạch
              </div>
            </div>

            <div className="flex flex-wrap gap-5">
              {SUPPORT_LINKS.slice(2).map((item) => (
                <FooterLink key={item.href} href={item.href}>
                  {item.label}
                </FooterLink>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}