import { View, type ViewProps } from "react-native";

export function Card({ className = "", ...props }: ViewProps) {
  return (
    <View
      {...props}
      className={`rounded-card border border-gray-25 bg-white p-4 ${className}`}
    />
  );
}
