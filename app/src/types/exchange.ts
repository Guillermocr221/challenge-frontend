export type Currency = "PEN" | "USD";

export interface ExchangeRate {
  bid: number;
  bidChange: number;
  ask: number;
  askChange: number;
  date: string;
  author: string;
  created: string;
}

export interface CalculateParams {
  originCurrency: Currency;
  destinationCurrency: Currency;
  amount: number;
}

export interface CalculateResponse {
  rate: number;
  exchange: number;
  tc: Pick<ExchangeRate, "bid" | "ask">;
  data: {
    operate: boolean;
    msg: string;
  };
  savings: {
    amount: string;
    currency: string;
  };
}
