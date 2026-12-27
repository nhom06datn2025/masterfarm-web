import { ShieldCheck, Leaf, Cpu, Handshake } from 'lucide-react';

const sustainabilityBadges = [
  {
    code: '01',
    label: 'AN TOÀN SINH HỌC',
    bg: 'bg-[#0B5D2A]',
    icon: ShieldCheck,
  },
  {
    code: '02',
    label: 'CHĂN NUÔI TUẦN HOÀN',
    bg: 'bg-[#3F7E44]',
    icon: Leaf,
  },
  {
    code: '03',
    label: 'TỰ ĐỘNG HÓA & IoT',
    bg: 'bg-[#56C02B]',
    icon: Cpu,
  },
  {
    code: '04',
    label: 'ĐỒNG HÀNH BỀN VỮNG',
    bg: 'bg-[#19486A]',
    icon: Handshake,
  },
];

export default function IntroAndVideoSection({ intro, video }) {
  return (
    <section id="gioi-thieu" className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Clean Hachi-style Company Intro + 4 Square Sustainability Badges */}
          <div className="lg:col-span-6">
            <h2 className="text-2xl font-extrabold uppercase leading-tight tracking-tight text-[#111111] sm:text-3xl lg:text-[34px]">
              CÔNG TY TNHH THIẾT BỊ CÔNG NGHIỆP MASTERFARM
            </h2>

            <div className="mt-5 space-y-4 text-[15px] leading-relaxed text-[#2B2B2B]">
              {intro.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            {/* 4 Square Colored Sustainability / Core Value Tiles (Matches Hachi Screenshot 2) */}
            <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {sustainabilityBadges.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.code}
                    className={`${item.bg} flex aspect-square flex-col justify-between p-3 text-white shadow-sm transition hover:-translate-y-0.5`}
                  >
                    <div className="flex items-start justify-between">
                      <span className="text-lg font-extrabold leading-none">{item.code}</span>
                      <span className="text-right text-[9px] font-bold leading-tight tracking-wide opacity-95">
                        {item.label}
                      </span>
                    </div>
                    <div className="flex items-center justify-center py-1">
                      <Icon className="h-9 w-9 opacity-95" strokeWidth={1.75} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: Direct Embedded YouTube Video (Matches Hachi Screenshot 2) */}
          <div id="video-gioi-thieu" className="scroll-mt-24 lg:col-span-6">
            <div className="overflow-hidden bg-black shadow-xl">
              <div className="relative aspect-video w-full">
                <iframe
                  className="h-full w-full"
                  src={video.embedUrl}
                  title={video.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
