import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import FieldsSection from '../components/FieldsSection';
import AutoCardCarousel from '../components/AutoCardCarousel';

export default function SolutionsPage({ company, onOpenModal }) {
  const applications = [
    {
      title: 'QUY MÔ TRANG TRẠI',
      items: [
        'Trang trại chăn nuôi heo, gia cầm quy mô vừa và lớn',
        'Khu chăn nuôi khép kín chuẩn an toàn sinh học cao',
        'Phòng khám, bệnh viện thú y và trung tâm thú cưng',
      ],
    },
    {
      title: 'HỆ THỐNG TRIỂN KHAI',
      items: [
        'Thiết bị thủy phân kiềm Inox 304 xử lý xác động vật',
        'Buồng tắm sát trùng tự động cảm biến & đếm lượt',
        'Hệ sinh thái cảm biến IoT, cân RFID & giám sát điện năng',
      ],
    },
    {
      title: 'MỤC TIÊU VẬN HÀNH',
      items: [
        'Kiểm soát triệt để mầm bệnh và ngăn lây nhiễm chéo',
        'Giảm sức lao động, tự động hóa vận hành 24/7',
        'Hướng tới mô hình chăn nuôi xanh, tuần hoàn, bền vững',
      ],
    },
  ];

  return (
    <div>
      {/* Full-Width Green Hero Banner (Matches Hachi /giai-phap/ Screenshot 1) */}
      <section className="relative overflow-hidden bg-[#1D5E2A] py-20 text-white sm:py-24">
        <img
          src="/images/bg-hero-greenery.jpg"
          alt="Chăn nuôi thông minh Masterfarm"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-[#0B3B1B]/70" />
        <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6">
          <h1 className="text-3xl font-extrabold uppercase tracking-wide sm:text-4xl lg:text-[42px]">
            CHĂN NUÔI THÔNG MINH MASTERFARM
          </h1>
          <p className="mt-3 text-base text-emerald-100 sm:text-lg">
            Tối ưu vận hành trang trại với thiết bị bền bỉ, an toàn sinh học và công nghệ IoT tiên tiến
          </p>
        </div>
      </section>

      {/* Main Solutions 3-Card Auto-Scrolling Carousel with "Tìm hiểu thêm" buttons */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-xl font-extrabold uppercase tracking-tight text-[#111111] sm:text-2xl lg:text-[26px]">
            GIẢI PHÁP CHĂN NUÔI CÔNG NGHỆ CAO
          </h2>

          <div className="mt-8">
            <AutoCardCarousel
              items={company.products}
              intervalMs={3800}
              ariaLabel="Giải pháp chăn nuôi công nghệ cao Masterfarm"
              renderItem={(product) => (
                <article className="group flex h-full flex-col overflow-hidden border border-[#E5EAE7] bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#68bd46] hover:shadow-lg">
                  <Link
                    to={`/giai-phap/${product.slug}`}
                    className="flex aspect-[4/3] w-full items-center justify-center overflow-hidden bg-[#F5FBF6] p-4"
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      loading="lazy"
                      className="max-h-full w-full object-contain transition duration-500 group-hover:scale-105"
                    />
                  </Link>

                  <div className="flex flex-1 flex-col items-center p-6 text-center">
                    <h3 className="text-base font-extrabold uppercase leading-snug text-[#111111] group-hover:text-[#0B5D2A]">
                      <Link to={`/giai-phap/${product.slug}`}>{product.name}</Link>
                    </h3>
                    <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#4A5550]">
                      {product.summary}
                    </p>
                    <Link
                      to={`/giai-phap/${product.slug}`}
                      className="mt-5 inline-block rounded-sm bg-[#68bd46] px-5 py-2 text-xs font-bold text-white shadow-xs transition hover:bg-[#4ea32c]"
                    >
                      Tìm hiểu thêm
                    </Link>
                  </div>
                </article>
              )}
            />
          </div>
        </div>
      </section>

      {/* Photo-rich Business Fields */}
      <FieldsSection fields={company.fields} />

      {/* Ứng dụng thực tế đa dạng (3 Shadowed White Cards like Hachi /giai-phap/) */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl font-extrabold uppercase tracking-tight text-[#111111] sm:text-2xl">
            ỨNG DỤNG THỰC TẾ ĐA DẠNG
          </h2>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {applications.map((app) => (
              <div
                key={app.title}
                className="border border-[#E5EAE7] bg-white p-6 shadow-md transition hover:border-[#68bd46]"
              >
                <h3 className="border-b-2 border-[#68bd46] pb-2 text-sm font-extrabold uppercase text-[#0B5D2A]">
                  {app.title}
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm text-[#385242]">
                  {app.items.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#68bd46]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA Band */}
      <section className="relative overflow-hidden py-16 text-white">
        <img
          src="/images/bg-contact-green.jpg"
          alt="Bắt đầu dự án chăn nuôi thông minh"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-[#082E16]/70" />
        <div className="relative z-10 mx-auto max-w-4xl px-4 text-center">
          <h2 className="text-2xl font-extrabold uppercase sm:text-3xl">
            BẮT ĐẦU DỰ ÁN TRANG TRẠI CỦA BẠN CÙNG MASTERFARM
          </h2>
          <p className="mt-3 text-sm text-emerald-100 sm:text-base">
            Nhận tư vấn kỹ thuật trực tiếp, bản vẽ bố trí thiết bị và báo giá chi tiết cho quy mô trang trại của bạn.
          </p>
          <button
            type="button"
            onClick={() => onOpenModal && onOpenModal()}
            className="mt-6 inline-flex items-center gap-2 rounded-sm bg-[#68bd46] px-7 py-3.5 text-sm font-extrabold uppercase tracking-wider text-white shadow-lg transition hover:bg-[#4ea32c]"
          >
            <span>ĐĂNG KÝ TƯ VẤN NGAY</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </section>
    </div>
  );
}
