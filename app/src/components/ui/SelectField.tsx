import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { Pressable, View } from "react-native";

import { Text } from "@/components/ui/Text";

interface SelectFieldProps {
  /** Etiqueta encima del campo. Opcional: en el onboarding va sin ella. */
  label?: string;
  placeholder: string;
  /** Texto de la opción elegida; vacío muestra el placeholder. */
  value?: string;
  onPress: () => void;
  error?: string;
  /** Nodo a la izquierda del valor (logo del banco, bandera, etc.). */
  leading?: React.ReactNode;
  /** Alto del control; el onboarding usa 44 y el flujo de operación 48. */
  height?: 44 | 48;
  className?: string;
}

const COLOR_GRAY_60 = "#686868";

export function SelectField({
  label,
  placeholder,
  value,
  onPress,
  error,
  leading,
  height = 44,
  className = "",
}: SelectFieldProps) {
  return (
    <View className={`w-full ${className}`}>
      {label && (
        <Text variant="b2-app/regular" className="mb-[5px] text-gray-60">
          {label}
        </Text>
      )}

      <Pressable
        onPress={onPress}
        style={{ height }}
        className={`flex-row items-center justify-between rounded-control border px-[16px] ${
          error ? "border-warning" : "border-gray-25"
        }`}
      >
        <View className="flex-1 flex-row items-center gap-[8px]">
          {leading}
          <Text
            variant="b2-app/medium"
            className={`flex-1 ${value ? "text-secondary" : "text-gray-40"}`}
            numberOfLines={1}
          >
            {value || placeholder}
          </Text>
        </View>
        <Ionicons name="chevron-down" size={16} color={COLOR_GRAY_60} />
      </Pressable>

      {error && (
        <Text variant="b3-app/semibold" className="mt-[4px] text-warning">
          {error}
        </Text>
      )}
    </View>
  );
}
