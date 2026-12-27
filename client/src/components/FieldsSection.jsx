import { Link } from 'react-router-dom';
import AutoCardCarousel from './AutoCardCarousel';

export default function FieldsSection({ fields = [] }) {
  return (
    <section className="bg-[#F4FBF6] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-2xl font-extrabold uppercase tracking-tight text-[#111111] sm:text-3xl">
            LĨNH VỰC HOẠT ĐỘNG
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#4A6353] sm:text-base">
            Tích hợp đồng bộ từ thiết bị chăn nuôi công nghiệp, kiểm soát an toàn sinh học, tự động hóa IoT, xử lý môi trường đến tư vấn chuyên môn thú y.
          </p>
        </div>

        <div className="mt-10">
          <AutoCardCarousel
            items={fields}
            intervalMs={4200}
            ariaLabel="Lĩnh vực hoạt động Masterfarm"
            renderItem={(field) => (
              <article className="group flex h-full flex-col overflow-hidden border border-[#E2EFE5] bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#68bd46] hover:shadow-lg">
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#F2FAF4]">
                  <img
                    src={field.image || '/images/bg-hero-farm-1.jpg'}
                    alt={field.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="flex flex-1 flex-col items-center p-6 text-center">
                  <h3 className="text-base font-extrabold uppercase leading-snug text-[#111111] group-hover:text-[#0B5D2A]">
                    {field.title}
                  </h3>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#4A6353]">
                    {field.description}
                  </p>
                  <Link
                    to={field.targetSlug ? `/giai-phap/${field.targetSlug}` : '/giai-phap'}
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
  );
}
