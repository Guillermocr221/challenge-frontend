import { create } from "zustand";

import {
  createTransaction,
  type TransactionDraft,
  type VoucherFile,
} from "@/services/transactions";
import type { Transaction } from "@/types/domain";

type TransactionStatus = "idle" | "submitting";

type DraftInput = Pick<
  TransactionDraft,
  | "originCurrency"
  | "destinationCurrency"
  | "originAmount"
  | "destinationAmount"
  | "rate"
  | "baseRate"
  | "coupon"
>;

interface TransactionState {
  draft: TransactionDraft | null;
  /** Última operación creada; alimenta la pantalla de constancia enviada. */
  last: Transaction | null;
  status: TransactionStatus;
  startDraft: (input: DraftInput) => void;
  setOriginBank: (bankId: string) => void;
  setDestinationAccount: (accountId: string) => void;
  setSourceOfFunds: (sourceOfFundsId: string) => void;
  setVoucher: (voucher: VoucherFile | null) => void;
  /** Crea la operación. Lanza APIError si el servicio falla. */
  submit: () => Promise<Transaction>;
  reset: () => void;
}

/** Aplica un cambio sólo si hay un borrador abierto. */
function patchDraft(draft: TransactionDraft | null, patch: Partial<TransactionDraft>) {
  return draft ? { ...draft, ...patch } : null;
}

export const useTransactionStore = create<TransactionState>((set, get) => ({
  draft: null,
  last: null,
  status: "idle",

  startDraft: (input) =>
    set({
      draft: {
        ...input,
        originBankId: null,
        destinationAccountId: null,
        sourceOfFundsId: null,
        voucher: null,
      },
    }),

  setOriginBank: (bankId) =>
    set((state) => ({ draft: patchDraft(state.draft, { originBankId: bankId }) })),

  setDestinationAccount: (accountId) =>
    set((state) => ({
      draft: patchDraft(state.draft, { destinationAccountId: accountId }),
    })),

  setSourceOfFunds: (sourceOfFundsId) =>
    set((state) => ({ draft: patchDraft(state.draft, { sourceOfFundsId }) })),

  setVoucher: (voucher) =>
    set((state) => ({ draft: patchDraft(state.draft, { voucher }) })),

  submit: async () => {
    const { draft } = get();
    if (!draft) throw new Error("No hay una operación en curso.");

    set({ status: "submitting" });
    try {
      const transaction = await createTransaction(draft);
      set({ last: transaction, status: "idle" });
      return transaction;
    } catch (error) {
      set({ status: "idle" });
      throw error;
    }
  },

  reset: () => set({ draft: null, status: "idle" }),
}));
