import { yupResolver } from "@hookform/resolvers/yup";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { Pressable, View } from "react-native";

import { Button } from "@/components/ui/Button";
import { Checkbox } from "@/components/ui/Checkbox";
import { Highlight } from "@/components/ui/Highlight";
import { Input } from "@/components/ui/Input";
import { Picker } from "@/components/ui/Picker";
import { SelectField } from "@/components/ui/SelectField";
import { Text } from "@/components/ui/Text";
import { bankOptions } from "@/mocks/banks";
import { useAccountsStore } from "@/store/accounts";
import type { AccountType, BankAccount } from "@/types/domain";
import type { Currency } from "@/types/exchange";
import { bankAccountSchema, type BankAccountFormValues } from "@/utils/validation";

const ACCOUNT_TYPE_OPTIONS = [
  { id: "savings", name: "Ahorros" },
  { id: "checking", name: "Corriente" },
];

const CURRENCY_OPTIONS: { value: Currency; label: string }[] = [
  { value: "PEN", label: "SOLES" },
  { value: "USD", label: "DÓLARES" },
];

interface AddAccountFormProps {
  /** Moneda preseleccionada (la del destino de la operación). */
  currency?: Currency;
  onSaved: (account: BankAccount) => void;
}

/**
 * Formulario de alta de cuenta. No trae contenedor ni scroll propio: lo usan
 * la ruta /agregar-cuenta y la hoja del flujo de operación.
 */
export function AddAccountForm({ currency = "PEN", onSaved }: AddAccountFormProps) {
  const addAccount = useAccountsStore((state) => state.addAccount);
  const [openPicker, setOpenPicker] = useState<"type" | "bank" | null>(null);

  const {
    control,
    handleSubmit,
    watch,
    formState: { errors, isValid },
  } = useForm<BankAccountFormValues>({
    resolver: yupResolver(bankAccountSchema),
    mode: "onChange",
    defaultValues: {
      type: "savings",
      bankId: "",
      currency,
      accountNumber: "",
      alias: "",
      isMine: false,
    },
  });

  const selectedCurrency = watch("currency");

  function onSubmit(values: BankAccountFormValues) {
    onSaved(
      addAccount({
        bankId: values.bankId,
        alias: values.alias.trim(),
        type: values.type as AccountType,
        currency: values.currency as Currency,
        accountNumber: values.accountNumber.trim(),
      }),
    );
  }

  return (
    <View className="gap-[16px]">
      <Text variant="h2-app/semibold" className="text-secondary">
        {`Agregar cuenta ${selectedCurrency === "USD" ? "dólares" : "soles"}`}
      </Text>

      <View className="h-[1px] bg-gray-25" />

      <Text variant="b2-app/regular" className="text-secondary">
        La cuenta que registres{" "}
        <Text variant="b2-app/bold" className="text-secondary">
          debe estar a tu nombre
        </Text>{" "}
        (titular de este perfil en Kambista)
      </Text>

      <Controller
        control={control}
        name="type"
        render={({ field: { value, onChange } }) => (
          <>
            <SelectField
              label="Tipo de cuenta bancaria"
              placeholder="Selecciona"
              height={48}
              value={ACCOUNT_TYPE_OPTIONS.find((option) => option.id === value)?.name}
              onPress={() => setOpenPicker("type")}
              error={errors.type?.message}
            />
            <Picker
              visible={openPicker === "type"}
              options={ACCOUNT_TYPE_OPTIONS}
              value={value}
              onConfirm={(selected) => {
                onChange(selected);
                setOpenPicker(null);
              }}
              onCancel={() => setOpenPicker(null)}
            />
          </>
        )}
      />

      <Controller
        control={control}
        name="bankId"
        render={({ field: { value, onChange } }) => (
          <>
            <SelectField
              label="Entidad financiera"
              placeholder="Selecciona"
              height={48}
              value={bankOptions.find((option) => option.id === value)?.name}
              onPress={() => setOpenPicker("bank")}
              error={errors.bankId?.message}
            />
            <Picker
              visible={openPicker === "bank"}
              options={bankOptions}
              value={value}
              onConfirm={(selected) => {
                onChange(selected);
                setOpenPicker(null);
              }}
              onCancel={() => setOpenPicker(null)}
            />
          </>
        )}
      />

      <Highlight variant="info">
        Operamos en Lima con todos los bancos. Y en provincia con el BCP y cuentas
        digitales Interbank.
      </Highlight>

      <Controller
        control={control}
        name="currency"
        render={({ field: { value, onChange } }) => (
          <View>
            <Text variant="b2-app/regular" className="mb-[8px] text-gray-60">
              Moneda
            </Text>
            <View className="flex-row gap-[12px]">
              {CURRENCY_OPTIONS.map((option) => {
                const isActive = value === option.value;

                return (
                  <Pressable
                    key={option.value}
                    onPress={() => onChange(option.value)}
                    className={`h-[48px] flex-1 items-center justify-center rounded-control border ${
                      isActive ? "border-secondary bg-secondary" : "border-gray-25 bg-white"
                    }`}
                  >
                    <Text
                      variant="b2-app/semibold"
                      className={isActive ? "text-white" : "text-secondary"}
                    >
                      {option.label}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          </View>
        )}
      />

      <Controller
        control={control}
        name="accountNumber"
        render={({ field: { value, onChange, onBlur } }) => (
          <Input
            label="Número de cuenta"
            placeholder="Escribe tu cuenta de destino"
            value={value}
            // El reto pide que el número de cuenta admita sólo dígitos.
            onChangeText={(text) => onChange(text.replace(/\D/g, ""))}
            onBlur={onBlur}
            error={errors.accountNumber?.message}
            keyboardType="number-pad"
          />
        )}
      />

      <Controller
        control={control}
        name="alias"
        render={({ field: { value, onChange, onBlur } }) => (
          <Input
            label="Ponle nombre a tu cuenta"
            placeholder="Escribe un alias"
            value={value}
            onChangeText={onChange}
            onBlur={onBlur}
            error={errors.alias?.message}
          />
        )}
      />

      <Controller
        control={control}
        name="isMine"
        render={({ field: { value, onChange } }) => (
          <Checkbox
            checked={value}
            onChange={onChange}
            label="Declaro que esta cuenta es mía"
          />
        )}
      />

      <Button
        title="GUARDAR CUENTA"
        disabled={!isValid}
        onPress={() => handleSubmit(onSubmit)()}
      />
    </View>
  );
}
