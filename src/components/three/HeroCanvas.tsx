"use client";

import React, { Component, type ReactNode } from "react";
import dynamic from "next/dynamic";

const RoyalSealScene = dynamic(() => import("./RoyalSealScene"), {
  ssr: false,
  loading: () => <HeroCanvasBackdrop />,
});

function HeroCanvasBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="h-full w-full bg-[radial-gradient(circle_at_50%_42%,rgba(212,166,52,0.1)_0%,rgba(251,246,235,0)_72%)]"
    />
  );
}

interface BoundaryProps {
  children: ReactNode;
}

interface BoundaryState {
  hasError: boolean;
}

class WebGLErrorBoundary extends Component<BoundaryProps, BoundaryState> {
  state: BoundaryState = { hasError: false };

  static getDerivedStateFromError(): BoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return <HeroCanvasBackdrop />;
    }
    return this.props.children;
  }
}

export function HeroCanvas({
  prefersReducedMotion,
}: {
  prefersReducedMotion: boolean;
}) {
  return (
    <div className="relative h-full w-full overflow-hidden">
      <HeroCanvasBackdrop />
      <div className="absolute inset-0">
        <WebGLErrorBoundary>
          <RoyalSealScene prefersReducedMotion={prefersReducedMotion} />
        </WebGLErrorBoundary>
      </div>
    </div>
  );
}
