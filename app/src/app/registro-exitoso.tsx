import { router, useLocalSearchParams } from "expo-router";
import { Image, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { Button } from "@/components/ui/Button";
import { Text } from "@/components/ui/Text";
import { HOME_ROUTE } from "@/utils/routes";

export default function RegistrationSuccessScreen() {
  const { name } = useLocalSearchParams<{ name?: string }>();

  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="h-[48px] items-center justify-center">
        <Text variant="b3-app/semibold" className="text-secondary">
          Perfil creado con éxito
        </Text>
      </View>

      <View className="flex-1 items-center justify-center px-gutter">
        <Image
          source={require("../../assets/images/celular_icono.png")}
          resizeMode="contain"
          accessibilityLabel=""
          style={{ width: 160, height: 200 }}
        />

        <Text
          variant="h2-app/semibold"
          className="mt-[32px] text-center text-secondary"
        >
          {`¡Felicitaciones${name ? ` ${name}` : ""}, tu perfil ha sido creado!`}
        </Text>

        <Text
          variant="b2-app/regular"
          className="mt-[12px] text-center text-gray-40"
        >
          Ya puedes empezar a Kambiar con la mejor tasa del mercado
        </Text>
      </View>

      <View className="px-gutter pb-gutter">
        <Button title="CONTINUAR" onPress={() => router.replace(HOME_ROUTE)} />
      </View>
    </SafeAreaView>
  );
}
