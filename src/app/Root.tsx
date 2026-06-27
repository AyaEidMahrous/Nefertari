import { Outlet, useLocation } from 'react-router';
import { useEffect } from 'react';
import { Toaster } from 'sonner';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { CartProvider } from './context/CartContext';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

export default function Root() {
  return (
    <CartProvider>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col" style={{ fontFamily: 'var(--font-body)' }}>
        <Header />
        <main className="flex-1">
          <Outlet />
        </main>
        <Footer />
      </div>
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            fontFamily: 'var(--font-body)',
            border: '1px solid var(--color-border)',
            borderRadius: '0.5rem',
            boxShadow: 'var(--shadow-md)',
          },
        }}
      />
    </CartProvider>
  );
}
