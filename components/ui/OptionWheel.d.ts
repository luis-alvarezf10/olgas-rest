import type { FC } from "react";

/** Tipos para OptionWheel.jsx (React Bits, variante JavaScript + CSS) */
export type OptionWheelProps = {
  items?: string[];
  defaultSelected?: number;
  /** Índice controlado desde fuera; no dispara onChange */
  selected?: number;
  onChange?: (index: number, item: string) => void;
  textColor?: string;
  activeColor?: string;
  side?: "left" | "right";
  fontSize?: number;
  spacing?: number;
  curve?: number;
  tilt?: number;
  blur?: number;
  fade?: number;
  minOpacity?: number;
  smoothing?: number;
  inset?: number;
  loop?: boolean;
  draggable?: boolean;
  /** En false no intercepta la rueda del mouse (deja pasar el scroll de la página) */
  captureWheel?: boolean;
  soundUrl?: string;
  soundVolume?: number;
  ariaLabel?: string;
  className?: string;
};

declare const OptionWheel: FC<OptionWheelProps>;
export default OptionWheel;
