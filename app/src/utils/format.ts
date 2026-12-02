import type { Currency } from "@/types/exchange";

export const CURRENCY_LABEL: Record<Currency, string> = {
  USD: "Dólares",
  PEN: "Soles",
};

const CURRENCY_SYMBOL: Record<Currency, string> = {
  USD: "$",
  PEN: "S/",
};

/** 343 -> "S/ 343.00" */
export function formatAmount(value: number, currency: Currency) {
  const amount = value.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  return `${CURRENCY_SYMBOL[currency]} ${amount}`;
}

/** 3.4331 -> "3.433" */
export function formatRate(value: number | null) {
  return value === null ? "—" : value.toFixed(3);
}

/** "19112345674444" -> "******4444" */
export function maskAccount(accountNumber: string) {
  return `******${accountNumber.slice(-4)}`;
}

/** 2_621_440 -> "2.5 MB" */
export function formatFileSize(bytes: number) {
  const megabytes = bytes / (1024 * 1024);
  return megabytes >= 1
    ? `${megabytes.toFixed(1)} MB`
    : `${Math.max(1, Math.round(bytes / 1024))} KB`;
}
