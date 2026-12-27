import IntroAndVideoSection from '../components/IntroAndVideoSection';
import CapabilitiesSection from '../components/CapabilitiesSection';
import VisionSection from '../components/VisionSection';
import CompanyInfoSection from '../components/CompanyInfoSection';

export default function AboutPage({ company }) {
  return (
    <div>
      {/* Page Banner */}
      <section className="relative overflow-hidden bg-[#124020] py-16 text-white sm:py-20">
        <img
          src="/images/bg-hero-farm-1.jpg"
          alt="Về chúng tôi Masterfarm"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-[#082E16]/70" />
        <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6">
          <h1 className="text-3xl font-extrabold uppercase tracking-wide sm:text-4xl">
            VỀ CHÚNG TÔI — MASTERFARM
          </h1>
          <p className="mt-3 text-base text-emerald-100">
            Smart Equipment for Modern Livestock • Thiết bị thông minh cho chăn nuôi hiện đại
          </p>
        </div>
      </section>

      <IntroAndVideoSection intro={company.introduction} video={company.video} />
      <CapabilitiesSection />
      <VisionSection data={company.visionMissionValues} />
      <CompanyInfoSection info={company.businessInfo} />
    </div>
  );
}
