import { yupResolver } from "@hookform/resolvers/yup";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { Pressable, ScrollView, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { Button } from "@/components/ui/Button";
import { Checkbox } from "@/components/ui/Checkbox";
import { Highlight } from "@/components/ui/Highlight";
import { Input } from "@/components/ui/Input";
import { ErrorSheet } from "@/components/ui/ErrorSheet";
import { Picker } from "@/components/ui/Picker";
import type { SelectOption } from "@/components/ui/Select";
import { Text } from "@/components/ui/Text";
import { useSessionStore } from "@/store/session";
import type { APIError } from "@/types/api";
import { documentTypes } from "@/types/domain";
import {
  personalDataFormSchema,
  type PersonalDataFormValues,
} from "@/utils/validation";

const DOCUMENT_OPTIONS: SelectOption[] = documentTypes.map((type) => ({
  id: type,
  name: type === "PASAPORTE" ? "Pasaporte" : type,
}));

const PREVIOUS_EXCHANGE_OPTIONS: SelectOption[] = [
  { id: "casa-de-cambio", name: "Casa de cambio" },
  { id: "banco", name: "Banco" },
  { id: "otra-fintech", name: "Otra fintech" },
  { id: "ninguno", name: "Es mi primera vez" },
];

/** Aplica la máscara DD/MM/AAAA mientras se escribe. */
function maskBirthDate(value: string) {
  const digits = value.replace(/\D/g, "").slice(0, 8);
  const parts = [digits.slice(0, 2), digits.slice(2, 4), digits.slice(4, 8)];
  return parts.filter(Boolean).join("/");
}

/** Campo con apariencia de input que abre un Picker. */
function PickerField({
  placeholder,
  value,
  onPress,
}: {
  placeholder: string;
  value?: string;
  onPress: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      className="h-[44px] flex-row items-center justify-between rounded-control border border-gray-25 px-[16px]"
    >
      <Text
        variant="b2-app/medium"
        className={value ? "text-gray-60" : "text-gray-40"}
        numberOfLines={1}
      >
        {value ?? placeholder}
      </Text>
      <Ionicons name="chevron-down" size={16} color="#686868" />
    </Pressable>
  );
}

export default function PersonalDataScreen() {
  const [openPicker, setOpenPicker] = useState<"document" | "previous" | null>(
    null,
  );
  /** Errores sin campo asociado: se muestran en el ErrorSheet global. */
  const [globalError, setGlobalError] = useState<APIError | null>(null);

  const signUp = useSessionStore((state) => state.signUp);
  const isLoading = useSessionStore((state) => state.status === "loading");

  const {
    control,
    handleSubmit,
    setError,
    watch,
    formState: { errors, isValid },
  } = useForm<PersonalDataFormValues>({
    resolver: yupResolver(personalDataFormSchema),
    mode: "onChange",
    defaultValues: {
      fullName: "",
      documentNumber: "",
      phone: "",
      birthDate: "",
      previousExchange: "",
      acceptTerms: false,
      acceptPrivacy: false,
    },
  });

  const fullName = watch("fullName");

  async function onSubmit(values: PersonalDataFormValues) {
    const apiError = await signUp(values);

    if (!apiError) {
      router.replace({
        pathname: "/registro-exitoso",
        params: { name: fullName.trim().split(" ")[0] ?? "" },
      });
      return;
    }

    // Los errores con campo conocido se pintan en el input correspondiente.
    switch (apiError.data.name) {
      case "DUPLICATE_DNI":
        setError("documentNumber", { message: apiError.data.message });
        break;
      case "INVALID_PHONE":
        setError("phone", { message: apiError.data.message });
        break;
      default:
        setGlobalError(apiError);
    }
  }

  return (
    <SafeAreaView className="flex-1 bg-white">
      {/* Header */}
      <View className="h-[48px] flex-row items-center justify-between px-gutter">
        <Pressable onPress={() => router.back()} hitSlop={8}>
          <Ionicons name="chevron-back" size={24} color="#060F26" />
        </Pressable>
        <Text variant="b1-app/semibold" className="text-secondary">
          Completa tus datos
        </Text>
        <Pressable onPress={() => router.replace("/login")} hitSlop={8}>
          <Ionicons name="exit-outline" size={24} color="#060F26" />
        </Pressable>
      </View>

      <ScrollView
        contentContainerClassName="px-gutter pb-gutter"
        keyboardShouldPersistTaps="handled"
      >
        <Text
          variant="b1-app/regular"
          className="mt-[16px] text-center text-secondary"
        >
          Completa tus datos{" "}
          <Text variant="b1-app/semibold" className="text-secondary">
            como figuran en tu documento de identidad
          </Text>
        </Text>

        <View className="mt-[24px] gap-[16px]">
          <Controller
            control={control}
            name="fullName"
            render={({ field: { onChange, onBlur, value } }) => (
              <Input
                label="Nombres completos"
                placeholder="Escribe tus nombres y apellidos"
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
                error={errors.fullName?.message}
                autoCapitalize="words"
              />
            )}
          />

          {/* Documento: tipo (Picker) + número */}
          <View className="gap-[6px]">
            <Text variant="b2-app/medium" className="text-gray-60">
              Documento
            </Text>

            <View className="flex-row gap-[12px]">
              <Controller
                control={control}
                name="documentType"
                render={({ field: { value } }) => (
                  <View className="w-[120px]">
                    <PickerField
                      placeholder="Tipo"
                      value={value}
                      onPress={() => setOpenPicker("document")}
                    />
                  </View>
                )}
              />

              <Controller
                control={control}
                name="documentNumber"
                render={({ field: { onChange, onBlur, value } }) => (
                  <View className="flex-1">
                    <Input
                      placeholder="N° de documento"
                      value={value}
                      onChangeText={onChange}
                      onBlur={onBlur}
                      error={errors.documentNumber?.message}
                      autoCapitalize="characters"
                    />
                  </View>
                )}
              />
            </View>

            {errors.documentType?.message && (
              <Text variant="b3-app/semibold" className="text-warning">
                {errors.documentType.message}
              </Text>
            )}
          </View>

          <Highlight variant="info">
            Tu documento de identidad debe coincidir con tus datos para evitar
            inconvenientes al momento de hacer una primera operación
          </Highlight>

          {/* Celular + fecha de nacimiento */}
          <View className="flex-row gap-[12px]">
            <Controller
              control={control}
              name="phone"
              render={({ field: { onChange, onBlur, value } }) => (
                <View className="flex-1">
                  <Input
                    label="Celular"
                    placeholder="N° de celular"
                    value={value}
                    onChangeText={(text) => onChange(text.replace(/\D/g, ""))}
                    onBlur={onBlur}
                    error={errors.phone?.message}
                    keyboardType="number-pad"
                    maxLength={9}
                  />
                </View>
              )}
            />

            <Controller
              control={control}
              name="birthDate"
              render={({ field: { onChange, onBlur, value } }) => (
                <View className="flex-1">
                  <Input
                    label="Fecha de nacimiento"
                    placeholder="DD/MM/AAAA"
                    value={value}
                    onChangeText={(text) => onChange(maskBirthDate(text))}
                    onBlur={onBlur}
                    error={errors.birthDate?.message}
                    keyboardType="number-pad"
                    maxLength={10}
                  />
                </View>
              )}
            />
          </View>

          {/* Dónde cambiaba antes (opcional) */}
          <Controller
            control={control}
            name="previousExchange"
            render={({ field: { value } }) => (
              <View className="gap-[6px]">
                <Text variant="b2-app/medium" className="text-gray-60">
                  ¿Donde cambiabas antes? (Opcional)
                </Text>
                <PickerField
                  placeholder="Último lugar de cambio"
                  value={
                    PREVIOUS_EXCHANGE_OPTIONS.find(
                      (option) => option.id === value,
                    )?.name
                  }
                  onPress={() => setOpenPicker("previous")}
                />
              </View>
            )}
          />

          {/* Consentimientos */}
          <View className="mt-[8px] gap-[12px]">
            <Controller
              control={control}
              name="acceptTerms"
              render={({ field: { onChange, value } }) => (
                <Checkbox checked={value} onChange={onChange}>
                  <Text variant="b3-app/medium" className="flex-1 text-gray-60">
                    He leído y acepto los{" "}
                    <Text
                      variant="b3-app/semibold"
                      className="text-secondary underline"
                    >
                      Términos y condiciones
                    </Text>
                  </Text>
                </Checkbox>
              )}
            />

            <Controller
              control={control}
              name="acceptPrivacy"
              render={({ field: { onChange, value } }) => (
                <Checkbox checked={value} onChange={onChange}>
                  <Text variant="b3-app/medium" className="flex-1 text-gray-60">
                    Acepto de manera expresa e informada la{" "}
                    <Text
                      variant="b3-app/semibold"
                      className="text-secondary underline"
                    >
                      Política de Tratamiento de datos personales de Kambista
                    </Text>
                  </Text>
                </Checkbox>
              )}
            />
          </View>

          <Button
            title={isLoading ? "REGISTRANDO..." : "REGISTRARME"}
            disabled={!isValid || isLoading}
            onPress={() => handleSubmit(onSubmit)()}
            className="mt-[16px]"
          />
        </View>
      </ScrollView>

      <ErrorSheet
        visible={Boolean(globalError)}
        title={globalError?.data.title}
        message={globalError?.data.message}
        onClose={() => setGlobalError(null)}
      />

      {/* Pickers */}
      <Controller
        control={control}
        name="documentType"
        render={({ field: { onChange, value } }) => (
          <Picker
            visible={openPicker === "document"}
            options={DOCUMENT_OPTIONS}
            value={value}
            onConfirm={(selected) => {
              onChange(selected);
              setOpenPicker(null);
            }}
            onCancel={() => setOpenPicker(null)}
          />
        )}
      />

      <Controller
        control={control}
        name="previousExchange"
        render={({ field: { onChange, value } }) => (
          <Picker
            visible={openPicker === "previous"}
            options={PREVIOUS_EXCHANGE_OPTIONS}
            value={value}
            onConfirm={(selected) => {
              onChange(selected);
              setOpenPicker(null);
            }}
            onCancel={() => setOpenPicker(null)}
          />
        )}
      />
    </SafeAreaView>
  );
}
