import ContactSection from '../components/ContactSection';

export default function ContactPage({ company }) {
  return (
    <div>
      {/* Page Banner */}
      <section className="relative overflow-hidden bg-[#124020] py-14 text-white sm:py-16">
        <img
          src="/images/bg-hero-greenery.jpg"
          alt="Liên hệ Masterfarm"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-[#082E16]/70" />
        <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6">
          <h1 className="text-3xl font-extrabold uppercase tracking-wide sm:text-4xl">
            LIÊN HỆ & HỢP TÁC CÙNG MASTERFARM
          </h1>
          <p className="mt-2.5 text-base text-emerald-100">
            Hotline: {company.businessInfo.phoneFormatted} • {company.businessInfo.email}
          </p>
        </div>
      </section>

      <ContactSection
        partnership={company.partnership}
        info={company.businessInfo}
        products={company.products}
      />
    </div>
  );
}
