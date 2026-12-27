import { useEffect, useState } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { Loader2 } from 'lucide-react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ConsultationModal from './components/ConsultationModal';
import FloatingContactBar from './components/FloatingContactBar';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import SolutionsPage from './pages/SolutionsPage';
import SolutionDetailPage from './pages/SolutionDetailPage';
import ProjectsPage from './pages/ProjectsPage';
import NewsPage from './pages/NewsPage';
import ContactPage from './pages/ContactPage';
import { companyData as fallbackCompanyData } from './data/masterfarmData';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

export default function App() {
  const [company, setCompany] = useState(null);
  const [error, setError] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalProduct, setModalProduct] = useState('');

  useEffect(() => {
    let active = true;
    fetch('/api/company')
      .then((res) => {
        if (!res.ok) throw new Error('Static mode');
        return res.json();
      })
      .then((data) => {
        if (active) setCompany(data);
      })
      .catch(() => {
        // Seamless fallback for static hosting (Cloudflare Pages, etc.)
        if (active) setCompany(fallbackCompanyData);
      });

    return () => {
      active = false;
    };
  }, []);

  const handleOpenModal = (productName = '') => {
    setModalProduct(productName);
    setModalOpen(true);
  };

  if (error) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#F2FAF4] p-6 text-center">
        <img src="/images/logo-stacked.png" alt="MASTERFARM" className="h-24 w-auto" />
        <h1 className="mt-4 text-xl font-bold uppercase text-[#0B5D2A]">
          KHÔNG THỂ KẾT NỐI MÁY CHỦ
        </h1>
        <p className="mt-2 max-w-md text-sm text-[#4A6353]">{error}</p>
        <button
          type="button"
          onClick={() => window.location.reload()}
          className="mt-5 rounded-full bg-[#0B5D2A] px-5 py-2.5 text-sm font-bold text-white"
        >
          Thử lại
        </button>
      </div>
    );
  }

  if (!company) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#F2FAF4]">
        <Loader2 className="h-10 w-10 animate-spin text-[#0B5D2A]" />
        <p className="mt-3 text-sm font-semibold text-[#0B5D2A]">
          Đang tải trang web MASTERFARM...
        </p>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#111111]">
      <ScrollToTop />

      <Navbar
        phone={company.businessInfo.phone}
        phoneFormatted={company.businessInfo.phoneFormatted}
        facebookUrl={company.businessInfo.facebookUrl}
        products={company.products}
        onOpenModal={() => handleOpenModal('')}
      />

      <main className="flex-1">
        <Routes>
          <Route
            path="/"
            element={<HomePage company={company} onOpenModal={handleOpenModal} />}
          />
          <Route path="/ve-chung-toi" element={<AboutPage company={company} />} />
          <Route
            path="/giai-phap"
            element={<SolutionsPage company={company} onOpenModal={handleOpenModal} />}
          />
          <Route
            path="/giai-phap/:slug"
            element={<SolutionDetailPage company={company} onOpenModal={handleOpenModal} />}
          />
          <Route
            path="/du-an"
            element={<ProjectsPage company={company} onOpenModal={handleOpenModal} />}
          />
          <Route path="/tin-tuc" element={<NewsPage company={company} />} />
          <Route path="/lien-he" element={<ContactPage company={company} />} />
          <Route
            path="*"
            element={<HomePage company={company} onOpenModal={handleOpenModal} />}
          />
        </Routes>
      </main>

      <Footer info={company.businessInfo} />

      {/* Right-Edge Floating Contact Stack & Mobile Bottom Bar */}
      <FloatingContactBar
        phone={company.businessInfo.phone}
        phoneFormatted={company.businessInfo.phoneFormatted}
        email={company.businessInfo.email}
        facebookUrl={company.businessInfo.facebookUrl}
        onOpenModal={() => handleOpenModal('')}
      />

      {/* 2-Column Consultation Popup Modal */}
      <ConsultationModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        info={company.businessInfo}
        products={company.products}
        defaultProduct={modalProduct}
      />
    </div>
  );
}
