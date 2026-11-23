import React, { Children, useEffect, useMemo, useState } from "react";
import LogoLoop from "../LogoLoop";

/** A child-based InfiniteSlider API backed by the project's existing loop. */
export function InfiniteSlider({
  children,
  gap = 24,
  speed = 40,
  speedOnHover = 0,
  reverse = false,
  className,
  ariaLabel = "Scrolling items",
}) {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() =>
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const items = useMemo(
    () =>
      Children.toArray(children).map((node, index) => ({
        node,
        title: `slider-item-${index + 1}`,
      })),
    [children],
  );

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setPrefersReducedMotion(mediaQuery.matches);
    updatePreference();
    mediaQuery.addEventListener?.("change", updatePreference);
    return () => mediaQuery.removeEventListener?.("change", updatePreference);
  }, []);

  return (
    <LogoLoop
      logos={items}
      gap={gap}
      speed={prefersReducedMotion ? 0 : speed}
      hoverSpeed={prefersReducedMotion ? 0 : speedOnHover}
      direction={reverse ? "right" : "left"}
      ariaLabel={ariaLabel}
      className={className}
    />
  );
}

export default InfiniteSlider;
