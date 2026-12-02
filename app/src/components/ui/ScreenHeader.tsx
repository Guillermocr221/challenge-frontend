import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Pressable, View } from "react-native";

import { Text } from "@/components/ui/Text";

interface ScreenHeaderProps {
  title: string;
  /** Oculta el chevron en pantallas sin retorno (p. ej. la constancia enviada). */
  showBack?: boolean;
  onBack?: () => void;
}

const COLOR_SECONDARY = "#060F26";

export function ScreenHeader({ title, showBack = true, onBack }: ScreenHeaderProps) {
  const router = useRouter();

  return (
    <View className="h-[48px] w-full flex-row items-center justify-center px-gutter">
      {showBack && (
        <Pressable
          onPress={onBack ?? (() => router.back())}
          hitSlop={12}
          accessibilityLabel="Volver"
          className="absolute left-gutter"
        >
          <Ionicons name="chevron-back" size={24} color={COLOR_SECONDARY} />
        </Pressable>
      )}

      <Text variant="b2-app/bold" className="text-secondary">
        {title}
      </Text>
    </View>
  );
}
