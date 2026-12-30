import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Loader from './components/Loader';
import Header from './components/Header';
import Footer from './components/Footer';
import CustomChrome from './components/CustomChrome';
import Home from './pages/Home';
import Services from './pages/Services';
import Blogs from './pages/Blogs';
import Faq from './pages/Faq';
import Contact from './pages/Contact';
import CourseDetail from './pages/CourseDetail';
import Login from './pages/Login';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

function LayoutShell() {
  const { pathname } = useLocation();
  const hideChrome =
    pathname === '/contact' || pathname === '/login' || pathname === '/signup';

  return (
    <div className="route-wrapper">
      <Loader />
      <CustomChrome />
      {!hideChrome && <Header />}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/index.html" element={<Navigate to="/" replace />} />
        <Route path="/services" element={<Services />} />
        <Route path="/blogs" element={<Blogs />} />
        <Route path="/blog" element={<Navigate to="/blogs" replace />} />
        <Route path="/faq" element={<Faq />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login initialMode="login" />} />
        <Route path="/signup" element={<Login initialMode="signup" />} />
        <Route path="/courses/:slug" element={<CourseDetail />} />
        <Route path="/nav-nirman-professional-bim-course" element={<Navigate to="/courses/nav-nirman" replace />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      {!hideChrome && <Footer />}
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <LayoutShell />
    </BrowserRouter>
  );
}
