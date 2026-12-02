import { useRouter } from "expo-router";
import { useState } from "react";
import { Pressable, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { AddAccountSheet } from "@/components/accounts/AddAccountSheet";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { FormScrollView } from "@/components/ui/FormScrollView";
import { Highlight } from "@/components/ui/Highlight";
import { OptionSheet, type SheetOption } from "@/components/ui/OptionSheet";
import { Picker } from "@/components/ui/Picker";
import { ScreenHeader } from "@/components/ui/ScreenHeader";
import { SelectField } from "@/components/ui/SelectField";
import { OPERATION_STEPS, StepIndicator } from "@/components/ui/StepIndicator";
import { Text } from "@/components/ui/Text";
import { bankById, bankOptions } from "@/mocks/banks";
import { sourceFundLabel, sourceFundOptions } from "@/mocks/sourceFunds";
import { useAccountsStore } from "@/store/accounts";
import { useTransactionStore } from "@/store/transaction";
import { formatAmount, formatRate, maskAccount } from "@/utils/format";
import { HOME_ROUTE } from "@/utils/routes";

type OpenSheet = "bank" | "account" | null;

function SummaryRow({
  label,
  value,
  strong = false,
  children,
}: {
  label: string;
  value?: string;
  strong?: boolean;
  children?: React.ReactNode;
}) {
  return (
    <View className="flex-row items-center justify-between">
      <Text
        variant={strong ? "b2-app/bold" : "b2-app/regular"}
        className="text-secondary"
      >
        {label}
      </Text>
      {children ?? (
        <Text variant="b2-app/bold" className="text-secondary">
          {value}
        </Text>
      )}
    </View>
  );
}

export default function CompletaLosDatosScreen() {
  const router = useRouter();

  const draft = useTransactionStore((state) => state.draft);
  const setOriginBank = useTransactionStore((state) => state.setOriginBank);
  const setDestinationAccount = useTransactionStore((state) => state.setDestinationAccount);
  const setSourceOfFunds = useTransactionStore((state) => state.setSourceOfFunds);

  const accountsByCurrency = useAccountsStore((state) => state.accountsByCurrency);
  const accountById = useAccountsStore((state) => state.accountById);

  const [openSheet, setOpenSheet] = useState<OpenSheet>(null);
  const [isPickerOpen, setIsPickerOpen] = useState(false);
  const [isAddAccountOpen, setIsAddAccountOpen] = useState(false);

  // Si se recarga la app a mitad del flujo el borrador se pierde (vive en memoria).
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

  const destinationAccounts = accountsByCurrency(draft.destinationCurrency);
  const selectedAccount = accountById(draft.destinationAccountId);
  const hasCoupon = draft.coupon !== null && draft.rate !== draft.baseRate;

  const accountOptions: SheetOption[] = destinationAccounts.map((account) => ({
    id: account.id,
    name: `${account.alias} - ${bankById(account.bankId)?.alias ?? "Banco"} - ${account.currency}`,
    detail: maskAccount(account.accountNumber),
  }));

  const isComplete =
    draft.originBankId !== null &&
    draft.destinationAccountId !== null &&
    draft.sourceOfFundsId !== null;

  return (
    <SafeAreaView className="flex-1 bg-white">
      <ScreenHeader title="Completa los datos" />

      <FormScrollView contentContainerClassName="gap-[20px] px-gutter pb-gutter pt-[8px]">
        <StepIndicator steps={OPERATION_STEPS} current={0} />

        {/* Resumen de la operación */}
        <Card className="gap-[10px]">
          <SummaryRow
            label="Tú envías"
            value={formatAmount(draft.originAmount, draft.originCurrency)}
          />
          <SummaryRow
            label="Tú recibes"
            value={formatAmount(draft.destinationAmount, draft.destinationCurrency)}
          />
          {draft.coupon && <SummaryRow label="Cupón aplicado" value={draft.coupon} />}

          <View className="h-[1px] bg-gray-25" />

          <SummaryRow label="Tipo de cambio utilizado" strong>
            <View className="flex-row items-center gap-[8px]">
              {hasCoupon && (
                <Text variant="b2-app/bold" className="text-warning line-through">
                  {formatRate(draft.baseRate)}
                </Text>
              )}
              <Text variant="b2-app/bold" className="text-secondary">
                {formatRate(draft.rate)}
              </Text>
            </View>
          </SummaryRow>
        </Card>

        <Highlight variant="info">
          Tiempo estimado de espera <Text variant="b3-app/bold">BCP, Interbank, BanBif, Pichincha</Text>: 15 minutos. <Text variant="b3-app/bold">Otros
          bancos:</Text> 1 día hábil
        </Highlight>

        <SelectField
          label="¿Desde qué banco nos envías tu dinero?"
          placeholder="Selecciona"
          height={48}
          value={bankById(draft.originBankId)?.name}
          onPress={() => setOpenSheet("bank")}
        />

        <SelectField
          label="¿En qué cuenta deseas recibir tu dinero?"
          placeholder="Selecciona"
          height={48}
          value={
            selectedAccount &&
            `${selectedAccount.alias} - ${bankById(selectedAccount.bankId)?.alias ?? "Banco"}`
          }
          onPress={() => setOpenSheet("account")}
        />

        <Highlight variant="warning">
          Recuerda que las cuentas deben estar <Text variant="b3-app/bold">a tu nombre</Text>. Kambista no transfiere a <Text variant="b3-app/bold">cuentas de terceros</Text>
        </Highlight>

        <SelectField
          label="Origen de fondos"
          placeholder="Selecciona"
          height={48}
          value={sourceFundLabel(draft.sourceOfFundsId)}
          onPress={() => setIsPickerOpen(true)}
        />

        <Button
          title="CONTINUAR"
          disabled={!isComplete}
          onPress={() => router.push("/(operacion)/transfiere")}
        />
      </FormScrollView>

      <OptionSheet
        visible={openSheet === "bank"}
        onClose={() => setOpenSheet(null)}
        title="¿Desde que banco nos envías tu dinero?"
        options={bankOptions}
        value={draft.originBankId}
        onSelect={(id) => {
          setOriginBank(id);
          setOpenSheet(null);
        }}
      />

      <OptionSheet
        visible={openSheet === "account"}
        onClose={() => setOpenSheet(null)}
        title="Selecciona tu cuenta destino"
        options={accountOptions}
        value={draft.destinationAccountId}
        emptyLabel={`Aún no tienes cuentas en ${draft.destinationCurrency}.`}
        onSelect={(id) => {
          setDestinationAccount(id);
          setOpenSheet(null);
        }}
        footer={
          <Pressable
            onPress={() => {
              setOpenSheet(null);
              setIsAddAccountOpen(true);
            }}
            className="flex-row items-center gap-[12px]"
          >
            <View className="h-[40px] w-[40px] items-center justify-center rounded-control border border-secondary">
              <Text variant="b1-app/regular" className="text-secondary">
                +
              </Text>
            </View>
            <Text variant="b2-app/regular" className="text-secondary">
              Agregar cuenta
            </Text>
          </Pressable>
        }
      />

      <AddAccountSheet
        visible={isAddAccountOpen}
        onClose={() => setIsAddAccountOpen(false)}
        currency={draft.destinationCurrency}
        onSaved={(account) => {
          setDestinationAccount(account.id);
          setIsAddAccountOpen(false);
        }}
      />

      {/* El diseño usa la rueda estilo iOS para el origen de fondos */}
      <Picker
        visible={isPickerOpen}
        options={sourceFundOptions}
        value={draft.sourceOfFundsId ?? undefined}
        onConfirm={(id) => {
          setSourceOfFunds(id);
          setIsPickerOpen(false);
        }}
        onCancel={() => setIsPickerOpen(false)}
      />
    </SafeAreaView>
  );
}
