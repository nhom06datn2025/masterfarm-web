import { useState, useEffect } from 'react';
import { Phone, Mail, MessageCircle, ClipboardEdit, ArrowUp, Facebook } from 'lucide-react';

export default function FloatingContactBar({
  phone = '0337768787',
  phoneFormatted = '0337 768 787',
  email = 'thietbimasterfarm@gmail.com',
  facebookUrl = 'https://web.facebook.com/thuyphanxacdongvat?mibextid=wwXIfr&rdid=kpurmDwfvHUm1RuO&share_url=https%3A%2F%2Fweb.facebook.com%2Fshare%2F1QnxNYZ71d%2F%3Fmibextid%3DwwXIfr%26_rdc%3D1%26_rdr#',
  onOpenModal,
}) {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 400);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Desktop: Right-Edge Vertical Contact Stack (Hachi .hc-contact style with Facebook) */}
      <aside
        aria-label="Thanh liên hệ nhanh"
        className="fixed right-3 top-1/2 z-40 hidden -translate-y-1/2 flex-col gap-1.5 md:flex"
      >
        <a
          href={facebookUrl}
          target="_blank"
          rel="noreferrer"
          title="Fanpage Facebook Masterfarm"
          className="group relative flex h-13 w-13 flex-col items-center justify-center rounded-xl bg-[#1877F2] text-white shadow-md shadow-blue-950/20 transition hover:brightness-110"
        >
          <Facebook className="h-5 w-5" />
          <span className="mt-0.5 text-[10px] font-bold">Facebook</span>
          <span className="pointer-events-none absolute right-full mr-2 whitespace-nowrap rounded-lg bg-[#1877F2] px-2.5 py-1.5 text-xs font-bold text-white opacity-0 shadow-md transition group-hover:opacity-100">
            Fanpage Facebook Masterfarm
          </span>
        </a>

        <a
          href={`https://zalo.me/${phone}`}
          target="_blank"
          rel="noreferrer"
          title="Chat Zalo Masterfarm"
          className="group relative flex h-13 w-13 flex-col items-center justify-center rounded-xl bg-[#4CB71B] text-white shadow-md shadow-emerald-950/20 transition hover:bg-[#0B5D2A]"
        >
          <MessageCircle className="h-5 w-5" />
          <span className="mt-0.5 text-[10px] font-bold">Zalo</span>
        </a>

        <a
          href={`tel:${phone}`}
          title={`Gọi ngay ${phoneFormatted}`}
          className="group relative flex h-13 w-13 flex-col items-center justify-center rounded-xl bg-[#239B38] text-white shadow-md shadow-emerald-950/20 transition hover:bg-[#0B5D2A]"
        >
          <Phone className="h-5 w-5 animate-pulse" />
          <span className="mt-0.5 text-[10px] font-bold">Hotline</span>
          <span className="pointer-events-none absolute right-full mr-2 whitespace-nowrap rounded-lg bg-[#0B5D2A] px-2.5 py-1.5 text-xs font-bold text-white opacity-0 shadow-md transition group-hover:opacity-100">
            {phoneFormatted}
          </span>
        </a>

        <a
          href={`mailto:${email}`}
          title={`Gửi email tới ${email}`}
          className="group relative flex h-13 w-13 flex-col items-center justify-center rounded-xl bg-[#15803D] text-white shadow-md shadow-emerald-950/20 transition hover:bg-[#0B5D2A]"
        >
          <Mail className="h-5 w-5" />
          <span className="mt-0.5 text-[10px] font-bold">Email</span>
        </a>

        <button
          type="button"
          onClick={onOpenModal}
          title="Đăng ký tư vấn nhanh"
          className="group relative flex h-13 w-13 flex-col items-center justify-center rounded-xl bg-[#0B5D2A] text-white shadow-md shadow-emerald-950/20 transition hover:bg-[#4CB71B]"
        >
          <ClipboardEdit className="h-5 w-5" />
          <span className="mt-0.5 text-[10px] font-bold">Tư vấn</span>
        </button>

        {showTop && (
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Lên đầu trang"
            className="mt-1 flex h-11 w-13 items-center justify-center rounded-xl border border-[#CBE8D2] bg-white text-[#0B5D2A] shadow-md transition hover:bg-[#F2FAF4]"
          >
            <ArrowUp className="h-4 w-4" />
          </button>
        )}
      </aside>

      {/* Mobile: Fixed Bottom 5-Column Action Bar (Facebook, Zalo, Hotline, Email, Tư vấn) */}
      <nav
        aria-label="Thanh liên hệ nhanh trên di động"
        className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-5 border-t border-emerald-700/20 bg-white shadow-[0_-4px_14px_rgba(0,0,0,0.08)] md:hidden"
      >
        <a
          href={facebookUrl}
          target="_blank"
          rel="noreferrer"
          className="flex flex-col items-center justify-center gap-1 py-2.5 text-[#1877F2] active:bg-blue-50"
        >
          <Facebook className="h-5 w-5" />
          <span className="text-[10px] font-bold">Facebook</span>
        </a>

        <a
          href={`https://zalo.me/${phone}`}
          target="_blank"
          rel="noreferrer"
          className="flex flex-col items-center justify-center gap-1 border-l border-[#E6F3EA] py-2.5 text-[#0B5D2A] active:bg-[#F2FAF4]"
        >
          <MessageCircle className="h-5 w-5 text-[#4CB71B]" />
          <span className="text-[10px] font-bold">Zalo</span>
        </a>

        <a
          href={`tel:${phone}`}
          className="flex flex-col items-center justify-center gap-1 border-l border-[#E6F3EA] py-2.5 text-[#0B5D2A] active:bg-[#F2FAF4]"
        >
          <Phone className="h-5 w-5 text-[#239B38]" />
          <span className="text-[10px] font-bold">Gọi ngay</span>
        </a>

        <a
          href={`mailto:${email}`}
          className="flex flex-col items-center justify-center gap-1 border-l border-[#E6F3EA] py-2.5 text-[#0B5D2A] active:bg-[#F2FAF4]"
        >
          <Mail className="h-5 w-5 text-[#15803D]" />
          <span className="text-[10px] font-bold">Email</span>
        </a>

        <button
          type="button"
          onClick={onOpenModal}
          className="flex flex-col items-center justify-center gap-1 bg-gradient-to-r from-[#0B5D2A] to-[#239B38] py-2.5 text-white"
        >
          <ClipboardEdit className="h-5 w-5" />
          <span className="text-[10px] font-bold">Tư vấn</span>
        </button>
      </nav>
    </>
  );
}
