import { afterEach, describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Reveal } from '@/components/animations/Reveal';
import { StaggerGroup, StaggerItem } from '@/components/animations/StaggerGroup';
import { ImageReveal } from '@/components/animations/ImageReveal';
import { ParallaxFrame } from '@/components/animations/ParallaxFrame';
import { ScrollProgressBar } from '@/components/animations/ScrollProgressBar';
import { MotionProvider } from '@/components/animations/MotionProvider';
import { SmoothScrollProvider } from '@/context/SmoothScrollContext';
import { useSmoothScroll } from '@/hooks/useSmoothScroll';
import { useCountUp } from '@/hooks/useCountUp';

const originalMatchMedia = window.matchMedia;

afterEach(() => {
  window.matchMedia = originalMatchMedia;
});

if (typeof globalThis.IntersectionObserver === 'undefined') {
  globalThis.IntersectionObserver = class IntersectionObserver {
    observe() {}
    unobserve() {}
    disconnect() {}
  };
}

function CountUpProbe({ target }) {
  const { elementRef, displayValue } = useCountUp(target);
  return <span ref={elementRef}>{displayValue}</span>;
}

function SmoothScrollProbe() {
  const { isEnabled } = useSmoothScroll();
  return <span data-testid="lenis-enabled">{String(isEnabled)}</span>;
}

describe('Motion & Interaction System', () => {
  it('renders Reveal, StaggerGroup, ImageReveal, ParallaxFrame, and ScrollProgressBar cleanly', () => {
    const { container } = render(
      <MotionProvider>
        <ScrollProgressBar />
        <Reveal>
          <p>Revealed Content</p>
        </Reveal>
        <StaggerGroup>
          <StaggerItem>
            <span>Item One</span>
          </StaggerItem>
          <StaggerItem>
            <span>Item Two</span>
          </StaggerItem>
        </StaggerGroup>
        <ImageReveal>
          <img src="/placeholder.jpg" alt="Industrial facility" />
        </ImageReveal>
        <ParallaxFrame>
          <div>Parallax Content</div>
        </ParallaxFrame>
      </MotionProvider>
    );

    expect(screen.getByText('Revealed Content')).toBeInTheDocument();
    expect(screen.getByText('Item One')).toBeInTheDocument();
    expect(screen.getByText('Item Two')).toBeInTheDocument();
    expect(screen.getByAltText('Industrial facility')).toBeInTheDocument();
    expect(screen.getByText('Parallax Content')).toBeInTheDocument();
    expect(container.querySelector('.origin-left')).toBeInTheDocument();
  });

  it('disables Lenis smooth scroll on touch/mobile devices', () => {
    window.matchMedia = vi.fn().mockImplementation((query) => ({
      matches: false,
      media: query,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    }));

    render(
      <SmoothScrollProvider>
        <SmoothScrollProbe />
      </SmoothScrollProvider>
    );

    expect(screen.getByTestId('lenis-enabled')).toHaveTextContent('false');
  });

  it('displays final value immediately in useCountUp when reduced motion is preferred', () => {
    window.matchMedia = vi.fn().mockImplementation((query) => ({
      matches: query === '(prefers-reduced-motion: reduce)',
      media: query,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    }));

    render(<CountUpProbe target={737} />);
    expect(screen.getByText('737')).toBeInTheDocument();
  });
});
