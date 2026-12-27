import ProjectsSection from '../components/ProjectsSection';
import { ArrowRight } from 'lucide-react';

export default function ProjectsPage({ company, onOpenModal }) {
  return (
    <div>
      {/* Page Banner */}
      <section className="relative overflow-hidden bg-[#124020] py-16 text-white sm:py-20">
        <img
          src="/images/bg-contact-green.jpg"
          alt="Dự án Masterfarm"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-[#082E16]/70" />
        <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6">
          <h1 className="text-3xl font-extrabold uppercase tracking-wide sm:text-4xl">
            DỰ ÁN TRIỂN KHAI TIÊU BIỂU
          </h1>
          <p className="mt-3 text-base text-emerald-100">
            Đồng hành cùng các trang trại chăn nuôi công nghiệp và cơ sở thú y hiện đại trên toàn quốc
          </p>
        </div>
      </section>

      <ProjectsSection projects={company.projects} onOpenModal={onOpenModal} />

      <section className="bg-[#0B5D2A] py-12 text-white">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 text-center sm:px-6 md:flex-row md:text-left lg:px-8">
          <div>
            <h2 className="text-2xl font-extrabold uppercase">
              BẠN ĐANG LÊN KẾ HOẠCH XÂY DỰNG HOẶC NÂNG CẤP TRANG TRẠI?
            </h2>
            <p className="mt-1.5 text-sm text-emerald-100">
              Liên hệ đội ngũ kỹ sư Masterfarm để được khảo sát và tư vấn cấu hình thiết bị tối ưu nhất.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onOpenModal && onOpenModal()}
            className="inline-flex shrink-0 items-center gap-2 rounded-sm bg-[#68bd46] px-6 py-3 text-xs font-extrabold uppercase tracking-wider text-white shadow-md transition hover:bg-[#4ea32c]"
          >
            <span>ĐĂNG KÝ TƯ VẤN NGAY</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </section>
    </div>
  );
}
