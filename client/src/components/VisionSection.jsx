import { Eye, Target, Sparkles } from 'lucide-react';
import Reveal from './Reveal';

export default function VisionSection({ data }) {
  if (!data) return null;

  return (
    <section id="tam-nhin" className="bg-[#F4FBF6] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-2xl font-extrabold uppercase tracking-tight text-[#111111] sm:text-3xl">
              TẦM NHÌN – SỨ MỆNH – GIÁ TRỊ CỐT LÕI
            </h2>
            <p className="mt-2.5 text-sm text-[#4A6353] sm:text-base">
              Định hướng phát triển bền vững cùng ngành chăn nuôi công nghệ cao Việt Nam
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {/* TẦM NHÌN */}
          <Reveal delay={0} className="h-full">
            <div className="flex h-full flex-col border border-[#68bd46]/45 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:border-[#68bd46] hover:shadow-lg">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#0B5D2A] text-white shadow-sm">
                <Eye className="h-6 w-6" />
              </div>
              <h3 className="mt-5 text-lg font-extrabold uppercase text-[#0B5D2A]">
                {data.vision.title}
              </h3>
              <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#385242]">
                {data.vision.description}
              </p>
            </div>
          </Reveal>

          {/* SỨ MỆNH */}
          <Reveal delay={180} className="h-full">
            <div className="flex h-full flex-col border border-[#68bd46]/45 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:border-[#68bd46] hover:shadow-lg">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#68bd46] text-white shadow-sm">
                <Target className="h-6 w-6" />
              </div>
              <h3 className="mt-5 text-lg font-extrabold uppercase text-[#0B5D2A]">
                {data.mission.title}
              </h3>
              <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#385242]">
                {data.mission.description}
              </p>
            </div>
          </Reveal>

          {/* GIÁ TRỊ CỐT LÕI */}
          <Reveal delay={360} className="h-full">
            <div className="flex h-full flex-col border border-[#68bd46]/45 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:border-[#68bd46] hover:shadow-lg">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#EBF7E6] text-[#0B5D2A]">
                <Sparkles className="h-6 w-6 text-[#4CB71B]" />
              </div>
              <h3 className="mt-5 text-lg font-extrabold uppercase text-[#0B5D2A]">
                {data.coreValues.title}
              </h3>
              <p className="mt-2 text-xs text-[#4A6353]">
                Nền tảng văn hóa kỹ thuật và cam kết đồng hành của Masterfarm:
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {data.coreValues.items.map((val) => (
                  <span
                    key={val}
                    className="inline-flex items-center gap-1.5 rounded-sm border border-[#CBE8D2] bg-[#F2FAF4] px-3 py-1.5 text-xs font-extrabold uppercase text-[#0B5D2A]"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#68bd46]" />
                    {val}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
