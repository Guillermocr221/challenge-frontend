import { View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { Text } from "@/components/ui/Text";

export default function InicioScreen() {
  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="flex-1 items-center justify-center px-gutter">
        <Text variant="b1-app/semibold" className="text-secondary">
          Inicio
        </Text>
        <Text variant="b2-app/regular" className="mt-[8px] text-gray-40">
          Aquí va la calculadora PEN / USD (N25 y N26).
        </Text>
      </View>
    </SafeAreaView>
  );
}
