import {
  Building2,
  Award,
  Briefcase,
  MapPin,
  FileBadge2,
  Phone,
  Mail,
  Globe,
  UserCheck,
} from 'lucide-react';

export default function CompanyInfoSection({ info }) {
  const rows = [
    { icon: Building2, label: 'Tên pháp lý', value: info.legalName, highlight: true },
    { icon: Award, label: 'Tên thương hiệu', value: info.brandName },
    { icon: Briefcase, label: 'Lĩnh vực', value: info.industry },
    { icon: MapPin, label: 'Địa chỉ trụ sở', value: info.address },
    { icon: FileBadge2, label: 'Mã số doanh nghiệp', value: info.taxCode },
    { icon: Phone, label: 'Điện thoại', value: info.phone, href: `tel:${info.phone}` },
    { icon: Mail, label: 'Email', value: info.email, href: `mailto:${info.email}` },
    { icon: Globe, label: 'Website', value: info.website, href: `https://${info.website.toLowerCase()}` },
    { icon: UserCheck, label: 'Người liên hệ', value: info.contactPerson },
  ];

  return (
    <section id="doanh-nghiep" className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-2xl font-extrabold uppercase tracking-tight text-[#111111] sm:text-3xl lg:text-4xl">
            HỒ SƠ PHÁP LÝ & THÔNG TIN DOANH NGHIỆP
          </h2>
          <p className="mt-2 text-sm font-medium uppercase tracking-widest text-[#4CB71B]">
            {info.subtitle}
          </p>
        </div>

        <div className="mt-12 overflow-hidden rounded-3xl border border-[#D6ECDC] bg-[#F7FCF8] shadow-sm">
          <div className="grid lg:grid-cols-12">
            {/* Brand Card */}
            <div className="flex flex-col items-center justify-center border-b border-[#D6ECDC] bg-white p-8 text-center lg:col-span-4 lg:border-b-0 lg:border-r">
              <img
                src="/images/logo-stacked.png"
                alt="Logo MASTERFARM"
                className="w-56 max-w-full object-contain"
              />
              <div className="mt-6 h-1 w-16 rounded-full bg-gradient-to-r from-[#0B5D2A] to-[#3DB81A]" />
              <p className="mt-4 text-xs font-bold uppercase tracking-wider text-[#0B5D2A]">
                {info.legalName}
              </p>
              <p className="mt-1 text-xs text-[#4A6353]">MST: {info.taxCode}</p>
            </div>

            {/* Info Rows */}
            <div className="grid divide-y divide-[#E2F2E6] sm:grid-cols-2 sm:divide-y-0 lg:col-span-8">
              {rows.map((row) => {
                const Icon = row.icon;
                return (
                  <div
                    key={row.label}
                    className={`flex items-start gap-3.5 border-b border-[#E2F2E6] p-5 sm:odd:border-r ${
                      row.highlight ? 'sm:col-span-2 bg-[#F2FAF4]/70' : ''
                    }`}
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E7F6EC] text-[#0B5D2A]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-bold uppercase tracking-wider text-[#5A7564]">
                        {row.label}
                      </p>
                      {row.href ? (
                        <a
                          href={row.href}
                          target={row.href.startsWith('http') ? '_blank' : undefined}
                          rel={row.href.startsWith('http') ? 'noreferrer' : undefined}
                          className="mt-1 block break-words text-sm font-bold text-[#0B5D2A] hover:text-[#3DB81A] hover:underline"
                        >
                          {row.value}
                        </a>
                      ) : (
                        <p className="mt-1 break-words text-sm font-bold text-[#0A2E17]">
                          {row.value}
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
