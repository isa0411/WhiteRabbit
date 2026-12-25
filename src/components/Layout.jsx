import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import ToastHost from './ToastHost';

function ScrollManager() {
  const location = useLocation();
  useEffect(() => {
    if (location.state?.scrollToMenu || location.state?.category) return;
    if (location.hash) {
      const t = setTimeout(() => {
        const el = document.getElementById(location.hash.slice(1));
        if (el) el.scrollIntoView({ behavior: 'instant', block: 'start' });
      }, 120);
      return () => clearTimeout(t);
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [location.key, location.pathname, location.hash, location.state]);
  return null;
}

export default function Layout() {
  return (
    <div className="min-h-screen flex flex-col bg-ink-800 text-cream">
      <ScrollManager />
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <ToastHost />
    </div>
  );
}
