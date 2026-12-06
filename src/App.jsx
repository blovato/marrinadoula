import { HashRouter, Route, Routes, useLocation } from 'react-router-dom';
import Footer from './components/Footer';
import Header from './components/Header';
import ScrollManager from './components/ScrollManager';
import ConnectPage from './pages/ConnectPage';
import HomePage from './pages/HomePage';
import OfferingsPage from './pages/OfferingsPage';
import TestimonialsPage from './pages/TestimonialsPage';

function Layout() {
  const { pathname } = useLocation();
  const footerHasBorderTop = pathname === '/offerings' || pathname === '/testimonials';

  return (
    <div className="min-h-screen flex flex-col">
      <ScrollManager />
      <Header />
      <main className="flex-1 flex flex-col">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/offerings" element={<OfferingsPage />} />
          <Route path="/testimonials" element={<TestimonialsPage />} />
          <Route path="/connect" element={<ConnectPage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </main>
      <Footer hasBorderTop={footerHasBorderTop} />
    </div>
  );
}

export default function App() {
  return (
    <HashRouter>
      <Layout />
    </HashRouter>
  );
}
