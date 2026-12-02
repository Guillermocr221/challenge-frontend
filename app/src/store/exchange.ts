import { create } from "zustand";

import { getCurrentRate } from "@/services/exchange";
import type { ExchangeRate } from "@/types/exchange";

type RateStatus = "idle" | "loading" | "error";

interface ExchangeState {
  rate: ExchangeRate | null;
  status: RateStatus;
  /** Precio al que Kambista compra dólares (tab "Compra"). */
  bid: () => number | null;
  /** Precio al que Kambista vende dólares (tab "Venta"). */
  ask: () => number | null;
  fetchRate: () => Promise<void>;
}

export const useExchangeStore = create<ExchangeState>((set, get) => ({
  rate: null,
  status: "idle",

  bid: () => get().rate?.bid ?? null,
  ask: () => get().rate?.ask ?? null,

  fetchRate: async () => {
    set({ status: "loading" });
    try {
      set({ rate: await getCurrentRate(), status: "idle" });
    } catch {
      set({ status: "error" });
    }
  },
}));
