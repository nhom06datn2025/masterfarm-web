import { Link } from 'react-router-dom';
import { Phone, Mail, Globe, ArrowUp, MapPin, MessageCircle, Facebook } from 'lucide-react';

export default function Footer({ info }) {
  return (
    <footer className="bg-[#232B26] pb-16 text-gray-200 md:pb-0">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <div className="inline-block rounded-2xl bg-white px-4 py-2.5 shadow-sm">
              <img
                src="/images/logo-horizontal.jpg"
                alt="MASTERFARM"
                className="h-11 w-auto object-contain"
              />
            </div>
            <p className="mt-4 text-xs font-extrabold tracking-widest text-[#68bd46]">
              SMART EQUIPMENT FOR MODERN LIVESTOCK
            </p>
            <p className="mt-2.5 text-sm leading-relaxed text-gray-300">
              {info.legalName} — Đơn vị nghiên cứu, thiết kế và sản xuất thiết bị chăn nuôi thông minh, an toàn sinh học, công nghệ thủy phân và tự động hóa IoT.
            </p>
            <p className="mt-3 text-xs font-semibold text-gray-400">
              Mã số doanh nghiệp: <span className="text-white">{info.taxCode}</span>
            </p>
          </div>

          {/* Quick Links Column */}
          <div className="lg:col-span-3">
            <h4 className="inline-block border-b-2 border-[#4CB71B] pb-1.5 text-sm font-extrabold uppercase tracking-wider text-white">
              VỀ MASTERFARM
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-gray-300">
              <li><Link to="/" className="transition hover:text-[#68bd46]">Trang chủ</Link></li>
              <li><Link to="/ve-chung-toi" className="transition hover:text-[#68bd46]">Về chúng tôi</Link></li>
              <li><Link to="/giai-phap" className="transition hover:text-[#68bd46]">Giải pháp & Thiết bị</Link></li>
              <li><Link to="/du-an" className="transition hover:text-[#68bd46]">Dự án tiêu biểu</Link></li>
              <li><Link to="/tin-tuc" className="transition hover:text-[#68bd46]">Tin tức chăn nuôi</Link></li>
              <li><Link to="/lien-he" className="transition hover:text-[#68bd46]">Liên hệ</Link></li>
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-5">
            <h4 className="inline-block border-b-2 border-[#4CB71B] pb-1.5 text-sm font-extrabold uppercase tracking-wider text-white">
              Thông tin liên hệ
            </h4>
            <div className="mt-4 space-y-3 text-sm text-gray-300">
              <a
                href={`tel:${info.phone}`}
                className="flex items-center gap-2.5 transition hover:text-[#68bd46]"
              >
                <Phone className="h-4 w-4 shrink-0 text-[#68bd46]" />
                <span>
                  <strong className="text-white">{info.phoneFormatted}</strong> ({info.contactPerson})
                </span>
              </a>
              <a
                href={`https://zalo.me/${info.phone}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2.5 transition hover:text-[#68bd46]"
              >
                <MessageCircle className="h-4 w-4 shrink-0 text-[#68bd46]" />
                <span>Zalo tư vấn: {info.phoneFormatted}</span>
              </a>
              {info.facebookUrl && (
                <a
                  href={info.facebookUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2.5 transition hover:text-[#68bd46]"
                >
                  <Facebook className="h-4 w-4 shrink-0 text-[#68bd46]" />
                  <span>Fanpage Facebook MASTERFARM</span>
                </a>
              )}
              <a
                href={`mailto:${info.email}`}
                className="flex items-center gap-2.5 transition hover:text-[#68bd46]"
              >
                <Mail className="h-4 w-4 shrink-0 text-[#68bd46]" />
                <span>{info.email}</span>
              </a>
              <div className="flex items-center gap-2.5">
                <Globe className="h-4 w-4 shrink-0 text-[#68bd46]" />
                <span>{info.website}</span>
              </div>
              <div className="flex items-start gap-2.5 pt-1 text-xs leading-relaxed text-gray-400">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#68bd46]" />
                <span>{info.address}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Hachi-style Brand Green Bottom Copyright Strip */}
      <div className="bg-gradient-to-r from-[#0B5D2A] via-[#2E9E33] to-[#4CB71B] text-white">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-3.5 text-xs font-semibold sm:flex-row sm:px-6 lg:px-8">
          <p>
            Copyright © {new Date().getFullYear()} · {info.legalName}
          </p>
          <a
            href="#top"
            className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3.5 py-1 text-white transition hover:bg-white/25"
          >
            <span>Lên đầu trang</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
