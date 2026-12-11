import { LoadingState } from './LoadingState';

/**
 * Full-viewport route Suspense fallback.
 */
export function PageLoader() {
  return (
    <div className="flex min-h-[50vh] items-center justify-center">
      <LoadingState label="Loading page..." />
    </div>
  );
}
