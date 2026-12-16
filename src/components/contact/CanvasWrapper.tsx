import { lazy, Suspense, useRef } from "react";

import ErrorBoundary from "@/components/ErrorBoundary";
import useNearViewport from "@/hooks/useNearViewport";

// Separate chunk: three.js is downloaded only when the visitor scrolls near Contact
const Scene3D = lazy(() => import("./Scene3D"));

const CanvasWrapper = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const isNear = useNearViewport(containerRef, "1000px");

  return (
    <div ref={containerRef} className="w-full h-80">
      {isNear && (
        // If the chunk fails to download (offline, or an old tab after a new deploy), keep the empty box instead of a blank page
        <ErrorBoundary fallback={null}>
          <Suspense fallback={null}>
            <Scene3D />
          </Suspense>
        </ErrorBoundary>
      )}
    </div>
  );
};

export default CanvasWrapper;
