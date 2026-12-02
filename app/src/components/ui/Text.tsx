import { Text as RNText, TextProps } from "react-native";

const variants = {
  "b1-app/regular": "font-montserrat text-b1-app",
  "b1-app/medium": "font-montserrat-medium text-b1-app",
  "b1-app/black": "font-montserrat-black text-b1-app",
  "b1-app/semibold": "font-montserrat-semibold text-b1-app",
  "b1-app/bold": "font-montserrat-bold text-b1-app",
  "b3-app/regular": "font-montserrat text-b3-app",
  "b3-app/medium": "font-montserrat-medium text-b3-app",
  "b3-app/semibold": "font-montserrat-semibold text-b3-app",
  "b3-app/bold": "font-montserrat-bold text-b3-app",
  "b2-app/regular": "font-montserrat text-b2-app",
  "b2-app/medium": "font-montserrat-medium text-b2-app",
  "b2-app/semibold": "font-montserrat-semibold text-b2-app",
  "b2-app/bold": "font-montserrat-bold text-b2-app",
  "body2/regular": "font-montserrat text-body2",
  "body2/medium": "font-montserrat-medium text-body2",
  "body3/regular": "font-montserrat text-body3",
  "body3/medium": "font-montserrat-medium text-body3",
  "h2-app/semibold": "font-montserrat-semibold text-h2-app",
  "h2-app/bold": "font-montserrat-bold text-h2-app",
} as const;

export type TextVariant = keyof typeof variants;

type Props = TextProps & { variant?: TextVariant; className?: string };

export function Text({ variant = "body2/regular", className = "", ...props }: Props) {
  return <RNText className={`${variants[variant]} ${className}`} {...props} />;
}