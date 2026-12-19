import type { CSSProperties, MouseEventHandler, RefObject, ForwardRefExoticComponent, RefAttributes } from "react";

export interface VariableProximityProps {
  label: string;
  fromFontVariationSettings?: string;
  toFontVariationSettings?: string;
  containerRef: RefObject<HTMLElement | null>;
  radius?: number;
  falloff?: "linear" | "exponential" | "gaussian";
  smoothing?: number;
  fromColor?: string;
  toColor?: string;
  scale?: number;
  lift?: number;
  idleWave?: boolean;
  fontSize?: number | string;
  className?: string;
  onClick?: MouseEventHandler<HTMLSpanElement>;
  style?: CSSProperties;
}

declare const VariableProximity: ForwardRefExoticComponent<
  VariableProximityProps & RefAttributes<HTMLSpanElement>
>;
export default VariableProximity;
