import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { ErrorBoundary } from '@/components/shared/ErrorBoundary';
import { ScrollProgressBar } from '@/components/animations/ScrollProgressBar';
import { useSmoothScroll } from '@/hooks/useSmoothScroll';

/**
 * Root application layout wrapping scroll progress indicator, shared navigation,
 * main landmark, and footer.
 */
export function RootLayout() {
  const { pathname, hash } = useLocation();
  const { scrollTo } = useSmoothScroll();

  useEffect(() => {
    if (hash) {
      const targetEl = document.querySelector(hash);
      if (targetEl) {
        scrollTo(hash, { offset: -80 });
        return;
      }
    }
    scrollTo(0, { immediate: true });
  }, [pathname, hash, scrollTo]);

  return (
    <div className="flex min-h-screen flex-col">
      <ScrollProgressBar />
      <Header />
      <main id="main-content" className="flex-1">
        <ErrorBoundary>
          <Outlet />
        </ErrorBoundary>
      </main>
      <Footer />
    </div>
  );
}
