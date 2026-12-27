import NewsSection from '../components/NewsSection';

export default function NewsPage({ company }) {
  return (
    <div>
      {/* Page Banner */}
      <section className="relative overflow-hidden bg-[#124020] py-16 text-white sm:py-20">
        <img
          src="/images/bg-advantages-green.jpg"
          alt="Tin tức chăn nuôi Masterfarm"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-[#082E16]/70" />
        <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6">
          <h1 className="text-3xl font-extrabold uppercase tracking-wide sm:text-4xl">
            TIN TỨC & KIẾN THỨC CHĂN NUÔI
          </h1>
          <p className="mt-3 text-base text-emerald-100">
            Cập nhật xu hướng công nghệ thủy phân, an toàn sinh học và tự động hóa IoT cho trang trại hiện đại
          </p>
        </div>
      </section>

      <NewsSection news={company.news} facebookUrl={company.businessInfo.facebookUrl} />
    </div>
  );
}
