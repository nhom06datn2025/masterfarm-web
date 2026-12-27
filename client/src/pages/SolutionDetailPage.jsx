import { useParams, Link } from 'react-router-dom';
import { CheckCircle2, PhoneCall, MessageSquareText, ArrowLeft } from 'lucide-react';

export default function SolutionDetailPage({ company, onOpenModal }) {
  const { slug } = useParams();
  const product =
    company.products.find((p) => p.slug === slug) || company.products[0];

  const relatedProducts = company.products.filter((p) => p.slug !== product.slug);

  return (
    <div className="bg-white">
      {/* Top Green Photo Header Banner with Breadcrumb (Exact match to Screenshot 2) */}
      <section className="relative overflow-hidden bg-[#124020] py-12 text-white sm:py-16">
        <img
          src="/images/bg-hero-farm-1.jpg"
          alt={product.name}
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-[#092914]/70" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 text-center sm:px-6">
          <h1 className="text-2xl font-extrabold uppercase tracking-wide sm:text-3xl">
            {product.name}
          </h1>
          <nav
            aria-label="Breadcrumb"
            className="mt-2.5 flex items-center justify-center gap-2 text-xs font-semibold text-emerald-100 sm:text-sm"
          >
            <Link to="/" className="hover:text-white hover:underline">
              Trang chủ
            </Link>
            <span>/</span>
            <Link to="/giai-phap" className="hover:text-white hover:underline">
              Giải pháp
            </Link>
            <span>/</span>
            <span className="text-[#8CE668]">{product.name}</span>
          </nav>
        </div>
      </section>

      {/* 2-Column Hachi Catalog Layout (Left Sidebar + Right Product Detail & Grid — Matches Screenshot 2) */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid items-start gap-8 lg:grid-cols-12">
          {/* Left Sidebar: DANH MỤC SẢN PHẨM */}
          <aside className="lg:col-span-3">
            <div className="overflow-hidden border border-[#E2EFE5] bg-white shadow-md">
              <div className="bg-[#68bd46] px-4 py-3 text-center text-xs font-extrabold uppercase tracking-wider text-white">
                DANH MỤC SẢN PHẨM
              </div>
              <ul className="divide-y divide-[#EEF5F0] px-4 py-2 text-sm">
                {company.products.map((item) => {
                  const isActive = item.slug === product.slug;
                  return (
                    <li key={item.slug} className="py-2.5">
                      <Link
                        to={`/giai-phap/${item.slug}`}
                        className={`block leading-snug transition ${
                          isActive
                            ? 'font-extrabold text-[#111111]'
                            : 'font-medium text-[#449f03] hover:text-[#0B5D2A]'
                        }`}
                      >
                        {item.name}
                      </Link>
                    </li>
                  );
                })}
                <li className="py-2.5">
                  <Link
                    to="/giai-phap"
                    className="block font-medium text-[#449f03] hover:text-[#0B5D2A]"
                  >
                    TẤT CẢ GIẢI PHÁP & LĨNH VỰC
                  </Link>
                </li>
                <li className="py-2.5">
                  <Link
                    to="/du-an"
                    className="block font-medium text-[#449f03] hover:text-[#0B5D2A]"
                  >
                    DỰ ÁN TRIỂN KHAI TIÊU BIỂU
                  </Link>
                </li>
              </ul>
            </div>

            {/* Sidebar Direct Hotline Card */}
            <div className="mt-6 border border-[#68bd46]/50 bg-[#F4FBF6] p-5 text-center shadow-xs">
              <p className="text-xs font-extrabold uppercase tracking-wider text-[#0B5D2A]">
                HỖ TRỢ KỸ THUẬT & BÁO GIÁ
              </p>
              <a
                href={`tel:${company.businessInfo.phone}`}
                className="mt-2 block text-xl font-extrabold text-[#4CB71B] hover:text-[#0B5D2A]"
              >
                {company.businessInfo.phoneFormatted}
              </a>
              <p className="mt-1 text-xs text-[#4A6353]">
                {company.businessInfo.contactPerson}
              </p>
              <button
                type="button"
                onClick={() => onOpenModal && onOpenModal(product.name)}
                className="mt-4 w-full rounded-sm bg-[#68bd46] px-4 py-2.5 text-xs font-extrabold uppercase text-white transition hover:bg-[#4ea32c]"
              >
                ĐĂNG KÝ TƯ VẤN NGAY
              </button>
            </div>
          </aside>

          {/* Right Main Content (Matches Hachi Category/Detail Right Column) */}
          <div className="lg:col-span-9">
            <div className="mb-4">
              <Link
                to="/giai-phap"
                className="inline-flex items-center gap-1.5 text-xs font-bold uppercase text-[#449f03] hover:text-[#0B5D2A]"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Quay lại danh sách giải pháp</span>
              </Link>
            </div>

            {/* Intro Paragraph + Structured Green Diamond Bullets (just like Screenshot 2) */}
            <p className="text-[15px] leading-relaxed text-[#2B2B2B]">
              <strong>{product.name}</strong> — {product.description}
            </p>

            <ul className="mt-5 space-y-2.5 text-sm text-[#2B2B2B]">
              <li className="flex items-start gap-2.5">
                <span className="mt-1.5 h-2 w-2 shrink-0 rotate-45 bg-[#68bd46]" />
                <span>
                  <strong>Đơn vị thực hiện:</strong> {company.businessInfo.legalName}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="mt-1.5 h-2 w-2 shrink-0 rotate-45 bg-[#68bd46]" />
                <span>
                  <strong>Danh mục giải pháp:</strong> {product.categoryLabel}
                </span>
              </li>
              {product.specs.map((spec, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="mt-1.5 h-2 w-2 shrink-0 rotate-45 bg-[#68bd46]" />
                  <span>
                    <strong>Thông số kỹ thuật {idx + 1}:</strong> {spec}
                  </span>
                </li>
              ))}
            </ul>

            {/* Product Hero Showcase Image + Action Buttons */}
            <div className="mt-8 grid items-center gap-6 border border-[#E2EFE5] bg-[#F7FCF8] p-5 sm:p-7 md:grid-cols-12">
              <div className="md:col-span-7">
                <div className="flex items-center justify-center bg-white p-4 shadow-xs">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="max-h-96 w-full object-contain"
                  />
                </div>
              </div>

              <div className="md:col-span-5">
                <h2 className="text-base font-extrabold uppercase text-[#0B5D2A]">
                  ỨNG DỤNG & LỢI ÍCH NỔI BẬT
                </h2>
                <ul className="mt-4 space-y-2.5 text-sm text-[#2B2B2B]">
                  {product.benefits.map((benefit, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#4CB71B]" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-col gap-2.5">
                  <button
                    type="button"
                    onClick={() => onOpenModal && onOpenModal(product.name)}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-[#68bd46] px-5 py-3 text-xs font-extrabold uppercase tracking-wider text-white shadow-sm transition hover:bg-[#4ea32c]"
                  >
                    <MessageSquareText className="h-4 w-4" />
                    <span>YÊU CẦU BÁO GIÁ SẢN PHẨM NÀY</span>
                  </button>
                  <a
                    href={`tel:${company.businessInfo.phone}`}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-sm border border-[#68bd46] bg-white px-5 py-2.5 text-xs font-extrabold uppercase text-[#0B5D2A] transition hover:bg-[#F2FAF4]"
                  >
                    <PhoneCall className="h-4 w-4 text-[#4CB71B]" />
                    <span>GỌI NGAY: {company.businessInfo.phoneFormatted}</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Related Products Grid (Matches the 3-column product card grid in Screenshot 2) */}
            <div className="mt-12">
              <h2 className="border-b-2 border-[#68bd46] pb-2 text-lg font-extrabold uppercase text-[#111111]">
                CÁC GIẢI PHÁP & THIẾT BỊ KHÁC CỦA MASTERFARM
              </h2>

              <div className="mt-6 grid gap-5 sm:grid-cols-2 md:grid-cols-3">
                {relatedProducts.map((item) => (
                  <Link
                    key={item.slug}
                    to={`/giai-phap/${item.slug}`}
                    className="group flex flex-col overflow-hidden border border-[#E5EAE7] bg-white shadow-xs transition hover:-translate-y-1 hover:border-[#68bd46] hover:shadow-md"
                  >
                    <div className="flex aspect-[4/3] items-center justify-center overflow-hidden bg-[#F5FBF6] p-3">
                      <img
                        src={item.image}
                        alt={item.name}
                        loading="lazy"
                        className="max-h-full w-full object-contain transition duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="bg-[#0B5D2A] px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-emerald-100">
                      {item.categoryLabel}
                    </div>
                    <div className="p-4 text-center">
                      <h3 className="text-xs font-extrabold uppercase leading-snug text-[#449f03] group-hover:text-[#0B5D2A]">
                        {item.name}
                      </h3>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
