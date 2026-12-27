import { MapPin, ArrowRight } from 'lucide-react';

export default function ProjectsSection({ projects = [], onOpenModal }) {
  if (!projects.length) return null;

  return (
    <section id="du-an" className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-[#E7F6EC] px-4 py-1 text-xs font-extrabold tracking-wider text-[#0B5D2A]">
              <span>DỰ ÁN TRIỂN KHAI</span>
            </div>
            <h2 className="mt-4 text-2xl font-extrabold uppercase tracking-tight text-[#0A2E17] sm:text-3xl lg:text-4xl">
              DỰ ÁN & MÔ HÌNH TIÊU BIỂU
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#4A6353]">
            Triển khai thực tế các hệ thống thiết bị xử lý thủy phân, an toàn sinh học và tự động hóa IoT tại các trang trại chăn nuôi hiện đại.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {projects.map((project) => (
            <article
              key={project.id}
              className="group flex flex-col overflow-hidden rounded-3xl border border-[#68bd46]/45 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#4CB71B] hover:shadow-xl hover:shadow-emerald-950/10"
            >
              <div className="relative flex aspect-[16/10] items-center justify-center overflow-hidden bg-[#F4FBF6] p-4">
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  className="max-h-full w-full rounded-xl object-contain transition duration-500 group-hover:scale-105"
                />
                <span className="absolute left-4 top-4 inline-flex items-center gap-1 rounded-full bg-[#0B5D2A] px-3 py-1 text-[11px] font-bold text-white shadow-xs">
                  <MapPin className="h-3 w-3 text-[#7EE85B]" />
                  {project.location}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#4CB71B]">
                  {project.category}
                </p>
                <h3 className="mt-2 text-base font-extrabold uppercase leading-snug text-[#0A2E17] group-hover:text-[#0B5D2A]">
                  {project.title}
                </h3>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#4A6353]">
                  {project.summary}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-[#F2FAF4] px-2.5 py-1 text-[11px] font-semibold text-[#1F4A2E]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => onOpenModal && onOpenModal(project.title)}
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-[#0B5D2A] transition hover:text-[#4CB71B]"
                >
                  <span>Nhận tư vấn mô hình tương tự</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
