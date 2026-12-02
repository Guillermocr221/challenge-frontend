import { Image, ImageProps } from "react-native";

type Props = Omit<ImageProps, "source"> & {
  variant?: "default" | "white";
};

export function Logo({ variant = "default", style, ...props }: Props) {
  return (
    <Image
      source={
        variant === "white"
          ? require("../../../assets/images/logo-white.png")
          : require("../../../assets/images/logo.png")
      } 
      resizeMode="contain"
      accessibilityLabel="Kambista"
      style={[{ width: 204, height: 48 }, style]}
      {...props}
    />
  );
}