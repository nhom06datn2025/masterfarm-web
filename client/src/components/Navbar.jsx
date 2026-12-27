import { useState, useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X, Phone, ArrowRight, ChevronDown, ExternalLink } from 'lucide-react';

export default function Navbar({
  phone = '0337768787',
  phoneFormatted = '0337 768 787',
  facebookUrl = 'https://web.facebook.com/thuyphanxacdongvat?mibextid=wwXIfr&rdid=kpurmDwfvHUm1RuO&share_url=https%3A%2F%2Fweb.facebook.com%2Fshare%2F1QnxNYZ71d%2F%3Fmibextid%3DwwXIfr%26_rdc%3D1%26_rdr#',
  products = [],
  onOpenModal,
}) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState(null);

  const navItems = [
    {
      label: 'TRANG CHỦ',
      to: '/',
      end: true,
    },
    {
      label: 'VỀ CHÚNG TÔI',
      to: '/ve-chung-toi',
      children: [
        { label: 'GIỚI THIỆU MASTERFARM', to: '/ve-chung-toi' },
        { label: 'TẦM NHÌN – SỨ MỆNH – GIÁ TRỊ CỐT LÕI', to: '/ve-chung-toi' },
        { label: 'HỒ SƠ PHÁP LÝ DOANH NGHIỆP', to: '/ve-chung-toi' },
      ],
    },
    {
      label: 'GIẢI PHÁP',
      to: '/giai-phap',
      children: [
        { label: 'TẤT CẢ GIẢI PHÁP & LĨNH VỰC', to: '/giai-phap' },
        ...products.map((p) => ({
          label: p.name,
          to: `/giai-phap/${p.slug}`,
        })),
        { label: 'DỰ ÁN TRIỂN KHAI', to: '/du-an' },
      ],
    },
    {
      label: 'DỰ ÁN',
      to: '/du-an',
      children: [
        { label: 'DỰ ÁN TIÊU BIỂU', to: '/du-an' },
        { label: 'AN TOÀN SINH HỌC & THỦY PHÂN', to: '/giai-phap/thiet-bi-thuy-phan-xu-ly-xac-dong-vat' },
        { label: 'HỆ THỐNG IoT & TỰ ĐỘNG HÓA', to: '/giai-phap/giai-phap-iot-va-tu-dong-hoa' },
      ],
    },
    {
      label: 'TIN TỨC',
      to: '/tin-tuc',
      children: [
        { label: 'TIN TỨC & KIẾN THỨC CHĂN NUÔI', to: '/tin-tuc' },
        { label: 'AN TOÀN SINH HỌC TRANG TRẠI', to: '/tin-tuc' },
        { label: 'CÔNG NGHỆ THỦY PHÂN & MÔI TRƯỜNG', to: '/tin-tuc' },
      ],
    },
    {
      label: 'LIÊN HỆ',
      to: '/lien-he',
      children: [
        { label: 'TRANG LIÊN HỆ MASTERFARM', to: '/lien-he' },
        { label: 'FANPAGE FACEBOOK MASTERFARM', href: facebookUrl, external: true },
        { label: `HOTLINE: ${phoneFormatted}`, href: `tel:${phone}` },
        { label: 'ĐĂNG KÝ TƯ VẤN NHANH', action: 'modal' },
      ],
    },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 bg-white transition-all duration-300 ${
        scrolled
          ? 'border-b border-[#68bd46]/35 shadow-md shadow-emerald-950/5'
          : 'border-b border-emerald-100'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2.5 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <Link to="/" className="flex shrink-0 items-center gap-2 focus:outline-none">
          <img
            src="/images/logo-horizontal.jpg"
            alt="MASTERFARM - Smart Equipment for Modern Livestock"
            className="h-11 w-auto object-contain sm:h-12"
          />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <div key={item.label} className="group relative">
              <NavLink
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `inline-flex items-center gap-1 whitespace-nowrap rounded-lg px-3 py-2.5 text-[13px] font-bold tracking-wide transition-colors xl:text-sm ${
                    isActive
                      ? 'text-[#498330]'
                      : 'text-[#222222] group-hover:text-[#498330]'
                  }`
                }
              >
                <span>{item.label}</span>
                {item.children && (
                  <ChevronDown className="h-3.5 w-3.5 text-[#555555] transition-transform duration-200 group-hover:rotate-180 group-hover:text-[#498330]" />
                )}
              </NavLink>

              {item.children && (
                <div className="pointer-events-none invisible absolute left-0 top-full z-50 pt-2 opacity-0 transition-all duration-200 group-hover:pointer-events-auto group-hover:visible group-hover:opacity-100">
                  <div className="relative min-w-[275px] rounded-xl border border-emerald-100 bg-white py-2.5 shadow-[0_12px_32px_rgba(0,0,0,0.12)]">
                    <div className="absolute -top-2 left-7 h-4 w-4 rotate-45 border-l border-t border-emerald-100 bg-white" />

                    <ul className="relative z-10 flex flex-col">
                      {item.children.map((sub) => (
                        <li key={sub.label}>
                          {sub.action === 'modal' ? (
                            <button
                              type="button"
                              onClick={() => onOpenModal && onOpenModal()}
                              className="flex w-full items-center justify-between px-5 py-2.5 text-left text-[13px] font-semibold tracking-wide text-[#4A5550] transition hover:bg-[#F2FAF4] hover:text-[#0B5D2A]"
                            >
                              <span>{sub.label}</span>
                            </button>
                          ) : sub.to ? (
                            <Link
                              to={sub.to}
                              className="block px-5 py-2.5 text-[13px] font-semibold tracking-wide text-[#4A5550] transition hover:bg-[#F2FAF4] hover:text-[#0B5D2A]"
                            >
                              {sub.label}
                            </Link>
                          ) : (
                            <a
                              href={sub.href}
                              target={sub.external ? '_blank' : undefined}
                              rel={sub.external ? 'noreferrer' : undefined}
                              className="flex items-center justify-between gap-2 px-5 py-2.5 text-[13px] font-semibold tracking-wide text-[#4A5550] transition hover:bg-[#F2FAF4] hover:text-[#0B5D2A]"
                            >
                              <span>{sub.label}</span>
                              {sub.external && (
                                <ExternalLink className="h-3.5 w-3.5 shrink-0 text-[#4CB71B]" />
                              )}
                            </a>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </div>
          ))}
        </nav>

        {/* Actions */}
        <div className="hidden shrink-0 items-center gap-2.5 lg:flex">
          <a
            href={`tel:${phone}`}
            className="hidden items-center gap-1.5 rounded-full border border-[#CBE8D2] bg-[#F2FAF4] px-3 py-2 text-xs font-bold text-[#0B5D2A] transition hover:border-[#4CB71B] xl:inline-flex xl:text-sm"
          >
            <Phone className="h-4 w-4 text-[#4CB71B]" />
            <span>{phoneFormatted}</span>
          </a>
          <button
            type="button"
            onClick={() => onOpenModal && onOpenModal()}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#68bd46] px-4 py-2 text-xs font-bold uppercase tracking-wide text-white shadow-sm transition hover:bg-[#4ea32c] xl:px-5 xl:text-sm"
          >
            <span>ĐĂNG KÝ TƯ VẤN</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        {/* Mobile Quick CTA + Menu Button */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            onClick={() => onOpenModal && onOpenModal()}
            className="rounded-full bg-[#68bd46] px-3.5 py-1.5 text-xs font-bold uppercase text-white shadow-xs"
          >
            ĐĂNG KÝ TƯ VẤN
          </button>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label="Mở menu điều hướng"
            className="inline-flex items-center justify-center rounded-lg border border-[#D6ECDC] p-2 text-[#0B5D2A] hover:bg-[#F2FAF4]"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {open && (
        <div className="max-h-[80vh] overflow-y-auto border-t border-[#D6ECDC] bg-white px-4 pb-5 pt-3 shadow-lg lg:hidden">
          <div className="flex flex-col space-y-1">
            {navItems.map((item) => {
              const isExpanded = mobileExpanded === item.label;
              return (
                <div key={item.label} className="border-b border-emerald-50 last:border-b-0">
                  <div className="flex items-center justify-between">
                    <Link
                      to={item.to}
                      onClick={() => setOpen(false)}
                      className="flex-1 rounded-lg px-3 py-2.5 text-sm font-bold text-[#1F3A28] hover:text-[#0B5D2A]"
                    >
                      {item.label}
                    </Link>
                    {item.children && (
                      <button
                        type="button"
                        onClick={() =>
                          setMobileExpanded(isExpanded ? null : item.label)
                        }
                        aria-label={`Mở danh mục con ${item.label}`}
                        className="rounded-lg p-2 text-[#0B5D2A] hover:bg-[#F2FAF4]"
                      >
                        <ChevronDown
                          className={`h-4 w-4 transition-transform ${
                            isExpanded ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                    )}
                  </div>

                  {item.children && isExpanded && (
                    <div className="mb-2 ml-3 flex flex-col space-y-1 border-l-2 border-[#68bd46]/50 pl-3">
                      {item.children.map((sub) =>
                        sub.action === 'modal' ? (
                          <button
                            key={sub.label}
                            type="button"
                            onClick={() => {
                              setOpen(false);
                              if (onOpenModal) onOpenModal();
                            }}
                            className="py-1.5 text-left text-xs font-semibold text-[#4A6353] hover:text-[#0B5D2A]"
                          >
                            {sub.label}
                          </button>
                        ) : sub.to ? (
                          <Link
                            key={sub.label}
                            to={sub.to}
                            onClick={() => setOpen(false)}
                            className="py-1.5 text-xs font-semibold text-[#4A6353] hover:text-[#0B5D2A]"
                          >
                            {sub.label}
                          </Link>
                        ) : (
                          <a
                            key={sub.label}
                            href={sub.href}
                            target={sub.external ? '_blank' : undefined}
                            rel={sub.external ? 'noreferrer' : undefined}
                            onClick={() => setOpen(false)}
                            className="flex items-center gap-1.5 py-1.5 text-xs font-semibold text-[#4A6353] hover:text-[#0B5D2A]"
                          >
                            <span>{sub.label}</span>
                            {sub.external && <ExternalLink className="h-3 w-3 text-[#4CB71B]" />}
                          </a>
                        )
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-4 flex flex-col gap-2 border-t border-emerald-100 pt-4">
            <a
              href={`tel:${phone}`}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#D6ECDC] bg-[#F2FAF4] px-4 py-2.5 text-sm font-bold text-[#0B5D2A]"
            >
              <Phone className="h-4 w-4 text-[#4CB71B]" />
              <span>HOTLINE: {phoneFormatted}</span>
            </a>
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                if (onOpenModal) onOpenModal();
              }}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#68bd46] px-4 py-2.5 text-sm font-bold uppercase text-white"
            >
              <span>ĐĂNG KÝ TƯ VẤN & BÁO GIÁ</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
