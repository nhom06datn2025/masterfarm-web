import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { PhoneCall, ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';

const slides = [
  {
    eyebrow: 'MASTERFARM VIỆT NAM',
    title: 'GIẢI PHÁP THIẾT BỊ THÔNG MINH CHO CHĂN NUÔI HIỆN ĐẠI',
    description:
      'Nghiên cứu, thiết kế và sản xuất thiết bị chăn nuôi công nghiệp, hệ thống an toàn sinh học và nền tảng IoT tự động hóa trang trại theo hướng xanh – sạch – bền vững.',
    bgImage: '/images/bg-hero-farm-1.jpg',
    productName: 'GIẢI PHÁP IoT & TỰ ĐỘNG HÓA',
  },
  {
    eyebrow: 'CÔNG NGHỆ XANH & TUẦN HOÀN',
    title: 'THIẾT BỊ THỦY PHÂN KIỀM XỬ LÝ XÁC ĐỘNG VẬT',
    description:
      'Ứng dụng công nghệ thủy phân kiềm Inox 304 giúp tiêu diệt mầm bệnh, kiểm soát triệt để mùi hôi, hạn chế ô nhiễm và chuyển hóa phụ phẩm thành nguồn hữu cơ thân thiện môi trường.',
    bgImage: '/images/bg-hero-greenery.jpg',
    productName: 'THIẾT BỊ THỦY PHÂN XỬ LÝ XÁC ĐỘNG VẬT',
  },
  {
    eyebrow: 'AN TOÀN SINH HỌC TRANG TRẠI',
    title: 'HỆ THỐNG TẮM SÁT TRÙNG TỰ ĐỘNG THÔNG MINH',
    description:
      'Tích hợp cảm biến tự động phun nước, xịt dầu gội, xả sạch theo chu trình chuẩn, có loa đếm ngược và bảng thống kê số lượt tắm giúp bảo vệ tối đa sức khỏe đàn vật nuôi.',
    bgImage: '/images/bg-contact-green.jpg',
    productName: 'HỆ THỐNG TẮM SÁT TRÙNG TỰ ĐỘNG',
  },
];

export default function HeroSection({ onOpenModal }) {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 6500);
    return () => clearInterval(timer);
  }, [paused]);

  const activeSlide = slides[current];
  const prevSlide = () => setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  const nextSlide = () => setCurrent((prev) => (prev + 1) % slides.length);

  return (
    <section
      id="top"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative min-h-[520px] w-full overflow-hidden bg-[#0D3B1D] sm:min-h-[580px] lg:min-h-[620px]"
    >
      {/* Full-Bleed Lush Green Farm Photo Background */}
      <img
        key={activeSlide.bgImage}
        src={activeSlide.bgImage}
        alt={activeSlide.title}
        className="absolute inset-0 h-full w-full object-cover object-center transition-all duration-700"
      />
      {/* Subtle scrim so white overlay & controls pop cleanly */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/35 via-black/15 to-transparent" />

      {/* Left/Right Slider Arrows (Desktop/Tablet only so mobile card stays unobstructed) */}
      <button
        type="button"
        onClick={prevSlide}
        aria-label="Slide trước"
        className="absolute left-3 top-1/2 z-20 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/60 bg-black/20 text-white backdrop-blur-xs transition hover:border-[#68bd46] hover:bg-[#68bd46] sm:left-6 sm:flex"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>

      <button
        type="button"
        onClick={nextSlide}
        aria-label="Slide tiếp theo"
        className="absolute right-3 top-1/2 z-20 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/60 bg-black/20 text-white backdrop-blur-xs transition hover:border-[#68bd46] hover:bg-[#68bd46] sm:right-6 sm:flex md:right-20"
      >
        <ChevronRight className="h-5 w-5" />
      </button>

      {/* Left-Aligned Translucent White Card Overlay (Matches Hachi Screenshot 1) */}
      <div className="relative z-10 mx-auto flex min-h-[520px] max-w-7xl items-center px-6 py-16 sm:min-h-[580px] sm:px-10 lg:min-h-[620px] lg:px-12">
        <div className="w-full max-w-[560px] bg-white/92 p-7 shadow-2xl backdrop-blur-xs sm:p-10">
          <p className="text-xs font-extrabold uppercase tracking-widest text-[#222222]">
            {activeSlide.eyebrow}
          </p>

          <h1 className="mt-3 text-2xl font-extrabold uppercase leading-snug tracking-tight text-[#111111] sm:text-3xl lg:text-[34px]">
            {activeSlide.title}
          </h1>

          <p className="mt-4 text-sm leading-relaxed text-[#2B2B2B] sm:text-[15px]">
            {activeSlide.description}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onOpenModal && onOpenModal(activeSlide.productName)}
              className="inline-flex items-center gap-2 rounded-sm bg-[#68bd46] px-6 py-3 text-xs font-extrabold uppercase tracking-wider text-white shadow-sm transition hover:bg-[#4ea32c] sm:text-sm"
            >
              <span>TƯ VẤN MIỄN PHÍ NGAY</span>
              <PhoneCall className="h-4 w-4" />
            </button>

            <Link
              to="/giai-phap"
              className="inline-flex items-center gap-1.5 rounded-sm border border-[#0B5D2A]/25 bg-white px-5 py-3 text-xs font-extrabold uppercase tracking-wider text-[#0B5D2A] transition hover:border-[#68bd46] hover:bg-[#F2FAF4] sm:text-sm"
            >
              <span>XEM GIẢI PHÁP</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Center Pagination Dots */}
      <div className="absolute bottom-5 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2.5">
        {slides.map((s, idx) => (
          <button
            key={s.title}
            type="button"
            onClick={() => setCurrent(idx)}
            aria-label={`Chuyển đến slide ${idx + 1}`}
            className={`h-2.5 rounded-full transition-all ${
              idx === current
                ? 'w-7 bg-white shadow-sm'
                : 'w-2.5 bg-white/55 hover:bg-white/85'
            }`}
          />
        ))}
      </div>
    </section>
  );
}
