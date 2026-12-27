import { useState, useEffect } from 'react';
import {
  X,
  Phone,
  Mail,
  UserCheck,
  Send,
  CheckCircle2,
  AlertCircle,
  Loader2,
  ShieldCheck,
  Facebook,
} from 'lucide-react';

export default function ConsultationModal({
  isOpen,
  onClose,
  info,
  products = [],
  defaultProduct = '',
}) {
  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    organization: '',
    product: 'Tư vấn giải pháp tổng thể',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState(null);

  useEffect(() => {
    if (defaultProduct) {
      setForm((prev) => ({ ...prev, product: defaultProduct }));
    }
  }, [defaultProduct]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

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
        organization: '',
        product: 'Tư vấn giải pháp tổng thể',
        message: '',
      });
    } catch (err) {
      if (err.message === 'STATIC_FALLBACK' || err instanceof TypeError) {
        const subject = encodeURIComponent(
          `[MASTERFARM] Đăng ký tư vấn từ ${form.fullName} (${form.phone})`
        );
        const body = encodeURIComponent(
          `Họ và tên: ${form.fullName}\nSố điện thoại: ${form.phone}\nĐơn vị: ${form.organization}\nSản phẩm quan tâm: ${form.product}\nNhu cầu: ${form.message}`
        );
        window.location.href = `mailto:${info.email}?subject=${subject}&body=${body}`;
        setStatus({
          type: 'success',
          text: `Đã mở email gửi yêu cầu tới ${info.email}. Hoặc gọi ngay Hotline ${info.phoneFormatted}!`,
          refId: `MF-${Date.now()}`,
        });
      } else {
        setStatus({
          type: 'error',
          text: err.message || 'Có lỗi kết nối. Vui lòng gọi 0337 768 787.',
        });
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="consultation-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#062411]/65 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-[#CBE8D2] bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Đóng hộp thoại đăng ký tư vấn"
          className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-[#D6ECDC] bg-white text-[#0B5D2A] shadow-xs transition hover:bg-[#F2FAF4]"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="grid md:grid-cols-12">
          {/* Left Column: Brand & Direct Hotlines (Hachi 2-column modal pattern) */}
          <div className="flex flex-col justify-between bg-gradient-to-br from-[#084520] via-[#0B5D2A] to-[#1D8C39] p-6 text-white sm:p-8 md:col-span-5">
            <div>
              <div className="inline-block rounded-2xl bg-white px-3.5 py-2 shadow-sm">
                <img
                  src="/images/logo-horizontal.jpg"
                  alt="MASTERFARM"
                  className="h-9 w-auto object-contain"
                />
              </div>

              <h3 className="mt-6 text-2xl font-extrabold uppercase leading-snug">
                ĐĂNG KÝ TƯ VẤN GIẢI PHÁP TRANG TRẠI
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-emerald-100/90">
                Đội ngũ kỹ sư & chuyên gia chăn nuôi – thú y Masterfarm hỗ trợ khảo sát và đề xuất phương án tối ưu chi phí nhất.
              </p>

              <div className="mt-6 space-y-3">
                <a
                  href={`tel:${info.phone}`}
                  className="flex items-center gap-3 rounded-2xl border border-white/15 bg-white/10 p-3.5 transition hover:bg-white/20"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#4CB71B] text-white">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-200">
                      Hotline tư vấn & báo giá
                    </p>
                    <p className="text-base font-extrabold text-white">
                      {info.phoneFormatted}
                    </p>
                  </div>
                </a>

                <a
                  href={`mailto:${info.email}`}
                  className="flex items-center gap-3 rounded-2xl border border-white/15 bg-white/10 p-3.5 transition hover:bg-white/20"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/15 text-emerald-100">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-200">
                      Email tiếp nhận
                    </p>
                    <p className="truncate text-sm font-bold text-white">
                      {info.email}
                    </p>
                  </div>
                </a>

                {info.facebookUrl && (
                  <a
                    href={info.facebookUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-3 rounded-2xl border border-white/15 bg-white/10 p-3.5 transition hover:bg-white/20"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#1877F2] text-white">
                      <Facebook className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-200">
                        Fanpage Facebook
                      </p>
                      <p className="text-sm font-bold text-white">Nhắn tin qua Facebook</p>
                    </div>
                  </a>
                )}

                <div className="flex items-center gap-3 rounded-2xl border border-white/15 bg-white/10 p-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/15 text-emerald-100">
                    <UserCheck className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-200">
                      Phụ trách trực tiếp
                    </p>
                    <p className="text-sm font-bold text-white">{info.contactPerson}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 flex items-center gap-2 rounded-xl bg-black/15 px-3.5 py-2.5 text-xs text-emerald-100">
              <ShieldCheck className="h-4 w-4 shrink-0 text-[#7EE85B]" />
              <span>Cam kết phản hồi nhanh & bảo mật thông tin trang trại</span>
            </div>
          </div>

          {/* Right Column: Quick Consultation Form */}
          <div className="p-6 sm:p-8 md:col-span-7">
            <h4
              id="consultation-modal-title"
              className="text-xl font-extrabold uppercase text-[#0A2E17]"
            >
              ĐỂ LẠI THÔNG TIN NHẬN BÁO GIÁ
            </h4>
            <p className="mt-1 text-sm text-[#4A6353]">
              Điền nhanh các thông tin dưới đây, chúng tôi sẽ gọi lại tư vấn miễn phí.
            </p>

            {status && (
              <div
                className={`mt-4 flex items-start gap-2.5 rounded-2xl border p-3.5 text-sm ${
                  status.type === 'success'
                    ? 'border-emerald-200 bg-emerald-50 text-[#0B5D2A]'
                    : 'border-red-200 bg-red-50 text-red-700'
                }`}
              >
                {status.type === 'success' ? (
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#239B38]" />
                ) : (
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
                )}
                <div>
                  <p className="font-semibold">{status.text}</p>
                  {status.refId && (
                    <p className="mt-1 text-xs opacity-80">
                      Mã tiếp nhận: <strong>{status.refId}</strong>
                    </p>
                  )}
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-[#385242]">
                    Họ và tên <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="fullName"
                    required
                    value={form.fullName}
                    onChange={handleChange}
                    placeholder="Nhập họ và tên"
                    className="w-full rounded-xl border border-[#D6ECDC] bg-[#F7FCF8] px-3.5 py-2.5 text-sm text-[#0A2E17] focus:border-[#4CB71B] focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-[#385242]">
                    Số điện thoại <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="09xx xxx xxx"
                    className="w-full rounded-xl border border-[#D6ECDC] bg-[#F7FCF8] px-3.5 py-2.5 text-sm text-[#0A2E17] focus:border-[#4CB71B] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-[#385242]">
                  Sản phẩm / Giải pháp quan tâm
                </label>
                <select
                  name="product"
                  value={form.product}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-[#D6ECDC] bg-[#F7FCF8] px-3.5 py-2.5 text-sm text-[#0A2E17] focus:border-[#4CB71B] focus:bg-white focus:outline-none"
                >
                  <option value="Tư vấn giải pháp tổng thể">Tư vấn giải pháp tổng thể</option>
                  {products.map((p) => (
                    <option key={p.id} value={p.name}>
                      {p.id} / {p.name}
                    </option>
                  ))}
                  <option value="Tư vấn chuyên môn Thú y">Tư vấn chuyên môn Thú y</option>
                </select>
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-[#385242]">
                  Tên trang trại / Đơn vị
                </label>
                <input
                  type="text"
                  name="organization"
                  value={form.organization}
                  onChange={handleChange}
                  placeholder="Ví dụ: Trang trại chăn nuôi heo Quảng Ninh"
                  className="w-full rounded-xl border border-[#D6ECDC] bg-[#F7FCF8] px-3.5 py-2.5 text-sm text-[#0A2E17] focus:border-[#4CB71B] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-[#385242]">
                  Nhu cầu & Địa điểm triển khai
                </label>
                <textarea
                  name="message"
                  rows={3}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Quy mô chuồng trại, tỉnh/thành phố và thiết bị cần tư vấn..."
                  className="w-full rounded-xl border border-[#D6ECDC] bg-[#F7FCF8] px-3.5 py-2.5 text-sm text-[#0A2E17] focus:border-[#4CB71B] focus:bg-white focus:outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#0B5D2A] via-[#239B38] to-[#4CB71B] px-6 py-3 text-sm font-bold text-white shadow-md shadow-emerald-900/15 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Đang gửi yêu cầu...</span>
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    <span>Đăng ký tư vấn miễn phí</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
