import type { SelectOption } from "@/components/ui/Select";
import type { Bank } from "@/types/domain";

import bankAccounts from "@/mocks/bankAccounts.json";

export const banks = bankAccounts as Bank[];

/** Opciones para los selectores (el id del mock es la clave). */
export const bankOptions: SelectOption[] = banks.map(({ id, name }) => ({ id, name }));

export function bankById(id: string | null | undefined): Bank | undefined {
  return banks.find((bank) => bank.id === id);
}

export function bankLabel(id: string | null | undefined) {
  const bank = bankById(id);
  return bank ? `${bank.alias} - ${bank.name}` : "";
}

/** Bancos que acreditan en minutos; el resto demora un día hábil. */
export const FAST_BANK_ALIASES = ["BCP", "Interbank", "BanBif", "Pichincha"];

export function isFastBank(id: string | null | undefined) {
  const bank = bankById(id);
  return bank ? FAST_BANK_ALIASES.includes(bank.alias) : false;
}
