import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { ActivityIndicator, Pressable, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { Button } from "@/components/ui/Button";
import { FormScrollView } from "@/components/ui/FormScrollView";
import { Logo } from "@/components/ui/Logo";
import { StarIcon } from "@/components/ui/icons";
import { Text } from "@/components/ui/Text";
import { couponBonus, normalizeCoupon } from "@/mocks/coupons";
import { calculate } from "@/services/exchange";
import { useExchangeStore } from "@/store/exchange";
import { useTransactionStore } from "@/store/transaction";
import type { CalculateResponse, Currency } from "@/types/exchange";
import { CURRENCY_LABEL, formatRate } from "@/utils/format";

const DEBOUNCE_MS = 400;
const COLOR_SECONDARY = "#060F26";

/** Compra: el usuario envía dólares. Venta: el usuario envía soles. */
type Mode = "buy" | "sell";

function currenciesFor(mode: Mode): { origin: Currency; destination: Currency } {
  return mode === "buy"
    ? { origin: "USD", destination: "PEN" }
    : { origin: "PEN", destination: "USD" };
}

/**
 * El cupón sólo mejora la tasa; el monto destino se recalcula con la misma
 * regla que usa el API (compra: monto x tasa, venta: monto / tasa).
 */
function convert(amount: number, rate: number, mode: Mode) {
  return mode === "buy" ? amount * rate : amount / rate;
}

function AmountRow({
  label,
  currency,
  value,
  onChangeText,
  editable = false,
  loading = false,
}: {
  label: string;
  currency: Currency;
  value: string;
  onChangeText?: (text: string) => void;
  editable?: boolean;
  loading?: boolean;
}) {
  return (
    <View className="h-[72px] flex-row overflow-hidden rounded-control">
      <View className="flex-1 justify-center bg-gray-20 px-[16px]">
        <Text variant="b3-app/medium" className="text-secondary">
          {label}
        </Text>
        {loading ? (
          <ActivityIndicator size="small" color={COLOR_SECONDARY} className="self-start" />
        ) : (
          <TextInput
            value={value}
            onChangeText={onChangeText}
            editable={editable}
            keyboardType="decimal-pad"
            placeholder="0"
            placeholderTextColor="#A7A7A7"
            className="m-0 p-0 font-montserrat-bold text-[20px] text-secondary"
            style={{ outlineWidth: 0, outlineStyle: "none" } as never}
            underlineColorAndroid="transparent"
          />
        )}
      </View>

      <View className="w-[136px] flex-row items-center justify-center gap-[6px] bg-secondary">
        <Text variant="b1-app/black" className="text-white">
          {CURRENCY_LABEL[currency]}
        </Text>
        <Ionicons name="chevron-down" size={18} color="#FFFFFF" />
      </View>
    </View>
  );
}

export default function HomeScreen() {
  const router = useRouter();

  const rate = useExchangeStore((state) => state.rate);
  const rateStatus = useExchangeStore((state) => state.status);
  const fetchRate = useExchangeStore((state) => state.fetchRate);
  const startDraft = useTransactionStore((state) => state.startDraft);

  const [mode, setMode] = useState<Mode>("buy");
  const [amount, setAmount] = useState("");
  const [coupon, setCoupon] = useState("");
  /** Cupón ya validado y aplicado (null si no hay ninguno). */
  const [appliedCoupon, setAppliedCoupon] = useState<{ code: string; bonus: number } | null>(null);
  const [couponError, setCouponError] = useState<string | null>(null);
  const [result, setResult] = useState<CalculateResponse | null>(null);
  const [isCalculating, setIsCalculating] = useState(false);
  const [calculationError, setCalculationError] = useState<string | null>(null);

  const { origin, destination } = currenciesFor(mode);

  useEffect(() => {
    fetchRate();
  }, [fetchRate]);

  // Cálculo en tiempo real con debounce; se cancela al volver a escribir.
  useEffect(() => {
    const parsedAmount = Number(amount);

    if (!amount || Number.isNaN(parsedAmount) || parsedAmount <= 0) {
      setResult(null);
      setCalculationError(null);
      setIsCalculating(false);
      return;
    }

    const controller = new AbortController();
    setIsCalculating(true);

    const timer = setTimeout(async () => {
      try {
        const response = await calculate(
          { originCurrency: origin, destinationCurrency: destination, amount: parsedAmount },
          controller.signal,
        );
        setResult(response);
        setCalculationError(null);
      } catch {
        if (controller.signal.aborted) return;
        setResult(null);
        setCalculationError("No pudimos calcular el monto. Inténtalo nuevamente.");
      } finally {
        if (!controller.signal.aborted) setIsCalculating(false);
      }
    }, DEBOUNCE_MS);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [amount, origin, destination]);

  const baseRate = result?.rate ?? null;
  const effectiveRate =
    baseRate === null ? null : baseRate + (appliedCoupon?.bonus ?? 0);
  const destinationAmount =
    result && effectiveRate !== null
      ? appliedCoupon
        ? convert(Number(amount), effectiveRate, mode)
        : result.exchange
      : null;
  const received = destinationAmount === null ? "" : destinationAmount.toFixed(2);

  function applyCoupon() {
    const code = normalizeCoupon(coupon);
    if (!code) {
      setAppliedCoupon(null);
      setCouponError(null);
      return;
    }

    const bonus = couponBonus(code);
    if (bonus === null) {
      setAppliedCoupon(null);
      setCouponError("El cupón ingresado no es válido.");
      return;
    }

    setAppliedCoupon({ code, bonus });
    setCouponError(null);
  }

  function startOperation() {
    if (!result || effectiveRate === null || destinationAmount === null) return;

    startDraft({
      originCurrency: origin,
      destinationCurrency: destination,
      originAmount: Number(amount),
      destinationAmount,
      rate: effectiveRate,
      baseRate: result.rate,
      coupon: appliedCoupon?.code ?? null,
    });

    router.push("/(operacion)/completa-los-datos");
  }

  return (
    <SafeAreaView className="flex-1 bg-gray-10">
      <FormScrollView contentContainerClassName=" flex-grow items-center justify-evenly px-gutter">
        <Logo style={{ width: 150, height: 36, marginVertical: 24 }} />

        <View className="w-[340px]">
          {/* Tabs Compra / Venta */}
          <View className="flex-row overflow-hidden rounded-t-control">
            {(["buy", "sell"] as const).map((tabMode) => {
              const isActive = mode === tabMode;
              const label = tabMode === "buy" ? "Compra" : "Venta";
              const value = tabMode === "buy" ? rate?.bid ?? null : rate?.ask ?? null;

              return (
                <Pressable
                  key={tabMode}
                  onPress={() => setMode(tabMode)}
                  className={`h-[44px] flex-1 items-center justify-center ${
                    isActive ? "bg-secondary" : "bg-white"
                  }`}
                >
                  <Text
                    variant="b3-app/bold"
                    numberOfLines={1}
                    className={`w-full text-center ${
                      isActive ? "text-white" : "text-gray-40"
                    }`}
                  >
                    {`${label}: ${formatRate(value)}`}
                  </Text>
                </Pressable>
              );
            })}
          </View>

          {/* Cuerpo de la calculadora */}
          <View className="gap-[12px] rounded-b-control bg-white p-[16px]">
            {rateStatus === "error" && (
              <Text variant="b3-app/medium" className="text-warning">
                No pudimos obtener el tipo de cambio.
              </Text>
            )}

            <View className="gap-[8px]">
              <AmountRow
                label="¿Cuánto envías?"
                currency={origin}
                value={amount}
                onChangeText={(text) => setAmount(text.replace(/[^\d.]/g, ""))}
                editable
              />
              <AmountRow
                label="Entonces recibes"
                currency={destination}
                value={received}
                loading={isCalculating}
              />

              {/* Intercambiar monedas */}
              <Pressable
                onPress={() => setMode(mode === "buy" ? "sell" : "buy")}
                hitSlop={8}
                accessibilityLabel="Intercambiar monedas"
                className="absolute right-[105px] top-[41px] h-[62px] w-[62px] items-center justify-center rounded-full"
                style={{ backgroundColor: "rgba(25, 34, 50, 0.1)" }}
              >
                <View className="h-[38px] w-[38px] items-center justify-center rounded-full bg-white">
                  <Ionicons
                    name="sync"
                    size={28}
                    color={COLOR_SECONDARY}
                    style={{ transform: [{ rotate: "45deg" }] }}
                  />
                </View>
              </Pressable>
            </View>

            {calculationError && (
              <Text variant="b3-app/medium" className="text-warning">
                {calculationError}
              </Text>
            )}

            {/* Ahorro y koins */}
            <View className="flex-row justify-between">
              <View>
                <Text variant="b3-app/medium" className="text-secondary">
                  Ahorro estimado:
                </Text>
                <Text variant="b3-app/bold" className="text-secondary">
                  {result ? `${result.savings.currency} ${result.savings.amount}` : "—"}
                </Text>
              </View>
              <View className="items-end">
                <Text variant="b3-app/medium" className="text-secondary">
                  Koins
                </Text>
                <Text variant="b3-app/bold" className="text-secondary">
                  {result ? Math.round(Number(amount)).toLocaleString("es-PE") : "—"}
                </Text>
              </View>
            </View>

            {/* Cupón */}
            <View className="h-[48px] flex-row overflow-hidden rounded-control border border-gray-25">
              <TextInput
                value={coupon}
                onChangeText={setCoupon}
                placeholder="Ingresa el cupón"
                placeholderTextColor="#A7A7A7"
                autoCapitalize="characters"
                className="m-0 flex-1 p-0 px-[16px] font-montserrat-medium text-b2-app text-secondary"
                style={{ outlineWidth: 0, outlineStyle: "none" } as never}
                underlineColorAndroid="transparent"
              />
              <Pressable
                onPress={applyCoupon}
                className="w-[88px] items-center justify-center bg-secondary"
              >
                <Text variant="b3-app/bold" className="text-white">
                  APLICAR
                </Text>
              </Pressable>
            </View>

            {couponError && (
              <Text variant="b3-app/semibold" className="text-warning">
                {couponError}
              </Text>
            )}

            {appliedCoupon && (
              <Text variant="b3-app/semibold" className="text-success">
                {`Cupón ${appliedCoupon.code} aplicado: tu tipo de cambio mejoró a ${formatRate(effectiveRate)}.`}
              </Text>
            )}

            {/* Tipo de cambio preferencial */}
            <View className="flex-row items-center gap-[8px]">
              <StarIcon size={28} />
              <View className="flex-1">
                <Text variant="body2/medium" className="text-secondary">
                  ¿Monto mayor a $5.000 o S/18.000?
                </Text>
                <Text variant="b3-app/bold" className="text-secondary underline">
                  ¡Obtén un Tipo de Cambio Preferencial!
                </Text>
              </View>
            </View>
          </View>

          <Button
            title="INICIAR OPERACIÓN"
            disabled={!result}
            className="mt-[24px]"
            onPress={startOperation}
          />
        </View>
      </FormScrollView>
    </SafeAreaView>
  );
}
