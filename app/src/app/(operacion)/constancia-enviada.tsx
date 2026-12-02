import { useRouter } from "expo-router";
import { Image, ScrollView, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Text } from "@/components/ui/Text";
import { useTransactionStore } from "@/store/transaction";
import { formatAmount } from "@/utils/format";
import { HOME_ROUTE } from "@/utils/routes";

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <View>
      <Text variant="b2-app/bold" className="text-gray-60">
        {label}
      </Text>
      <Text variant="b1-app/bold" className="text-secondary pl-2">
        {value}
      </Text>
    </View>
  );
}

export default function ConstanciaEnviadaScreen() {
  const router = useRouter();
  const transaction = useTransactionStore((state) => state.last);
  const reset = useTransactionStore((state) => state.reset);

  function goHome() {
    reset();
    router.replace(HOME_ROUTE);
  }

  if (!transaction) {
    return (
      <SafeAreaView className="flex-1 items-center justify-center gap-[16px] bg-gray-10 px-gutter">
        <Text variant="b1-app/regular" className="text-center text-gray-60">
          No encontramos la operación.
        </Text>
        <Button title="VOLVER A INICIO" onPress={goHome} />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-gray-10">
      <ScrollView className="flex-1" contentContainerClassName="grow justify-center h-100 gap-[16px] px-gutter py-gutter ">
        <Card className="items-center gap-[12px]">
          <Image
            source={require("../../../assets/images/chanchito.png")}
            style={{ width: 120, height: 120 }}
            resizeMode="contain"
          />

          <Text variant="h2-app/bold" className="text-center text-secondary">
            ¡Constancia enviada!
          </Text>

          <View className="h-[1px] w-full bg-gray-25" />

          <View className="w-full gap-[12px]">
            <DetailRow label="Código Kambista" value={transaction.code} />
            <Text variant="b2-app/medium" className="text-secondary">
              *Usa tu código para dar seguimiento a tu operación.
            </Text>
            <DetailRow
              label="Monto a recibir"
              value={formatAmount(
                transaction.destinationAmount,
                transaction.destinationCurrency,
              )}
            />
            <DetailRow label="Tiempo estimado de espera" value={transaction.estimatedWait} />
          </View>
        </Card>

        <Image
          source={require("../../../assets/images/banner-descuentos.png")}
          style={{ width: "100%", height: 88, borderRadius: 8 }}
          resizeMode="cover"
        />

        <Text variant="b2-app/regular" className="text-center text-secondary">
          Verificaremos tu operación. Puedes ver su estado en “Mis operaciones”.
        </Text>

        <Button title="VOLVER A INICIO" onPress={goHome}/>
      </ScrollView>
    </SafeAreaView>
  );
}
