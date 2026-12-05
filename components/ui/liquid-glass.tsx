"use client";

import { type HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export type LiquidGlassProps = HTMLAttributes<HTMLDivElement> & {
  contentClassName?: string;
  /** Corner radius in px. Default 999 (pill). */
  radius?: number;
  /** Blur strength in px — how frosted the glass looks. */
  frost?: number;
  /** White body tint 0–1. */
  tint?: number;
};

/**
 * Glass surface: a plain, reliable CSS `backdrop-filter` blur + saturation
 * with a specular highlight and bright rim, rather than a canvas-generated
 * SVG displacement filter — that approach looked convincing in some browsers
 * but silently fell back to a flat, lifeless blur in others. This version
 * renders the same way everywhere.
 */
export function LiquidGlass({
  children,
  className,
  contentClassName,
  radius = 999,
  frost = 20,
  tint = 0.12,
  style,
  ...rest
}: LiquidGlassProps) {
  const backdrop = `blur(${frost}px) saturate(1.8) brightness(1.08) contrast(1.05)`;

  return (
    <div
      className={cn("relative overflow-hidden", className)}
      style={{
        borderRadius: radius,
        backgroundColor: `rgb(255 255 255 / ${tint})`,
        backdropFilter: backdrop,
        WebkitBackdropFilter: backdrop,
        boxShadow:
          "inset 0 1px 1px rgb(255 255 255 / 0.65), inset 0 -8px 20px rgb(255 255 255 / 0.08), inset 0 0 0 1px rgb(255 255 255 / 0.25)",
        ...style,
      }}
      {...rest}
    >
      {/* Specular highlight sweeping across the top-left of the glass. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          borderRadius: radius,
          background:
            "radial-gradient(120% 90% at 22% 12%, rgb(255 255 255 / 0.55), transparent 55%)",
        }}
      />
      {contentClassName ? (
        <div className={contentClassName}>{children}</div>
      ) : (
        children
      )}
    </div>
  );
}
