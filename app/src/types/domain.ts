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

export interface BankAccount {
  id: string;
  bankId: string;
  type: "savings" | "checking";
  accountNumber: string;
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
}
