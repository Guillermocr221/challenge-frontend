/**
 * El reto no expone un API de cupones, así que se simulan: un cupón válido
 * mejora la tasa en el delta indicado (3.422 -> 3.433 en el diseño).
 */
const COUPON_BONUS: Record<string, number> = {
  MICASA21: 0.011,
  KAMBISTA10: 0.005,
};

export function normalizeCoupon(code: string) {
  return code.trim().toUpperCase();
}

export function couponBonus(code: string): number | null {
  return COUPON_BONUS[normalizeCoupon(code)] ?? null;
}
