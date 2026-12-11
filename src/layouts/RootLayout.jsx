import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { ErrorBoundary } from '@/components/shared/ErrorBoundary';
import { ScrollProgressBar } from '@/components/animations/ScrollProgressBar';
import { useSmoothScroll } from '@/hooks/useSmoothScroll';

/**
 * Root application layout wrapping scroll progress indicator, shared navigation,
 * main landmark, and footer. Retries hash anchor resolution briefly so lazy-loaded
 * route chunks scroll accurately to the target section.
 */
export function RootLayout() {
  const { pathname, hash } = useLocation();
  const { scrollTo } = useSmoothScroll();

  useEffect(() => {
    if (!hash) {
      scrollTo(0, { immediate: true });
      return undefined;
    }

    let cancelled = false;
    let attempts = 0;
    const maxAttempts = 16;

    const attemptHashScroll = () => {
      if (cancelled) return;
      const targetEl = document.querySelector(hash);
      if (targetEl) {
        scrollTo(hash, { offset: -80 });
        return;
      }

      attempts += 1;
      if (attempts < maxAttempts) {
        window.setTimeout(() => window.requestAnimationFrame(attemptHashScroll), 50);
      } else {
        scrollTo(0, { immediate: true });
      }
    };

    window.requestAnimationFrame(attemptHashScroll);

    return () => {
      cancelled = true;
    };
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
