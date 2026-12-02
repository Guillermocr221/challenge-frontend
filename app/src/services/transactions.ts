import { isFastBank } from "@/mocks/banks";
import type { Transaction } from "@/types/domain";
import type { Currency } from "@/types/exchange";
import { createApiError } from "@/utils/apiError";

export interface VoucherFile {
  uri: string;
  name: string;
  size: number;
  mimeType: string;
}

export interface TransactionDraft {
  originCurrency: Currency;
  destinationCurrency: Currency;
  originAmount: number;
  destinationAmount: number;
  /** Tasa efectiva (con cupón, si lo hay). */
  rate: number;
  /** Tasa sin cupón; se muestra tachada cuando el cupón mejora la tasa. */
  baseRate: number;
  coupon: string | null;
  originBankId: string | null;
  destinationAccountId: string | null;
  sourceOfFundsId: string | null;
  voucher: VoucherFile | null;
}

const NETWORK_DELAY_MS = 800;

function delay(ms: number) {
  return new Promise<void>((resolve) => setTimeout(resolve, ms));
}

const INCOMPLETE_OPERATION = createApiError(
  "SERVER_ERROR",
  "¡Vaya!",
  "No pudimos registrar tu operación. Revisa los datos e inténtalo nuevamente.",
);

/** "km" + 7 caracteres, como el código del diseño (km20ttfff). */
function createCode() {
  const alphabet = "abcdefghijklmnopqrstuvwxyz0123456789";
  let suffix = "";
  for (let index = 0; index < 7; index += 1) {
    suffix += alphabet[Math.floor(Math.random() * alphabet.length)];
  }
  return `km${suffix}`;
}

/**
 * Simula POST /transactions.
 */
export async function createTransaction(draft: TransactionDraft): Promise<Transaction> {
  await delay(NETWORK_DELAY_MS);

  const { originBankId, destinationAccountId, sourceOfFundsId, voucher } = draft;
  if (!originBankId || !destinationAccountId || !sourceOfFundsId || !voucher) {
    throw INCOMPLETE_OPERATION;
  }

  return {
    id: `trx_${Date.now()}`,
    originCurrency: draft.originCurrency,
    destinationCurrency: draft.destinationCurrency,
    originAmount: draft.originAmount,
    destinationAmount: draft.destinationAmount,
    rate: draft.rate,
    originBankId,
    destinationBankId: destinationAccountId,
    sourceOfFundsId,
    voucherUri: voucher.uri,
    status: "pending",
    code: createCode(),
    estimatedWait: isFastBank(originBankId) ? "15min" : "20h 15min",
    coupon: draft.coupon,
    createdAt: new Date().toISOString(),
  };
}
