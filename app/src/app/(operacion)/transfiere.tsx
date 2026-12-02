import { useRouter } from "expo-router";
import { useMemo } from "react";
import { Image, ScrollView, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { CopyRow } from "@/components/ui/CopyRow";
import { ScreenHeader } from "@/components/ui/ScreenHeader";
import { OPERATION_STEPS, StepIndicator } from "@/components/ui/StepIndicator";
import { Text } from "@/components/ui/Text";
import { KAMBISTA_ACCOUNTS } from "@/mocks/kambistaAccounts";
import { useTransactionStore } from "@/store/transaction";
import { formatAmount } from "@/utils/format";
import { HOME_ROUTE } from "@/utils/routes";

/** La tasa queda asegurada 15 minutos desde que se abre esta pantalla. */
const RATE_HOLD_MINUTES = 15;

function formatDeadline(minutes: number) {
  const deadline = new Date(Date.now() + minutes * 60_000);
  return deadline.toLocaleTimeString("es-PE", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
}

export default function TransfiereScreen() {
  const router = useRouter();
  const draft = useTransactionStore((state) => state.draft);

  const deadline = useMemo(() => formatDeadline(RATE_HOLD_MINUTES), []);

  if (!draft) {
    return (
      <SafeAreaView className="flex-1 items-center justify-center gap-[16px] bg-white px-gutter">
        <Text variant="b1-app/regular" className="text-center text-gray-60">
          No hay una operación en curso.
        </Text>
        <Button title="VOLVER A INICIO" onPress={() => router.replace(HOME_ROUTE)} />
      </SafeAreaView>
    );
  }

  const account = KAMBISTA_ACCOUNTS[draft.originCurrency];

  return (
    <SafeAreaView className="flex-1 bg-white">
      <ScreenHeader title="Transfiere a Kambista" />

      <ScrollView contentContainerClassName="gap-[20px] px-gutter pb-gutter pt-[8px]">
        <StepIndicator steps={OPERATION_STEPS} current={1} />

        <View className="flex-row items-center justify-between">
          <Text variant="b3-app/medium" className="text-gray-60">
            El tipo de cambio podría actualizarse a las:
          </Text>
          <Text variant="b1-app/semibold" className="text-gray-60 text-[18px]">
            {deadline}
          </Text>
        </View>

        <Card className="items-center gap-[16px]">
          <Image
            source={require("../../../assets/images/billetera.png")}
            style={{ width: 96, height: 96 }}
            resizeMode="contain"
          />

          <Text variant="b1-app/medium" className="text-center text-secondary">
            Transfiere desde tu app bancaria y guarda el{" "}
            <Text variant="b1-app/semibold" className="underline">
              número o código de operación
            </Text>{" "}
            para el siguiente paso.
          </Text>

          <View className="w-full gap-[12px] rounded-control border border-gray-25 p-[16px]">
            <CopyRow label="Banco" value={account.bank} copyable={false} />
            <CopyRow
              label="Monto"
              value={formatAmount(draft.originAmount, draft.originCurrency)}
            />
            <CopyRow label="Número de cuenta" value={account.accountNumber} />
            <CopyRow label="RUC" value={account.ruc} />
            <CopyRow label="Titular de la cuenta" value={account.holder} copyable={false} />
            <CopyRow label="Tipo de cuenta" value={account.accountType} copyable={false} />
          </View>
        </Card>

        <Button
          title="YA HICE MI TRANSFERENCIA"
          onPress={() => router.push("/(operacion)/constancia")}
        />
      </ScrollView>
    </SafeAreaView>
  );
}
