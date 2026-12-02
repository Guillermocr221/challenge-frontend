import { Ionicons } from "@expo/vector-icons";
import * as DocumentPicker from "expo-document-picker";
import * as ImagePicker from "expo-image-picker";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Image, Pressable, ScrollView, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { ErrorSheet } from "@/components/ui/ErrorSheet";
import { ScreenHeader } from "@/components/ui/ScreenHeader";
import { OPERATION_STEPS, StepIndicator } from "@/components/ui/StepIndicator";
import { Text } from "@/components/ui/Text";
import type { VoucherFile } from "@/services/transactions";
import { useTransactionStore } from "@/store/transaction";
import type { APIError } from "@/types/api";
import { toApiError } from "@/utils/apiError";
import { formatFileSize } from "@/utils/format";
import { HOME_ROUTE } from "@/utils/routes";

const MAX_SIZE_BYTES = 10 * 1024 * 1024;
const ALLOWED_TYPES = [
  "image/*",
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
];
const SIZE_ERROR = "El archivo supera los 10 Mb permitidos.";
const COLOR_GRAY_40 = "#A7A7A7";
const COLOR_GRAY_60 = "#686868";

export default function ConstanciaScreen() {
  const router = useRouter();

  const draft = useTransactionStore((state) => state.draft);
  const setVoucher = useTransactionStore((state) => state.setVoucher);
  const submit = useTransactionStore((state) => state.submit);
  const isSubmitting = useTransactionStore((state) => state.status === "submitting");

  const [fileError, setFileError] = useState<string | null>(null);
  const [apiError, setApiError] = useState<APIError | null>(null);

  const voucher = draft?.voucher ?? null;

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

  /** Acepta el archivo sólo si pesa menos de 10 Mb. */
  function acceptFile(file: VoucherFile) {
    if (file.size > MAX_SIZE_BYTES) {
      setFileError(SIZE_ERROR);
      return;
    }
    setFileError(null);
    setVoucher(file);
  }

  async function pickDocument() {
    const result = await DocumentPicker.getDocumentAsync({
      type: ALLOWED_TYPES,
      copyToCacheDirectory: true,
    });
    if (result.canceled) return;

    const [asset] = result.assets;
    acceptFile({
      uri: asset.uri,
      name: asset.name,
      size: asset.size ?? 0,
      mimeType: asset.mimeType ?? "application/octet-stream",
    });
  }

  async function pickImage() {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      setFileError("Necesitamos permiso para acceder a tus fotos.");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      quality: 0.8,
    });
    if (result.canceled) return;

    const [asset] = result.assets;
    acceptFile({
      uri: asset.uri,
      name: asset.fileName ?? "constancia.jpg",
      size: asset.fileSize ?? 0,
      mimeType: asset.mimeType ?? "image/jpeg",
    });
  }

  async function handleSubmit() {
    try {
      await submit();
      router.replace("/(operacion)/constancia-enviada");
    } catch (error) {
      setApiError(toApiError(error));
    }
  }

  return (
    <SafeAreaView className="flex-1 bg-white">
      <ScreenHeader title="Envía tu constancia" />

      <ScrollView contentContainerClassName="gap-[20px] px-gutter pb-gutter pt-[8px]">
        <StepIndicator steps={OPERATION_STEPS} current={2} />

        <Card className="items-center gap-[16px]">
          <Image
            source={require("../../../assets/images/constancia.png")}
            style={{ width: 120, height: 96 }}
            resizeMode="contain"
          />

          <Text variant="b1-app/regular" className="text-left text-secondary">
            Adjunta la constancia de tu transferencia para poder verificar tu operación.
          </Text>

          <View className="w-full gap-[8px] rounded-control border border-[#E5E5E5] p-[16px]">
            <Text variant="b2-app/regular" className="text-secondary">
              Sube el archivo de tu constancia
            </Text>

            <View className="h-[48px] flex-row items-center justify-between rounded-control border border-gray-25 px-[16px]">
              <Pressable className="flex-1" onPress={pickDocument}>
                <Text
                  variant="b2-app/regular"
                  className={voucher ? "text-gray-60" : "text-gray-40"}
                  numberOfLines={1}
                >
                  {voucher?.name ?? "Selecciona archivo"}
                </Text>
              </Pressable>

              {voucher ? (
                <Pressable
                  onPress={() => setVoucher(null)}
                  hitSlop={8}
                  accessibilityLabel="Quitar archivo"
                >
                  <Ionicons name="close" size={20} color={COLOR_GRAY_60} />
                </Pressable>
              ) : (
                <Pressable
                  onPress={pickImage}
                  hitSlop={8}
                  accessibilityLabel="Elegir una imagen de la galería"
                >
                  <Ionicons name="image-outline" size={22} color={COLOR_GRAY_40} />
                </Pressable>
              )}
            </View>

            {voucher && voucher.size > 0 && (
              <Text variant="b3-app/regular" className="text-gray-40">
                {formatFileSize(voucher.size)}
              </Text>
            )}

            {fileError ? (
              <Text variant="b3-app/semibold" className="text-warning">
                {fileError}
              </Text>
            ) : (
              <Text variant="b3-app/medium" className="text-gray-60">
                *Tamaño máximo permitido del archivo 10 Mb
              </Text>
            )}
          </View>

          <View className="w-full gap-[4px]">
            <Text variant="b2-app/medium" className="text-[#666666]">
              Recuerda:
            </Text>
            <Text variant="b2-app/medium" className="text-[#666666]">
              {"• El voucher enviado debe tener el "}
              <Text variant="b2-app/bold" className="text-[#666666]">
                monto, datos del beneficiario, fecha y hora.
              </Text>
            </Text>
            <Text variant="b2-app/regular" className="text-[#666666]">
              • El voucher debe ser legible
            </Text>
            <Text variant="b2-app/regular" className="text-[#666666]">
              {"• Archivos permitidos "}
              <Text variant="b2-app/bold" className="text-[#666666]">
                imágenes, word y PDF
              </Text>
            </Text>
          </View>
        </Card>

        <Button
          title={isSubmitting ? "ENVIANDO..." : "ENVIAR CONSTANCIA"}
          disabled={!voucher || isSubmitting}
          onPress={handleSubmit}
        />
      </ScrollView>

      <ErrorSheet
        visible={apiError !== null}
        title={apiError?.data.title}
        message={apiError?.data.message}
        onClose={() => setApiError(null)}
      />
    </SafeAreaView>
  );
}
