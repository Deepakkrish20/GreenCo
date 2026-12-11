import { BrowserRouter } from 'react-router-dom';
import { MotionProvider } from '@/components/animations/MotionProvider';
import { SmoothScrollProvider } from '@/context/SmoothScrollContext';
import { AppRoutes } from '@/routes/AppRoutes';

/**
 * Root application component composing routing, motion, and smooth scroll providers.
 */
export function App() {
  return (
    <BrowserRouter>
      <MotionProvider>
        <SmoothScrollProvider>
          <AppRoutes />
        </SmoothScrollProvider>
      </MotionProvider>
    </BrowserRouter>
  );
}

export default App;
