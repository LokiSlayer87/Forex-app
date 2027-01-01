export const CURRENCIES = {
  EUR: { symbol: "€", name: "Euro", flag: "🇪🇺", decimals: 2 },
  USD: { symbol: "$", name: "US Dollar", flag: "🇺🇸", decimals: 2 },
  GBP: { symbol: "£", name: "British Pound", flag: "🇬🇧", decimals: 2 },
  JPY: { symbol: "¥", name: "Japanese Yen", flag: "🇯🇵", decimals: 0 },
  CNY: { symbol: "¥", name: "Chinese Yuan", flag: "🇨🇳", decimals: 2 },
  INR: { symbol: "₹", name: "Indian Rupee", flag: "🇮🇳", decimals: 2 },
} as const;

export type Currency = keyof typeof CURRENCIES;
export const CURRENCY_CODES = Object.keys(CURRENCIES) as Currency[];

/** "EUR 3,000" / "EUR 1,333.34": decimals appear only when there are any. */
export const formatMoney = (amount: number, currency: Currency) => {
  const whole = Number.isInteger(amount);
  const digits = whole ? 0 : CURRENCIES[currency].decimals;
  return `${currency} ${amount.toLocaleString("en-US", {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  })}`;
};

export const formatRate = (rate: number) => rate.toFixed(rate < 10 ? 4 : 2);
