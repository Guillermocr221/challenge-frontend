import { Fragment } from "react";
import { View } from "react-native";

import { Text } from "@/components/ui/Text";

interface StepIndicatorProps {
  steps: readonly string[];
  /** Índice del paso actual (0-based). */
  current: number;
}

export function StepIndicator({ steps, current }: StepIndicatorProps) {
  return (
    <View className="w-full">
      {/* Puntos y líneas */}
      <View className="flex-row items-center px-[8px]">
        {steps.map((step, index) => (
          <Fragment key={step}>
            {/* El tramo se pinta cuando ya se llegó al punto que tiene a la derecha */}
            {index > 0 && (
              <View
                className={`h-[2px] flex-1 ${index <= current ? "bg-secondary" : "bg-gray-40"}`}
              />
            )}
            <View
              className={`h-[12px] w-[12px] rounded-full ${
                index <= current ? "bg-secondary" : "bg-gray-40"
              }`}
            />
          </Fragment>
        ))}
      </View>

      {/* Etiquetas alineadas con cada punto */}
      <View className="mt-[6px] flex-row justify-between">
        {steps.map((step, index) => (
          <Text
            key={step}
            variant={index === current ? "b3-app/semibold" : "b3-app/regular"}
            className={index === current ? "text-secondary" : "text-gray-40"}
          >
            {step}
          </Text>
        ))}
      </View>
    </View>
  );
}

export const OPERATION_STEPS = ["Completa", "Transfiere", "Constancia"] as const;
