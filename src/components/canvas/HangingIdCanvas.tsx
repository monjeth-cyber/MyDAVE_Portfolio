"use client";

import {
  Component,
  type ErrorInfo,
  type ReactNode,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import { Physics } from "@react-three/rapier";
import * as THREE from "three";
import { useIsDarkTheme } from "@/components/ui/ThemeToggle";
import { StaticIdFallback } from "@/components/ui/StaticIdFallback";
import { LanyardRig, type LanyardRigHandle } from "./LanyardRig";

interface HangingIdCanvasProps {
  readonly portraitUrl: string | null;
}

interface ErrorBoundaryProps {
  readonly children: ReactNode;
  readonly fallback: ReactNode;
  readonly onCatch?: () => void;
}

interface ErrorBoundaryState {
  readonly hasError: boolean;
}

class WebGLErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    console.warn("3D Lanyard fallback triggered:", error, info);
    this.props.onCatch?.();
  }

  render(): ReactNode {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function ResponsiveCameraController() {
  const lastWidthRef = useRef<number>(-1);

  useFrame(({ camera, size }) => {
    if (size.width === lastWidthRef.current) return;
    lastWidthRef.current = size.width;

    const persp = camera as THREE.PerspectiveCamera;
    if (size.width < 420) {
      persp.position.z = 10.6;
      persp.position.y = 0.0;
    } else if (size.width < 768) {
      persp.position.z = 9.8;
      persp.position.y = 0.1;
    } else {
      persp.position.z = 9.2;
      persp.position.y = 0.2;
    }
    persp.updateProjectionMatrix();
  });

  return null;
}

function StudioLighting({ isDark }: { readonly isDark: boolean }) {
  return (
    <>
      <ambientLight intensity={isDark ? 0.72 : 0.95} />
      <directionalLight
        position={[4.5, 6.5, 7.5]}
        intensity={isDark ? 1.25 : 1.1}
        color="#ffffff"
      />
      <directionalLight
        position={[-5.0, 2.5, -3.5]}
        intensity={0.85}
        color="#10b981"
      />
      <pointLight position={[-3.5, -2.5, 6.0]} intensity={0.55} color="#e4e4e7" />

      <Environment resolution={256} frames={1}>
        <color attach="background" args={[isDark ? "#111116" : "#e4e4e7"]} />
        <Lightformer
          intensity={2.4}
          color="#ffffff"
          position={[0, 4, 4]}
          rotation={[0, 0, 0]}
          scale={[8, 2, 1]}
        />
        <Lightformer
          intensity={1.6}
          color="#34d399"
          position={[-5, 1, 2]}
          rotation={[0, Math.PI / 3, 0]}
          scale={[6, 1.5, 1]}
        />
        <Lightformer
          intensity={1.2}
          color="#f4f4f5"
          position={[5, -2, 3]}
          rotation={[0, -Math.PI / 4, 0]}
          scale={[5, 2, 1]}
        />
      </Environment>
    </>
  );
}

function detectWebGLSupport(): boolean {
  if (typeof document === "undefined") return false;
  try {
    const testCanvas = document.createElement("canvas");
    const gl =
      testCanvas.getContext("webgl2", { failIfMajorPerformanceCaveat: false }) ||
      testCanvas.getContext("webgl", { failIfMajorPerformanceCaveat: false });
    return Boolean(gl);
  } catch {
    return false;
  }
}

export function HangingIdCanvas({ portraitUrl }: HangingIdCanvasProps) {
  const isDark = useIsDarkTheme();
  const stageRef = useRef<HTMLDivElement>(null);
  const rigRef = useRef<LanyardRigHandle>(null);

  const [reducedMotion, setReducedMotion] = useState<boolean>(() => {
    if (typeof window === "undefined" || !window.matchMedia) return false;
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  });
  const [webglAvailable, setWebglAvailable] = useState<boolean>(() =>
    detectWebGLSupport()
  );
  const [contextLost, setContextLost] = useState(false);
  const [isVisibleOnScreen, setIsVisibleOnScreen] = useState(true);
  const [isDragging, setIsDragging] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [fallbackFlipped, setFallbackFlipped] = useState(false);

  // Listen to prefers-reduced-motion dynamically (Tier 3 parity)
  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handleChange = (e: MediaQueryListEvent) => {
      setReducedMotion(e.matches);
    };
    mq.addEventListener("change", handleChange);
    return () => mq.removeEventListener("change", handleChange);
  }, []);

  // Halt WebGL & WASM Physics offscreen via IntersectionObserver
  useEffect(() => {
    const el = stageRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]) {
          setIsVisibleOnScreen(entries[0].isIntersecting);
        }
      },
      { threshold: 0.05 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleDragStateChange = useCallback((dragging: boolean) => {
    setIsDragging(dragging);
  }, []);

  const handleHoverStateChange = useCallback((hovering: boolean) => {
    setIsHovering(hovering);
  }, []);

  const showFallback = reducedMotion || !webglAvailable || contextLost;
  const fallbackMode = reducedMotion ? "reduced-motion" : "css-3d";
  const hintLabel = reducedMotion
    ? "Reduced Motion Mode"
    : !webglAvailable || contextLost
      ? "CSS 3D Fallback"
      : "Drag, flick or spin ID";

  const stageClassName = [
    "id-stage-container relative w-full rounded-2xl md:rounded-none md:border-l hairline-border overflow-hidden bg-gradient-to-b from-[var(--bg-surface)]/40 via-transparent to-transparent",
    isDragging ? "is-dragging" : "",
    !isDragging && isHovering ? "is-hovering-badge" : "",
  ]
    .filter(Boolean)
    .join(" ");

  const handleFlipAction = () => {
    if (showFallback) {
      setFallbackFlipped((prev) => !prev);
    } else {
      rigRef.current?.flip();
    }
  };

  const handleFlickAction = () => {
    rigRef.current?.flick();
  };

  return (
    <div
      id="id-stage"
      ref={stageRef}
      className={stageClassName}
      role="region"
      aria-label="Interactive 3D Developer ID Badge for Bondave Monton"
    >
      {/* Subtle top anchor ceiling bar */}
      <div
        className="hidden md:flex absolute top-0 left-1/2 -translate-x-1/2 w-24 h-1.5 rounded-b-full bg-[var(--border-strong)] z-10 pointer-events-none"
        aria-hidden="true"
      />

      {showFallback ? (
        <StaticIdFallback
          mode={fallbackMode}
          portraitUrl={portraitUrl}
          flipped={fallbackFlipped}
          onToggleFlip={() => setFallbackFlipped((prev) => !prev)}
        />
      ) : (
        <WebGLErrorBoundary
          onCatch={() => setWebglAvailable(false)}
          fallback={
            <StaticIdFallback
              mode="css-3d"
              portraitUrl={portraitUrl}
              flipped={fallbackFlipped}
              onToggleFlip={() => setFallbackFlipped((prev) => !prev)}
            />
          }
        >
          <Canvas
            id="lanyard-canvas"
            className="block w-full h-full"
            dpr={[1, 2]}
            frameloop={isVisibleOnScreen ? "always" : "never"}
            camera={{ position: [0, 0.15, 9.6], fov: 34, near: 0.1, far: 50 }}
            gl={{
              antialias: true,
              alpha: true,
              powerPreference: "high-performance",
            }}
            onCreated={({ gl }) => {
              gl.toneMapping = THREE.ACESFilmicToneMapping;
              gl.toneMappingExposure = 1.15;
              gl.outputColorSpace = THREE.SRGBColorSpace;
              gl.domElement.addEventListener("webglcontextlost", (e) => {
                e.preventDefault();
                setContextLost(true);
              });
            }}
          >
            <ResponsiveCameraController />
            <StudioLighting isDark={isDark} />
            <Physics
              gravity={[0, -24, 0]}
              timeStep={1 / 60}
              paused={!isVisibleOnScreen}
              numSolverIterations={8}
            >
              <LanyardRig
                ref={rigRef}
                isDark={isDark}
                portraitUrl={portraitUrl}
                onDragStateChange={handleDragStateChange}
                onHoverStateChange={handleHoverStateChange}
              />
            </Physics>
          </Canvas>
        </WebGLErrorBoundary>
      )}

      {/* Stage Controls & Physics Status Overlay */}
      <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2 pointer-events-none z-20">
        <div className="pointer-events-auto inline-flex items-center gap-2 px-2.5 py-1.5 rounded-lg glass-nav border hairline-border text-[11px] font-mono text-inkMuted">
          <span
            id="physics-status-dot"
            className={`w-1.5 h-1.5 rounded-full bg-[var(--accent-signal)] transition-opacity ${
              isVisibleOnScreen ? "opacity-100" : "opacity-30"
            }`}
          />
          <span id="stage-hint-text">{hintLabel}</span>
        </div>

        <div className="pointer-events-auto flex items-center gap-1.5">
          <button
            id="btn-flip-badge"
            type="button"
            onClick={handleFlipAction}
            className="px-2.5 py-1.5 rounded-lg glass-nav border hairline-border hover:border-[var(--accent-signal)] text-[11px] font-mono text-ink transition-colors cursor-pointer"
            title="Flip ID Card to view back credentials"
          >
            FLIP
          </button>
          {!showFallback && (
            <button
              id="btn-flick-badge"
              type="button"
              onClick={handleFlickAction}
              className="px-2.5 py-1.5 rounded-lg glass-nav border hairline-border hover:border-[var(--accent-signal)] text-[11px] font-mono text-ink transition-colors cursor-pointer"
              title="Give lanyard a playful flick"
            >
              FLICK
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
