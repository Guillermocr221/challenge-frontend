import type { Currency } from "@/types/exchange";

export const documentTypes = ["DNI", "CE", "PASAPORTE"] as const;
export type DocumentType = (typeof documentTypes)[number];

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  documentType: DocumentType;
  documentNumber: string;
  phone: string;
  birthDate: string;
}

export const accountTypes = ["savings", "checking"] as const;
export type AccountType = (typeof accountTypes)[number];

export interface BankAccount {
  id: string;
  bankId: string;
  /** Nombre que el usuario le pone a la cuenta ("Mi sueldo"). */
  alias: string;
  type: AccountType;
  currency: Currency;
  accountNumber: string;
}

export interface Bank {
  id: string;
  name: string;
  alias: string;
}

export interface Transaction {
  id: string;
  originCurrency: Currency;
  destinationCurrency: Currency;
  originAmount: number;
  destinationAmount: number;
  rate: number;
  originBankId: string;
  destinationBankId: string;
  sourceOfFundsId: string;
  voucherUri: string;
  status: "pending" | "completed";
  /** Código de seguimiento que Kambista entrega al crear la operación. */
  code: string;
  estimatedWait: string;
  coupon: string | null;
  createdAt: string;
}
