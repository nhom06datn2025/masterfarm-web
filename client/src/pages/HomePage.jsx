import { Link } from 'react-router-dom';
import HeroSection from '../components/HeroSection';
import IntroAndVideoSection from '../components/IntroAndVideoSection';
import CapabilitiesSection from '../components/CapabilitiesSection';
import VisionSection from '../components/VisionSection';
import FieldsSection from '../components/FieldsSection';
import ProjectsSection from '../components/ProjectsSection';
import NewsSection from '../components/NewsSection';
import ContactSection from '../components/ContactSection';
import AutoCardCarousel from '../components/AutoCardCarousel';

export default function HomePage({ company, onOpenModal }) {
  return (
    <div>
      {/* 1. Full-Bleed Eco-Farm Hero Slider */}
      <HeroSection onOpenModal={onOpenModal} />

      {/* 2. Clean White 2-Column Intro + 4 Square Badges + YouTube Video */}
      <IntroAndVideoSection intro={company.introduction} video={company.video} />

      {/* 3. Full-Width Lush Greenery Photo + 2x2 White Advantage Cards */}
      <CapabilitiesSection />

      {/* 3b. Separate Vision - Mission - Core Values Section with Staggered Reveal */}
      <VisionSection data={company.visionMissionValues} />

      {/* 4. Hachi-style Solutions 3-Card Auto-Scrolling Carousel */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
            <div>
              <h2 className="text-2xl font-extrabold uppercase tracking-tight text-[#111111] sm:text-3xl">
                GIẢI PHÁP & THIẾT BỊ CÔNG NGHỆ CAO
              </h2>
              <p className="mt-2 text-sm text-[#4A6353]">
                Thiết bị Inox 304 chuẩn công nghiệp, an toàn sinh học và tự động hóa IoT cho trang trại hiện đại.
              </p>
            </div>
            <Link
              to="/giai-phap"
              className="shrink-0 rounded-sm border border-[#68bd46] bg-white px-5 py-2.5 text-xs font-extrabold uppercase tracking-wider text-[#0B5D2A] transition hover:bg-[#68bd46] hover:text-white"
            >
              XEM TẤT CẢ GIẢI PHÁP
            </Link>
          </div>

          <div className="mt-9">
            <AutoCardCarousel
              items={company.products}
              intervalMs={3800}
              ariaLabel="Giải pháp và thiết bị công nghệ cao Masterfarm"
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

      {/* 5. Photo-rich Business Fields */}
      <FieldsSection fields={company.fields} />

      {/* 6. Featured Projects */}
      <ProjectsSection projects={company.projects} onOpenModal={onOpenModal} />

      {/* 7. News & Knowledge */}
      <NewsSection news={company.news} facebookUrl={company.businessInfo.facebookUrl} />

      {/* 8. Full-Width Lush Green Farm Contact Section */}
      <ContactSection
        partnership={company.partnership}
        info={company.businessInfo}
        products={company.products}
      />
    </div>
  );
}
