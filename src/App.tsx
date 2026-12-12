import React, { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { QuoteProvider } from './context/QuoteContext';
import { ExperienceProvider } from './context/ExperienceContext';
import { ScrollProgressBar } from './components/ui/ScrollProgressBar';
import { ArchitecturalCursor } from './components/ui/ArchitecturalCursor';
import { Preloader } from './components/ui/Preloader';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { FloatingHud } from './components/ui/FloatingHud';
import { Studio3DModal } from './components/3d/Studio3DModal';
import { QuoteModal } from './components/ui/QuoteModal';
import { HomePage } from './pages/HomePage';
import { ProductsPage } from './pages/ProductsPage';
import { AboutPage } from './pages/AboutPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ContactPage } from './pages/ContactPage';

const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);
  return null;
};

export const App: React.FC = () => {
  return (
    <BrowserRouter>
      <ExperienceProvider>
        <QuoteProvider>
          <ScrollToTop />
          <ScrollProgressBar />
          <ArchitecturalCursor />
          <Preloader />
          <div className="min-h-screen flex flex-col bg-[#050a14] text-[#f8f9fc]">
            <Navbar />
            <main className="flex-1">
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/products" element={<ProductsPage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/projects" element={<ProjectsPage />} />
                <Route path="/contact" element={<ContactPage />} />

                {/* Legacy .html route compatibility */}
                <Route path="/index.html" element={<Navigate to="/" replace />} />
                <Route path="/products.html" element={<Navigate to="/products" replace />} />
                <Route path="/about.html" element={<Navigate to="/about" replace />} />
                <Route path="/projects.html" element={<Navigate to="/projects" replace />} />
                <Route path="/contact.html" element={<Navigate to="/contact" replace />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </main>
            <Footer />
          </div>
          <FloatingHud />
          <Studio3DModal />
          <QuoteModal />
        </QuoteProvider>
      </ExperienceProvider>
    </BrowserRouter>
  );
};

export default App;
