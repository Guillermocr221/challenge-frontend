import type { ColorValue } from "react-native";
import type { SvgProps } from "react-native-svg";

export interface IconProps extends Omit<SvgProps, "width" | "height" | "color"> {
  /** Lado del ícono en px. */
  size?: number;
  /** Color de relleno y trazo. Por defecto gray-60. */
  color?: ColorValue;
}
