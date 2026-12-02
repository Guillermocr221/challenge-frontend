import { create } from "zustand";

import type { BankAccount } from "@/types/domain";
import type { Currency } from "@/types/exchange";

/** Cuentas de ejemplo para que el flujo no arranque vacío (ids del mock de bancos). */
const SEED_ACCOUNTS: BankAccount[] = [
  {
    id: "acc_1",
    bankId: "5",
    alias: "Alias",
    type: "savings",
    currency: "PEN",
    accountNumber: "1910000004444",
  },
  {
    id: "acc_2",
    bankId: "1",
    alias: "Alias",
    type: "checking",
    currency: "PEN",
    accountNumber: "1940000004444",
  },
];

interface AccountsState {
  accounts: BankAccount[];
  addAccount: (input: Omit<BankAccount, "id">) => BankAccount;
  accountsByCurrency: (currency: Currency) => BankAccount[];
  accountById: (id: string | null | undefined) => BankAccount | undefined;
}

export const useAccountsStore = create<AccountsState>((set, get) => ({
  accounts: SEED_ACCOUNTS,

  addAccount: (input) => {
    const account: BankAccount = { ...input, id: `acc_${Date.now()}` };
    set((state) => ({ accounts: [...state.accounts, account] }));
    return account;
  },

  accountsByCurrency: (currency) =>
    get().accounts.filter((account) => account.currency === currency),

  accountById: (id) => get().accounts.find((account) => account.id === id),
}));
