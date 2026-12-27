import { useState, useMemo } from 'react';
import {
  CheckCircle2,
  SlidersHorizontal,
  Search,
  Eye,
  MessageSquareText,
  X,
  Wrench,
  Sparkles,
} from 'lucide-react';

const categories = [
  { id: 'all', label: 'Tất cả giải pháp' },
  { id: 'moi-truong', label: 'Môi trường & Xử lý phụ phẩm' },
  { id: 'an-toan-sinh-hoc', label: 'An toàn sinh học' },
  { id: 'iot', label: 'IoT & Tự động hóa' },
];

export default function ProductsSection({ products, onRequestQuote }) {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProduct, setSelectedProduct] = useState(null);

  const filteredProducts = useMemo(() => {
    return products.filter((item) => {
      const matchCategory = activeCategory === 'all' || item.category === activeCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.categoryLabel.toLowerCase().includes(q);
      return matchCategory && matchQuery;
    });
  }, [products, activeCategory, searchQuery]);

  const handleQuote = (productName) => {
    setSelectedProduct(null);
    if (onRequestQuote) onRequestQuote(productName);
    const el = document.getElementById('lien-he');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="san-pham" className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header (Clean Hachi-style centered uppercase title, no PDF numbering) */}
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-2xl font-extrabold uppercase tracking-tight text-[#111111] sm:text-3xl lg:text-4xl">
            GIẢI PHÁP & THIẾT BỊ CÔNG NGHỆ CAO
          </h2>
          <p className="mt-3 text-base text-[#4A6353]">
            Thiết kế tối ưu cho điều kiện vận hành thực tế tại trang trại chăn nuôi và cơ sở thú y hiện đại.
          </p>
        </div>

        {/* Filter & Search Bar (Hachi-style clean controls) */}
        <div className="mt-10 flex flex-col items-stretch justify-between gap-4 rounded-2xl border border-[#D6ECDC] bg-white p-3.5 shadow-xs lg:flex-row lg:items-center">
          <div className="flex flex-wrap items-center gap-2">
            <span className="hidden items-center gap-1.5 px-2 text-xs font-bold text-[#4A6353] sm:inline-flex">
              <SlidersHorizontal className="h-3.5 w-3.5 text-[#3DB81A]" />
              Danh mục:
            </span>
            {categories.map((cat) => {
              const active = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={`rounded-full px-4 py-2 text-xs font-bold transition sm:text-sm ${
                    active
                      ? 'bg-[#0B5D2A] text-white shadow-sm'
                      : 'bg-[#F2FAF4] text-[#1F4A2E] hover:bg-[#E1F4E6]'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5B7765]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Tìm thiết bị, giải pháp..."
              className="w-full rounded-full border border-[#D6ECDC] bg-[#F7FCF8] py-2 pl-10 pr-4 text-sm text-[#0A2E17] placeholder:text-[#6E8B78] focus:border-[#3DB81A] focus:bg-white focus:outline-none"
            />
          </div>
        </div>

        {/* Product Showcase Cards */}
        <div className="mt-10 space-y-8">
          {filteredProducts.map((product, index) => {
            const isReversed = index % 2 === 1;
            return (
              <article
                key={product.id}
                className="overflow-hidden rounded-3xl border border-[#D6ECDC] bg-white shadow-sm transition duration-300 hover:border-[#3DB81A]/70 hover:shadow-xl hover:shadow-emerald-950/5"
              >
                <div
                  className={`grid items-center gap-0 lg:grid-cols-12 ${
                    isReversed ? 'lg:[&>*:first-child]:order-2' : ''
                  }`}
                >
                  {/* Image Panel */}
                  <div className="relative flex items-center justify-center bg-gradient-to-br from-[#F4FBF6] to-[#E9F7ED] p-6 sm:p-8 lg:col-span-5 lg:min-h-[380px]">
                    <span className="absolute left-5 top-5 rounded-full border border-[#CBE8D2] bg-white/95 px-3 py-1 text-[11px] font-bold text-[#15803D]">
                      {product.categoryLabel}
                    </span>
                    <img
                      src={product.image}
                      alt={product.name}
                      loading="lazy"
                      className="max-h-72 w-full rounded-2xl object-contain transition duration-500 hover:scale-[1.03] sm:max-h-80"
                    />
                  </div>

                  {/* Content Panel */}
                  <div className="p-6 sm:p-8 lg:col-span-7 lg:p-10">
                    <h3 className="text-xl font-extrabold leading-snug text-[#0A2E17] sm:text-2xl">
                      {product.name}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#3E5847] sm:text-[15px]">
                      {product.description}
                    </p>

                    {/* Specs & Benefits Preview */}
                    <div className="mt-6 grid gap-5 border-t border-[#E6F3EA] pt-5 sm:grid-cols-2">
                      <div>
                        <h4 className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#0B5D2A]">
                          <Wrench className="h-3.5 w-3.5 text-[#3DB81A]" />
                          Thông số kỹ thuật
                        </h4>
                        <ul className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-[#3E5847] sm:text-sm">
                          {product.specs.map((spec, i) => (
                            <li key={i} className="flex items-start gap-2">
                              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#3DB81A]" />
                              <span>{spec}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h4 className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#0B5D2A]">
                          <Sparkles className="h-3.5 w-3.5 text-[#3DB81A]" />
                          Ứng dụng & Lợi ích
                        </h4>
                        <ul className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-[#3E5847] sm:text-sm">
                          {product.benefits.slice(0, 3).map((benefit, i) => (
                            <li key={i} className="flex items-start gap-2">
                              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#239B38]" />
                              <span>{benefit}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="mt-7 flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() => handleQuote(product.name)}
                        className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#0B5D2A] to-[#239B38] px-5 py-2.5 text-sm font-bold text-white shadow-sm transition hover:brightness-110"
                      >
                        <MessageSquareText className="h-4 w-4" />
                        <span>Yêu cầu báo giá</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setSelectedProduct(product)}
                        className="inline-flex items-center gap-2 rounded-full border border-[#CBE8D2] bg-[#F2FAF4] px-5 py-2.5 text-sm font-bold text-[#0B5D2A] transition hover:border-[#3DB81A] hover:bg-emerald-50"
                      >
                        <Eye className="h-4 w-4" />
                        <span>Xem đầy đủ chi tiết</span>
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}

          {filteredProducts.length === 0 && (
            <div className="rounded-3xl border border-dashed border-[#CBE8D2] bg-white py-14 text-center">
              <p className="text-base font-semibold text-[#0B5D2A]">
                Không tìm thấy sản phẩm phù hợp với từ khóa "{searchQuery}".
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveCategory('all');
                  setSearchQuery('');
                }}
                className="mt-4 rounded-full bg-[#0B5D2A] px-5 py-2 text-sm font-bold text-white"
              >
                Xem tất cả sản phẩm
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Product Detail Modal */}
      {selectedProduct && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Chi tiết sản phẩm ${selectedProduct.name}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#062411]/60 p-4 backdrop-blur-xs"
          onClick={() => setSelectedProduct(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-[#CBE8D2] bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedProduct(null)}
              aria-label="Đóng cửa sổ chi tiết"
              className="sticky right-4 top-4 float-right z-10 mr-4 mt-4 flex h-10 w-10 items-center justify-center rounded-full border border-[#D6ECDC] bg-white text-[#0B5D2A] shadow-sm hover:bg-[#F2FAF4]"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="p-6 sm:p-8">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#E7F6EC] px-3 py-1 text-xs font-bold text-[#0B5D2A]">
                <span>Sản phẩm {selectedProduct.id}</span>
                <span>•</span>
                <span>{selectedProduct.categoryLabel}</span>
              </div>

              <h3 className="mt-3 text-2xl font-extrabold text-[#0A2E17]">
                {selectedProduct.name}
              </h3>

              <div className="mt-5 overflow-hidden rounded-2xl border border-[#E2F2E6] bg-[#F4FBF6] p-4">
                <img
                  src={selectedProduct.image}
                  alt={selectedProduct.name}
                  className="mx-auto max-h-96 w-auto rounded-xl object-contain"
                />
              </div>

              <p className="mt-6 text-sm leading-relaxed text-[#385242] sm:text-[15px]">
                {selectedProduct.description}
              </p>

              <div className="mt-6 grid gap-6 md:grid-cols-2">
                <div className="rounded-2xl border border-[#E2F2E6] bg-[#F7FCF8] p-5">
                  <h4 className="text-sm font-extrabold uppercase tracking-wider text-[#0B5D2A]">
                    Thông số kỹ thuật
                  </h4>
                  <ul className="mt-3 space-y-2 text-sm text-[#385242]">
                    {selectedProduct.specs.map((s, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#3DB81A]" />
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl border border-[#E2F2E6] bg-[#F7FCF8] p-5">
                  <h4 className="text-sm font-extrabold uppercase tracking-wider text-[#0B5D2A]">
                    Ứng dụng & Lợi ích
                  </h4>
                  <ul className="mt-3 space-y-2 text-sm text-[#385242]">
                    {selectedProduct.benefits.map((b, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#239B38]" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap justify-end gap-3 border-t border-[#E6F3EA] pt-5">
                <button
                  type="button"
                  onClick={() => setSelectedProduct(null)}
                  className="rounded-full border border-[#D6ECDC] px-5 py-2.5 text-sm font-bold text-[#385242] hover:bg-[#F2FAF4]"
                >
                  Đóng
                </button>
                <button
                  type="button"
                  onClick={() => handleQuote(selectedProduct.name)}
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#0B5D2A] to-[#239B38] px-6 py-2.5 text-sm font-bold text-white shadow-sm hover:brightness-110"
                >
                  <MessageSquareText className="h-4 w-4" />
                  <span>Yêu cầu báo giá sản phẩm này</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
