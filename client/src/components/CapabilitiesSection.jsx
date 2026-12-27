import Reveal from './Reveal';

export default function CapabilitiesSection() {
  const advantageCards = [
    {
      text:
        'Nghiên cứu và phát triển thiết bị chăn nuôi công nghiệp trực tiếp theo nhu cầu thực tế tại trang trại, đảm bảo tính ổn định, an toàn và hiệu quả đầu tư.',
    },
    {
      text:
        'Thiết kế – chế tạo thiết bị Inox 304 chuẩn công nghiệp bền bỉ, dễ vận hành và thuận tiện bảo trì, tối ưu an toàn sinh học và kiểm soát dịch bệnh.',
    },
    {
      text:
        'Tích hợp nền tảng tự động hóa, cảm biến IoT và cảnh báo thời gian thực giúp giảm nhân công, kiểm soát rủi ro và nâng cao năng suất chăn nuôi.',
    },
    {
      text:
        'Đội ngũ kỹ thuật & chuyên môn thú y giàu kinh nghiệm đồng hành trọn vòng đời thiết bị: khảo sát, thử nghiệm, hướng dẫn vận hành và hỗ trợ kỹ thuật tận nơi.',
    },
  ];

  return (
    <section
      id="nang-luc"
      className="relative overflow-hidden py-16 sm:py-20 lg:py-24"
    >
      {/* Full-Width Lush Greenery Photo Background */}
      <img
        src="/images/bg-advantages-green.jpg"
        alt="Nền cây xanh và nông nghiệp bền vững Masterfarm"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />
      <div className="absolute inset-0 bg-[#0A2613]/55" />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <h2 className="text-center text-2xl font-extrabold uppercase tracking-wide text-white drop-shadow-sm sm:text-3xl">
            ƯU ĐIỂM VƯỢT TRỘI TỪ MASTERFARM
          </h2>
        </Reveal>

        {/* 2x2 Grid of Crisp White Cards with Staggered Reveal */}
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {advantageCards.map((card, idx) => (
            <Reveal key={idx} delay={idx * 160} className="h-full">
              <div className="h-full border border-[#68bd46] bg-white p-6 shadow-[0_4px_14px_rgba(0,0,0,0.22)] transition hover:-translate-y-0.5 sm:p-7">
                <p className="text-[15px] leading-relaxed text-[#222222]">{card.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
