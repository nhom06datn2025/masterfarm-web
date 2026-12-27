import { useState, useEffect } from 'react';
import {
  Phone,
  Mail,
  MapPin,
  User,
  Send,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Facebook,
  ExternalLink,
  Building2,
  FileBadge2,
} from 'lucide-react';
import Reveal from './Reveal';

export default function ContactSection({
  partnership,
  info,
  products,
  preselectedProduct,
}) {
  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    email: '',
    organization: '',
    product: 'Tư vấn giải pháp tổng thể',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState(null);

  useEffect(() => {
    if (preselectedProduct) {
      setForm((prev) => ({ ...prev, product: preselectedProduct }));
    }
  }, [preselectedProduct]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus(null);
    setSubmitting(true);

    try {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const contentType = res.headers.get('content-type') || '';
      if (!res.ok || !contentType.includes('application/json')) {
        throw new Error('STATIC_FALLBACK');
      }
      const data = await res.json();

      setStatus({
        type: 'success',
        text: data.message,
        refId: data.inquiry?.id,
      });
      setForm({
        fullName: '',
        phone: '',
        email: '',
        organization: '',
        product: 'Tư vấn giải pháp tổng thể',
        message: '',
      });
    } catch (err) {
      if (err.message === 'STATIC_FALLBACK' || err instanceof TypeError) {
        const subject = encodeURIComponent(
          `[MASTERFARM] Yêu cầu tư vấn từ ${form.fullName} (${form.phone})`
        );
        const body = encodeURIComponent(
          `Họ và tên: ${form.fullName}\nSố điện thoại: ${form.phone}\nEmail: ${form.email}\nĐơn vị: ${form.organization}\nSản phẩm quan tâm: ${form.product}\nNhu cầu: ${form.message}`
        );
        window.location.href = `mailto:${info.email}?subject=${subject}&body=${body}`;
        setStatus({
          type: 'success',
          text: `Đã tạo nội dung yêu cầu gửi tới ${info.email}. Bạn cũng có thể gọi trực tiếp Hotline ${info.phoneFormatted} để được hỗ trợ ngay!`,
          refId: `MF-${Date.now()}`,
        });
      } else {
        setStatus({
          type: 'error',
          text: err.message || 'Có lỗi kết nối. Vui lòng liên hệ hotline 0337768787.',
        });
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="lien-he"
      className="relative flex min-h-[560px] items-center justify-center overflow-hidden px-4 py-14 sm:px-6 sm:py-20 lg:py-24"
    >
      {/* Full-Width Lush Green Farm Background */}
      <img
        src="/images/bg-contact-green.jpg"
        alt="Cảnh quan trang trại xanh bền vững Masterfarm"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />
      <div className="absolute inset-0 bg-[#072913]/40" />

      <div id="doanh-nghiep" className="relative z-10 mx-auto w-full max-w-3xl scroll-mt-24">
        <Reveal>
          <div className="overflow-hidden border border-[#68bd46]/60 bg-white/95 shadow-2xl backdrop-blur-xs">
            <div className="grid md:grid-cols-12">
              {/* Left Column: Compact Company Info */}
              <div className="border-b border-[#E2F2E6] bg-[#F7FCF8]/90 p-5 sm:p-6 md:col-span-5 md:border-b-0 md:border-r">
                <h2 className="text-base font-extrabold uppercase tracking-tight text-[#111111] sm:text-[17px]">
                  LIÊN HỆ VỚI MASTERFARM
                </h2>

                <p className="mt-2 text-xs leading-relaxed text-[#4A6353]">
                  {partnership.description}
                </p>

                <div className="mt-4 space-y-2 text-xs text-[#2B2B2B]">
                  <div className="flex items-start gap-2">
                    <Building2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#4CB71B]" />
                    <p className="font-extrabold text-[#0B5D2A]">{info.legalName}</p>
                  </div>

                  <div className="flex items-start gap-2">
                    <FileBadge2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#4CB71B]" />
                    <p>
                      MST: <strong>{info.taxCode}</strong>
                    </p>
                  </div>

                  <div className="flex items-start gap-2">
                    <User className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#4CB71B]" />
                    <p>
                      Đại diện: <strong>{info.contactPerson}</strong>
                    </p>
                  </div>

                  <div className="flex items-start gap-2">
                    <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#4CB71B]" />
                    <p className="leading-snug">{info.address}</p>
                  </div>

                  <div className="flex items-center gap-2">
                    <Phone className="h-3.5 w-3.5 shrink-0 text-[#4CB71B]" />
                    <a
                      href={`tel:${info.phone}`}
                      className="text-sm font-extrabold text-[#0B5D2A] hover:text-[#4CB71B]"
                    >
                      {info.phoneFormatted}
                    </a>
                  </div>

                  <div className="flex items-center gap-2">
                    <Mail className="h-3.5 w-3.5 shrink-0 text-[#4CB71B]" />
                    <a
                      href={`mailto:${info.email}`}
                      className="break-all font-semibold text-[#0B5D2A] hover:underline"
                    >
                      {info.email}
                    </a>
                  </div>
                </div>

                {info.facebookUrl && (
                  <a
                    href={info.facebookUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-4 flex items-center justify-between gap-2 rounded-lg border border-[#1877F2]/30 bg-white px-3 py-2.5 shadow-2xs transition hover:border-[#1877F2] hover:bg-blue-50/40"
                  >
                    <div className="flex items-center gap-2.5">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-[#1877F2] text-white">
                        <Facebook className="h-4 w-4" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[10px] font-bold uppercase text-[#5A7564]">
                          Fanpage Facebook
                        </p>
                        <p className="truncate text-xs font-extrabold text-[#1877F2]">
                          MASTERFARM Official
                        </p>
                      </div>
                    </div>
                    <ExternalLink className="h-3.5 w-3.5 shrink-0 text-[#1877F2]" />
                  </a>
                )}
              </div>

              {/* Right Column: Compact Consultation Form */}
              <div className="p-5 sm:p-6 md:col-span-7">
                <h3 className="text-base font-extrabold uppercase text-[#111111] sm:text-[17px]">
                  GỬI YÊU CẦU TƯ VẤN & BÁO GIÁ
                </h3>
                <p className="mt-1 text-xs text-[#4A6353]">
                  Điền thông tin bên dưới, kỹ sư Masterfarm sẽ liên hệ tư vấn sớm nhất.
                </p>

                {status && (
                  <div
                    className={`mt-3 flex items-start gap-2 rounded-lg border p-3 text-xs ${
                      status.type === 'success'
                        ? 'border-emerald-200 bg-emerald-50 text-[#0B5D2A]'
                        : 'border-red-200 bg-red-50 text-red-700'
                    }`}
                  >
                    {status.type === 'success' ? (
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#239B38]" />
                    ) : (
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
                    )}
                    <div>
                      <p className="font-semibold">{status.text}</p>
                      {status.refId && (
                        <p className="mt-0.5 opacity-80">
                          Mã tiếp nhận: <strong>{status.refId}</strong>
                        </p>
                      )}
                    </div>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="mt-4 space-y-3">
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div>
                      <label className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-[#385242]">
                        Họ và tên <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        name="fullName"
                        required
                        value={form.fullName}
                        onChange={handleChange}
                        placeholder="Nguyễn Văn A"
                        className="w-full rounded-sm border border-[#CBE8D2] bg-white px-3 py-2 text-xs text-[#111111] focus:border-[#68bd46] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-[#385242]">
                        Số điện thoại <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        required
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="09xx xxx xxx"
                        className="w-full rounded-sm border border-[#CBE8D2] bg-white px-3 py-2 text-xs text-[#111111] focus:border-[#68bd46] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <div>
                      <label className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-[#385242]">
                        Email
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="email@trangtrai.vn"
                        className="w-full rounded-sm border border-[#CBE8D2] bg-white px-3 py-2 text-xs text-[#111111] focus:border-[#68bd46] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-[#385242]">
                        Trang trại / Công ty
                      </label>
                      <input
                        type="text"
                        name="organization"
                        value={form.organization}
                        onChange={handleChange}
                        placeholder="Tên trang trại hoặc công ty"
                        className="w-full rounded-sm border border-[#CBE8D2] bg-white px-3 py-2 text-xs text-[#111111] focus:border-[#68bd46] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-[#385242]">
                      Sản phẩm / Giải pháp quan tâm
                    </label>
                    <select
                      name="product"
                      value={form.product}
                      onChange={handleChange}
                      className="w-full rounded-sm border border-[#CBE8D2] bg-white px-3 py-2 text-xs text-[#111111] focus:border-[#68bd46] focus:outline-none"
                    >
                      <option value="Tư vấn giải pháp tổng thể">Tư vấn giải pháp tổng thể</option>
                      {products.map((p) => (
                        <option key={p.id} value={p.name}>
                          {p.name}
                        </option>
                      ))}
                      <option value="Tư vấn chuyên môn Thú y">Tư vấn chuyên môn Thú y</option>
                    </select>
                  </div>

                  <div>
                    <label className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-[#385242]">
                      Nhu cầu chi tiết
                    </label>
                    <textarea
                      name="message"
                      rows={2}
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Mô tả quy mô trang trại hoặc thiết bị bạn đang quan tâm..."
                      className="w-full rounded-sm border border-[#CBE8D2] bg-white px-3 py-2 text-xs text-[#111111] focus:border-[#68bd46] focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-[#68bd46] px-5 py-2.5 text-xs font-extrabold uppercase tracking-wider text-white shadow-sm transition hover:bg-[#4ea32c] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <span>ĐANG GỬI...</span>
                      </>
                    ) : (
                      <>
                        <Send className="h-3.5 w-3.5" />
                        <span>GỬI ĐI</span>
                      </>
                    )}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
