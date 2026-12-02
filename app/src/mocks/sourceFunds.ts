import type { SelectOption } from "@/components/ui/Select";

import sourceFunds from "@/mocks/sourceFunds.json";

export const sourceFundOptions = sourceFunds as SelectOption[];

export function sourceFundLabel(id: string | null | undefined) {
  return sourceFundOptions.find((option) => option.id === id)?.name ?? "";
}
