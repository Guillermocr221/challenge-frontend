import type { Currency } from "@/types/exchange";

export interface KambistaAccount {
  bank: string;
  accountNumber: string;
  ruc: string;
  holder: string;
  accountType: string;
}

/** Cuentas a las que el usuario transfiere su dinero, según la moneda que envía. */
export const KAMBISTA_ACCOUNTS: Record<Currency, KambistaAccount> = {
  PEN: {
    bank: "Interbank",
    accountNumber: "201010000000000",
    ruc: "20601708141",
    holder: "Kambista SAC",
    accountType: "Corriente",
  },
  USD: {
    bank: "Interbank",
    accountNumber: "201010000000001",
    ruc: "20601708141",
    holder: "Kambista SAC",
    accountType: "Corriente",
  },
};
