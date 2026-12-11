import React, {
  createContext,
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import "./MarkerText.css";

const MarkerGroupContext = createContext({
  isVisible: true,
  baseDelay: 300,
  stagger: 780,
});

const buildVariantPath = (variant, w, h) => {
  if (!w || !h) return "";

  switch (variant) {
    case "underline":
      return `M 2 ${(h * 0.72).toFixed(1)} Q ${(w * 0.32).toFixed(1)} ${(
        h * 0.38
      ).toFixed(1)}, ${(w * 0.56).toFixed(1)} ${(h * 0.58).toFixed(1)} T ${(
        w - 2
      ).toFixed(1)} ${(h * 0.5).toFixed(1)}`;
    case "strike":
      return `M 2 ${(h * 0.56).toFixed(1)} Q ${(w * 0.48).toFixed(1)} ${(
        h * 0.44
      ).toFixed(1)}, ${(w - 2).toFixed(1)} ${(h * 0.52).toFixed(1)}`;
    case "box":
      return `M 3 ${(h * 0.16).toFixed(1)} C ${(w * 0.33).toFixed(1)} ${(
        h * 0.08
      ).toFixed(1)}, ${(w * 0.67).toFixed(1)} ${(h * 0.1).toFixed(1)}, ${(
        w - 3
      ).toFixed(1)} ${(h * 0.13).toFixed(1)} L ${(w - 3).toFixed(1)} ${(
        h - 3
      ).toFixed(1)} C ${(w * 0.65).toFixed(1)} ${(h * 0.94).toFixed(1)}, ${(
        w * 0.32
      ).toFixed(1)} ${(h * 0.93).toFixed(1)}, 3 ${(h - 3).toFixed(1)} Z`;
    case "circle":
      return `M ${(w * 0.15).toFixed(1)} ${(h * 0.22).toFixed(1)} C ${(
        w * 0.38
      ).toFixed(1)} ${(h * 0.04).toFixed(1)}, ${(w * 0.85).toFixed(1)} ${(
        h * 0.06
      ).toFixed(1)}, ${(w * 0.96).toFixed(1)} ${(h * 0.44).toFixed(1)} C ${(
        w * 1.01
      ).toFixed(1)} ${(h * 0.76).toFixed(1)}, ${(w * 0.68).toFixed(1)} ${(
        h * 0.95
      ).toFixed(1)}, ${(w * 0.28).toFixed(1)} ${(h * 0.92).toFixed(1)} C ${(
        w * 0.03
      ).toFixed(1)} ${(h * 0.89).toFixed(1)}, ${(w * 0.02).toFixed(1)} ${(
        h * 0.56
      ).toFixed(1)}, ${(w * 0.12).toFixed(1)} ${(h * 0.28).toFixed(1)} C ${(
        w * 0.17
      ).toFixed(1)} ${(h * 0.14).toFixed(1)}, ${(w * 0.38).toFixed(1)} ${(
        h * 0.09
      ).toFixed(1)}, ${(w * 0.54).toFixed(1)} ${(h * 0.12).toFixed(1)}`;
    default:
      return "";
  }
};

/**
 * Coordinates reading-order Marker animations when the wrapped copy enters the viewport.
 */
export const MarkerGroup = ({
  children,
  as: Component = "span",
  className = "",
  baseDelay = 300,
  stagger = 780,
  threshold = 0.2,
}) => {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      setIsVisible(true);
      return;
    }

    const node = ref.current;
    if (!node) return;

    let rafId1 = null;
    let rafId2 = null;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          // Wait for a painted frame in the un-drawn state before starting transitions.
          rafId1 = window.requestAnimationFrame(() => {
            rafId2 = window.requestAnimationFrame(() => {
              setIsVisible(true);
            });
          });
          observer.unobserve(entry.target);
        }
      },
      { threshold }
    );

    observer.observe(node);

    return () => {
      if (rafId1 !== null) window.cancelAnimationFrame(rafId1);
      if (rafId2 !== null) window.cancelAnimationFrame(rafId2);
      observer.unobserve(node);
    };
  }, [threshold]);

  return (
    <MarkerGroupContext.Provider value={{ isVisible, baseDelay, stagger }}>
      <Component ref={ref} className={`marker-group ${className}`.trim()}>
        {children}
      </Component>
    </MarkerGroupContext.Provider>
  );
};

/**
 * Renders an inline phrase with a hand-drawn highlight, underline, box, circle, or strike SVG animation.
 */
export const Marker = ({
  children,
  variant = "highlight",
  order = 0,
  delay,
  duration,
  color,
  className = "",
}) => {
  const { isVisible, baseDelay, stagger } = useContext(MarkerGroupContext);
  const svgRef = useRef(null);
  const pathRef = useRef(null);
  const [boxSize, setBoxSize] = useState({ width: 0, height: 0 });
  const [strokeLength, setStrokeLength] = useState(0);

  const computedDelay =
    typeof delay === "number" ? delay : baseDelay + order * stagger;

  useLayoutEffect(() => {
    if (variant === "highlight") return;
    const svg = svgRef.current;
    if (!svg) return;

    const updateSize = () => {
      const rect = svg.getBoundingClientRect();
      const width = Math.round(rect.width);
      const height = Math.round(rect.height);
      setBoxSize((prev) =>
        prev.width === width && prev.height === height ? prev : { width, height }
      );
    };

    updateSize();

    if (typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(updateSize);
    observer.observe(svg);

    return () => observer.disconnect();
  }, [variant]);

  const pathData = useMemo(
    () => buildVariantPath(variant, boxSize.width, boxSize.height),
    [variant, boxSize.width, boxSize.height]
  );

  useLayoutEffect(() => {
    if (variant === "highlight" || !pathData || !pathRef.current) return;
    const len = Math.ceil(pathRef.current.getTotalLength()) + 2;
    setStrokeLength(len);
  }, [variant, pathData]);

  const style = {
    "--marker-delay": `${computedDelay}ms`,
    ...(typeof duration === "number" ? { "--marker-duration": `${duration}ms` } : {}),
    ...(color
      ? variant === "highlight"
        ? { "--marker-highlight-bg": color }
        : { "--marker-color": color }
      : {}),
  };

  return (
    <span
      className={`marker-item marker-item--${variant} ${
        isVisible ? "is-visible" : ""
      } ${className}`.trim()}
      style={style}
    >
      <span className="marker-text-content">{children}</span>

      {variant === "highlight" ? (
        <svg
          className="marker-svg marker-svg--highlight"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            className="marker-highlight-shape"
            d="M 1 12 L 99 6 L 98 92 L 0 96 Z"
          />
        </svg>
      ) : (
        <svg
          ref={svgRef}
          className={`marker-svg marker-svg--${variant}`}
          viewBox={
            boxSize.width && boxSize.height
              ? `0 0 ${boxSize.width} ${boxSize.height}`
              : undefined
          }
          aria-hidden="true"
        >
          {pathData && (
            <path
              ref={pathRef}
              className={`marker-stroke-path ${
                strokeLength ? "" : "marker-stroke-path--pending"
              }`.trim()}
              d={pathData}
              style={
                strokeLength
                  ? {
                      strokeDasharray: strokeLength,
                      strokeDashoffset: isVisible ? 0 : strokeLength,
                    }
                  : undefined
              }
            />
          )}
        </svg>
      )}
    </span>
  );
};

export default Marker;
