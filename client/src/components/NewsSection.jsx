import { Calendar, ArrowRight } from 'lucide-react';

export default function NewsSection({ news = [], facebookUrl }) {
  if (!news.length) return null;

  return (
    <section id="tin-tuc" className="bg-[#F2FAF4] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#CBE8D2] bg-white px-4 py-1 text-xs font-extrabold tracking-wider text-[#0B5D2A]">
              <span>TIN TỨC & KIẾN THỨC</span>
            </div>
            <h2 className="mt-4 text-2xl font-extrabold uppercase tracking-tight text-[#0A2E17] sm:text-3xl lg:text-4xl">
              TIN TỨC CHĂN NUÔI & CÔNG NGHỆ
            </h2>
          </div>

          {facebookUrl && (
            <a
              href={facebookUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#68bd46]/50 bg-white px-5 py-2.5 text-xs font-extrabold uppercase tracking-wide text-[#0B5D2A] shadow-2xs transition hover:border-[#4CB71B] hover:bg-[#0B5D2A] hover:text-white"
            >
              <span>THEO DÕI TRÊN FACEBOOK</span>
              <ArrowRight className="h-4 w-4" />
            </a>
          )}
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {news.map((item) => (
            <article
              key={item.id}
              className="group flex flex-col overflow-hidden rounded-3xl border border-[#D6ECDC] bg-white shadow-xs transition duration-300 hover:-translate-y-1 hover:border-[#4CB71B] hover:shadow-lg"
            >
              <div className="relative flex aspect-[16/10] items-center justify-center overflow-hidden bg-[#F7FCF8] p-4">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="max-h-full w-full rounded-xl object-contain transition duration-500 group-hover:scale-105"
                />
                <span className="absolute right-4 top-4 inline-flex items-center gap-1 rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold text-[#0B5D2A] shadow-xs">
                  <Calendar className="h-3 w-3 text-[#4CB71B]" />
                  {item.date}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#4CB71B]">
                  {item.category}
                </p>
                <h3 className="mt-2 text-base font-extrabold uppercase leading-snug text-[#0A2E17] group-hover:text-[#0B5D2A]">
                  {item.title}
                </h3>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#4A6353]">
                  {item.excerpt}
                </p>
                <a
                  href={facebookUrl || '#lien-he'}
                  target={facebookUrl ? '_blank' : undefined}
                  rel={facebookUrl ? 'noreferrer' : undefined}
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-[#0B5D2A] transition hover:text-[#4CB71B]"
                >
                  <span>Xem thêm tại Fanpage</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
