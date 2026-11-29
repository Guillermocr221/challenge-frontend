import { apiClient } from "@/services/apiClient";
import type { CalculateParams, CalculateResponse, ExchangeRate } from "@/types/exchange";

export async function getCurrentRate(signal?: AbortSignal): Promise<ExchangeRate> {
  const { data } = await apiClient.get<ExchangeRate>("/exchange/kambista/current", { signal });
  return data;
}

export async function calculate(
  params: CalculateParams,
  signal?: AbortSignal,
): Promise<CalculateResponse> {
  const { data } = await apiClient.get<CalculateResponse>("/exchange/calculates", {
    params: { ...params, active: "S" },
    signal,
  });
  return data;
}
